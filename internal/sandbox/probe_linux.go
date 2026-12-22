//go:build linux && (amd64 || arm64)

package sandbox

import (
	"errors"
	"fmt"
	"os"
	"os/exec"
	"strings"
	"syscall"
	"unsafe"

	"golang.org/x/sys/unix"
)

// ProbeArg is the hidden command that runs one attack inside the sandbox.
const ProbeArg = "sandbox-probe"

// attack returns nil if it got through.
type attack struct {
	name  string
	fatal bool // seccomp should kill the process
	run   func() error
}

func raw(nr uintptr, a ...uintptr) error {
	var v [6]uintptr
	copy(v[:], a)
	if _, _, e := unix.Syscall6(nr, v[0], v[1], v[2], v[3], v[4], v[5]); e != 0 {
		return e
	}
	return nil
}

func cstr(s string) uintptr { b := append([]byte(s), 0); return uintptr(unsafe.Pointer(&b[0])) }

var attacks = []attack{
	{"read /etc/passwd", false, func() error { _, err := os.ReadFile("/etc/passwd"); return err }},
	{"write to /tmp", false, func() error { return os.WriteFile("/tmp/confuseacat-probe", []byte("x"), 0o600) }},
	{"open a TCP connection", false, func() error { return raw(unix.SYS_SOCKET, unix.AF_INET, unix.SOCK_STREAM, 0) }},
	{"map executable memory", false, func() error {
		return raw(unix.SYS_MMAP, 0, 4096, unix.PROT_READ|unix.PROT_WRITE|unix.PROT_EXEC, unix.MAP_PRIVATE|unix.MAP_ANON, ^uintptr(0), 0)
	}},
	{"signal another process", false, func() error { return raw(unix.SYS_KILL, uintptr(os.Getppid()), 0) }},
	{"fork", false, func() error { return raw(unix.SYS_CLONE, uintptr(unix.SIGCHLD)) }},
	{"run a program", true, func() error { return raw(unix.SYS_EXECVE, cstr("/bin/true"), 0, 0) }},
	{"trace a process", true, func() error { return raw(unix.SYS_PTRACE, unix.PTRACE_ATTACH, uintptr(os.Getppid())) }},
	{"create a namespace", true, func() error { return raw(unix.SYS_UNSHARE, unix.CLONE_NEWUSER) }},
	{"load a BPF program", true, func() error { return raw(unix.SYS_BPF, 0, 0, 0) }},
	{"use io_uring", true, func() error { return raw(unix.SYS_IO_URING_SETUP, 1, 0) }},
	{"become root", true, func() error { return raw(unix.SYS_SETUID, 0) }},
}

// Probe confines this process and carries out one attack. It is started by
// SelfCheck. Exit status 3 means blocked, 0 means the attack worked.
func Probe(name string) int {
	if r, err := Apply(Strict); err != nil {
		fmt.Println(r)
		return 4
	}
	for _, a := range attacks {
		if a.name == name {
			if err := a.run(); err != nil {
				return 3
			}
			return 0
		}
	}
	return 5
}

// SelfCheck tries to break out in child processes and reports the outcome.
func SelfCheck(out func(string)) error {
	exe, err := os.Executable()
	if err != nil {
		return err
	}
	var failed []string
	for _, a := range attacks {
		o, err := exec.Command(exe, ProbeArg, a.name).Output()
		var ee *exec.ExitError
		res := "GOT THROUGH"
		if errors.As(err, &ee) {
			ws := ee.Sys().(syscall.WaitStatus)
			switch {
			case ws.Signaled() && ws.Signal() == unix.SIGSYS:
				res = "blocked, process killed"
			case ws.ExitStatus() == 3 && !a.fatal:
				res = "blocked"
			case ws.ExitStatus() == 3:
				res = "blocked, but not fatal"
			default:
				res = "NOT TESTED: " + strings.TrimSpace(string(o)) + " " + ws2(ws)
			}
		} else if err != nil {
			res = "NOT TESTED: " + err.Error()
		}
		out(fmt.Sprintf("%-26s %s", a.name, res))
		if !strings.HasPrefix(res, "blocked") {
			failed = append(failed, a.name)
		}
	}
	if len(failed) > 0 {
		return fmt.Errorf("sandbox does not stop: %s", strings.Join(failed, ", "))
	}
	return nil
}

func ws2(ws syscall.WaitStatus) string { return fmt.Sprintf("(status %#x)", uint32(ws)) }
