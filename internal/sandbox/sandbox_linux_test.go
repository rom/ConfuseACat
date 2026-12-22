//go:build linux && (amd64 || arm64)

package sandbox

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/exec"
	"runtime"
	"strings"
	"sync"
	"testing"
	"time"

	"golang.org/x/sys/unix"
)

// Confinement cannot be undone, so every case runs in a copy of the test binary.
func TestMain(m *testing.M) {
	if len(os.Args) == 3 && os.Args[1] == ProbeArg {
		os.Exit(Probe(os.Args[2]))
	}
	if c := os.Getenv("SANDBOX_CHILD"); c != "" {
		if err := children[c](); err != nil {
			fmt.Println(err)
			os.Exit(1)
		}
		os.Exit(0)
	}
	os.Exit(m.Run())
}

func want(err error, codes ...error) error {
	for _, c := range codes {
		if errors.Is(err, c) {
			return nil
		}
	}
	return fmt.Errorf("got %v, want one of %v", err, codes)
}

var children = map[string]func() error{
	// Landlock alone, without seccomp covering for it, on many threads.
	"landlock": func() error {
		ln, err := net.Listen("tcp", "127.0.0.1:0")
		if err != nil {
			return err
		}
		if _, err := noNewPrivs(); err != nil {
			return err
		}
		if _, err := landlock(); err != nil {
			return err
		}
		errs := make(chan error, 16)
		for range 16 {
			go func() {
				runtime.LockOSThread() // forces a thread of its own
				_, err := os.ReadFile("/etc/passwd")
				time.Sleep(10 * time.Millisecond)
				errs <- want(err, unix.EACCES)
			}()
		}
		for range 16 {
			if err := <-errs; err != nil {
				return fmt.Errorf("read: %w", err)
			}
		}
		if err := want(os.WriteFile("/tmp/x-probe", nil, 0o600), unix.EACCES); err != nil {
			return fmt.Errorf("write: %w", err)
		}
		if v, _, _ := unix.Syscall(unix.SYS_LANDLOCK_CREATE_RULESET, 0, 0, 1); v >= 4 {
			_, err = net.Dial("tcp", ln.Addr().String())
			if err := want(err, unix.EACCES); err != nil {
				return fmt.Errorf("connect: %w", err)
			}
			// Go listens with Multipath TCP by default, which Landlock does not
			// cover. The seccomp layer closes that gap: it allows no new sockets.
			lc := net.ListenConfig{}
			lc.SetMultipathTCP(false)
			_, err = lc.Listen(context.Background(), "tcp", "127.0.0.1:0")
			if err := want(err, unix.EACCES); err != nil {
				return fmt.Errorf("bind: %w", err)
			}
		}
		return nil
	},
	"capabilities": func() error {
		if _, err := noNewPrivs(); err != nil {
			return err
		}
		if _, err := dropCapabilities(); err != nil {
			return err
		}
		b, err := os.ReadFile("/proc/thread-self/status")
		if err != nil {
			return err
		}
		for _, l := range strings.Split(string(b), "\n") {
			for _, p := range []string{"CapInh", "CapPrm", "CapEff", "CapAmb"} {
				if strings.HasPrefix(l, p) && !strings.HasSuffix(l, "0000000000000000") {
					return errors.New(l)
				}
			}
			if strings.HasPrefix(l, "NoNewPrivs") && !strings.HasSuffix(l, "1") {
				return errors.New(l)
			}
		}
		return nil
	},
	// The confined server must still work under load and with new threads.
	"serve": func() error {
		ln, err := net.Listen("tcp", "127.0.0.1:0")
		if err != nil {
			return err
		}
		var conns []net.Conn // opened first, because the sandbox forbids it later
		for range 32 {
			c, err := net.Dial("tcp", ln.Addr().String())
			if err != nil {
				return err
			}
			conns = append(conns, c)
		}
		if r, err := Apply(Strict); err != nil {
			return fmt.Errorf("%v: %w", r, err)
		}
		big := strings.Repeat("x", 1<<20)
		go http.Serve(ln, http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) { _, _ = io.WriteString(w, big) }))
		var wg sync.WaitGroup
		errs := make(chan error, len(conns))
		for _, c := range conns {
			wg.Go(func() {
				if _, err := io.WriteString(c, "GET / HTTP/1.0\r\n\r\n"); err != nil {
					errs <- err
					return
				}
				if n, err := io.Copy(io.Discard, c); err != nil || n < 1<<20 {
					errs <- fmt.Errorf("%d bytes, %v", n, err)
				}
			})
		}
		wg.Wait()
		runtime.GC()
		select {
		case err := <-errs:
			return err
		default:
			return nil
		}
	},
}

func TestLayers(t *testing.T) {
	if _, _, e := unix.Syscall(unix.SYS_LANDLOCK_CREATE_RULESET, 0, 0, 1); e != 0 {
		t.Skip("kernel without Landlock")
	}
	for name := range children {
		t.Run(name, func(t *testing.T) {
			t.Parallel()
			c := exec.Command(os.Args[0])
			c.Env = append(os.Environ(), "SANDBOX_CHILD="+name)
			if out, err := c.CombinedOutput(); err != nil {
				if strings.Contains(string(out), "CGO_ENABLED=0") {
					t.Skip("needs CGO_ENABLED=0")
				}
				t.Fatalf("%v: %s", err, out)
			}
		})
	}
}

func TestSelfCheck(t *testing.T) {
	if _, _, e := unix.Syscall(unix.SYS_LANDLOCK_CREATE_RULESET, 0, 0, 1); e != 0 {
		t.Skip("kernel without Landlock")
	}
	var out []string
	if err := SelfCheck(func(s string) { out = append(out, s) }); err != nil {
		if strings.Contains(strings.Join(out, ""), "CGO_ENABLED=0") {
			t.Skip("needs CGO_ENABLED=0")
		}
		t.Fatalf("%v\n%s", err, strings.Join(out, "\n"))
	}
}

func TestFilterJumps(t *testing.T) {
	p, _ := filter(1)
	for i, f := range p {
		if f.Code&0x07 == unix.BPF_JMP && (i+1+int(f.Jt) >= len(p) || i+1+int(f.Jf) >= len(p)) {
			t.Fatalf("instruction %d jumps past the end", i)
		}
	}
	if last := p[len(p)-1]; last.K != deny {
		t.Fatal("the default must be to deny")
	}
}

func TestParseMode(t *testing.T) {
	if _, err := ParseMode("none"); err == nil {
		t.Fatal("accepted an unknown mode")
	}
}
