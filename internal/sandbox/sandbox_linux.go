//go:build linux && (amd64 || arm64)

package sandbox

import (
	"errors"
	"fmt"
	"os"
	"runtime"
	"syscall"
	"unsafe"

	"golang.org/x/sys/unix"
)

func apply() Report {
	steps := []struct {
		name string
		run  func() (string, error)
	}{
		{"limits", limits},
		{"no_new_privs", noNewPrivs},
		{"capabilities", dropCapabilities},
		{"memory", denyWriteExec},
		{"landlock", landlock},
		{"seccomp", seccomp}, // last: it also forbids changing the ones above
	}
	r := make(Report, 0, len(steps))
	for _, s := range steps {
		d, err := s.run()
		r = append(r, Layer{Name: s.name, Detail: d, Err: err})
	}
	return r
}

// everyThread runs a system call on all threads of the process. Credentials,
// no_new_privs and Landlock domains are per thread in Linux, while Go moves
// goroutines between threads at will.
func everyThread(trap, a1, a2, a3, a4, a5 uintptr) error {
	_, _, e := syscall.AllThreadsSyscall6(trap, a1, a2, a3, a4, a5, 0)
	if e == syscall.ENOTSUP {
		return errors.New("needs a binary built with CGO_ENABLED=0")
	}
	if e != 0 {
		return e
	}
	return nil
}

func limits() (string, error) {
	var errs []error
	set := func(res int, v uint64) {
		errs = append(errs, unix.Setrlimit(res, &unix.Rlimit{Cur: v, Max: v}))
	}
	set(unix.RLIMIT_CORE, 0)     // no core dumps
	set(unix.RLIMIT_MEMLOCK, 0)  // nor pin memory
	set(unix.RLIMIT_MSGQUEUE, 0) // nor use message queues
	detail := "no core dumps, not dumpable"
	// No file may grow, unless the log is one ("confuseacat 2> file").
	if st, err := os.Stderr.Stat(); err != nil || !st.Mode().IsRegular() {
		set(unix.RLIMIT_FSIZE, 0)
		detail += ", no file growth"
	}
	// Not readable through /proc and not traceable by the same user.
	errs = append(errs, unix.Prctl(unix.PR_SET_DUMPABLE, 0, 0, 0, 0))
	return detail, errors.Join(errs...)
}

func noNewPrivs() (string, error) {
	return "set on all threads", everyThread(unix.SYS_PRCTL, unix.PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)
}

func dropCapabilities() (string, error) {
	// The bounding set can only be lowered by a process with CAP_SETPCAP.
	// Without it the empty sets below plus no_new_privs have the same effect.
	bounded := true
	for c := uintptr(0); c <= 63; c++ {
		if err := everyThread(unix.SYS_PRCTL, unix.PR_CAPBSET_DROP, c, 0, 0, 0); err != nil {
			bounded = errors.Is(err, unix.EINVAL) && c > 0
			break
		}
	}
	_ = everyThread(unix.SYS_PRCTL, unix.PR_CAP_AMBIENT, unix.PR_CAP_AMBIENT_CLEAR_ALL, 0, 0, 0)
	hdr := &unix.CapUserHeader{Version: unix.LINUX_CAPABILITY_VERSION_3}
	data := &[2]unix.CapUserData{}
	err := everyThread(unix.SYS_CAPSET, uintptr(unsafe.Pointer(hdr)), uintptr(unsafe.Pointer(data)), 0, 0, 0)
	runtime.KeepAlive(hdr)
	runtime.KeepAlive(data)
	if err != nil {
		return "", err
	}
	detail := "all dropped"
	if bounded {
		detail += ", bounding set empty"
	}
	return detail, nil
}

// denyWriteExec makes the kernel refuse memory that gains execute permission.
func denyWriteExec() (string, error) {
	err := unix.Prctl(unix.PR_SET_MDWE, unix.PR_MDWE_REFUSE_EXEC_GAIN, 0, 0, 0)
	if errors.Is(err, unix.EPERM) {
		return "", errors.New("already configured differently")
	}
	if errors.Is(err, unix.EINVAL) { // before Linux 6.3; seccomp filters PROT_EXEC as well
		return "left to seccomp on this kernel", nil
	}
	return "no write+execute", err
}

// landlockAttr is struct landlock_ruleset_attr.
type landlockAttr struct{ fs, net, scoped uint64 }

const (
	landlockErrata  = 1 << 1 // LANDLOCK_CREATE_RULESET_ERRATA
	netBindConnect  = unix.LANDLOCK_ACCESS_NET_BIND_TCP | unix.LANDLOCK_ACCESS_NET_CONNECT_TCP
	scopeUnixSocket = 1 << 0 // LANDLOCK_SCOPE_ABSTRACT_UNIX_SOCKET
	scopeSignal     = 1 << 1 // LANDLOCK_SCOPE_SIGNAL
)

// landlock takes away the whole file system and the ability to open TCP
// connections or listen on further ports. There are deliberately no exceptions:
// everything the server serves is part of its binary. Landlock does not know
// Multipath TCP; the seccomp filter covers that by allowing no new sockets.
func landlock() (string, error) {
	v, _, e := unix.Syscall(unix.SYS_LANDLOCK_CREATE_RULESET, 0, 0, unix.LANDLOCK_CREATE_RULESET_VERSION)
	if e != 0 {
		return "", fmt.Errorf("not offered by this kernel: %w", e)
	}
	abi := int(v)
	// Handle every file access right known to this ABI version.
	bits := map[int]uint{1: 13, 2: 14, 3: 15, 4: 15, 5: 16}
	n, ok := bits[abi]
	if !ok {
		n = 16
	}
	attr := &landlockAttr{fs: 1<<n - 1}
	size := unsafe.Sizeof(attr.fs)
	detail := fmt.Sprintf("ABI %d, no file access", abi)
	if abi >= 4 {
		attr.net, size = netBindConnect, size+unsafe.Sizeof(attr.net)
		detail += ", no TCP connect or bind"
	}
	if abi >= 6 {
		attr.scoped, size = scopeUnixSocket, size+unsafe.Sizeof(attr.scoped)
		detail += ", no abstract sockets"
		// Threads of one process could not signal each other before erratum 2
		// was fixed, and the Go scheduler relies on that.
		if fixed, _, e := unix.Syscall(unix.SYS_LANDLOCK_CREATE_RULESET, 0, 0, landlockErrata); e == 0 && fixed&(1<<1) != 0 {
			attr.scoped |= scopeSignal
			detail += ", no signals to others"
		}
	}
	fd, _, e := unix.Syscall(unix.SYS_LANDLOCK_CREATE_RULESET, uintptr(unsafe.Pointer(attr)), size, 0)
	if e != 0 {
		return "", e
	}
	defer unix.Close(int(fd))
	return detail, everyThread(unix.SYS_LANDLOCK_RESTRICT_SELF, fd, 0, 0, 0, 0)
}

func seccomp() (string, error) {
	prog, n := filter(uint32(os.Getpid()))
	f := &unix.SockFprog{Len: uint16(len(prog)), Filter: &prog[0]}
	tid, _, e := unix.Syscall(unix.SYS_SECCOMP, unix.SECCOMP_SET_MODE_FILTER, unix.SECCOMP_FILTER_FLAG_TSYNC, uintptr(unsafe.Pointer(f)))
	runtime.KeepAlive(prog)
	runtime.KeepAlive(f)
	if e != 0 {
		return "", e
	}
	if tid != 0 {
		return "", fmt.Errorf("thread %d could not be confined", tid)
	}
	return fmt.Sprintf("%d system calls allowed", n), nil
}
