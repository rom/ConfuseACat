// Package sdnotify speaks the small part of the systemd protocol we need:
// socket activation, readiness and the watchdog.
package sdnotify

import (
	"errors"
	"net"
	"os"
	"strconv"
	"time"
)

const firstFD = 3

// Listener returns the socket passed by systemd, or nil if there is none.
func Listener() (net.Listener, error) {
	defer func() {
		_ = os.Unsetenv("LISTEN_PID")
		_ = os.Unsetenv("LISTEN_FDS")
		_ = os.Unsetenv("LISTEN_FDNAMES")
	}()
	if pid, err := strconv.Atoi(os.Getenv("LISTEN_PID")); err != nil || pid != os.Getpid() {
		return nil, nil
	}
	n, err := strconv.Atoi(os.Getenv("LISTEN_FDS"))
	if err != nil || n < 1 {
		return nil, nil
	}
	if n > 1 {
		return nil, errors.New("more than one socket was passed; expected exactly one")
	}
	f := os.NewFile(firstFD, "systemd-socket")
	defer f.Close()
	return net.FileListener(f)
}

// Notifier keeps the notification socket open, because the sandbox forbids
// opening it later.
type Notifier struct {
	conn     net.Conn
	watchdog time.Duration
}

// New connects to systemd if the process was started by it.
func New() *Notifier {
	n := &Notifier{}
	if path := os.Getenv("NOTIFY_SOCKET"); path != "" {
		if c, err := net.Dial("unixgram", path); err == nil {
			n.conn = c
		}
	}
	if us, err := strconv.ParseInt(os.Getenv("WATCHDOG_USEC"), 10, 64); err == nil && us > 0 {
		n.watchdog = time.Duration(us) * time.Microsecond
	}
	return n
}

// Send passes a state string such as "READY=1" to systemd.
func (n *Notifier) Send(state string) {
	if n.conn != nil {
		_, _ = n.conn.Write([]byte(state))
	}
}

// Watchdog pings systemd while healthy returns true, until stop is closed.
func (n *Notifier) Watchdog(stop <-chan struct{}, healthy func() bool) {
	if n.conn == nil || n.watchdog == 0 {
		return
	}
	t := time.NewTicker(n.watchdog / 3)
	defer t.Stop()
	for {
		select {
		case <-stop:
			return
		case <-t.C:
			if healthy() {
				n.Send("WATCHDOG=1")
			}
		}
	}
}
