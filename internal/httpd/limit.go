package httpd

import (
	"net"
	"net/netip"
	"sync"
	"time"
)

const maxClients = 20000

type tokens struct {
	n    float64
	last time.Time
}

// limiter is a token bucket per client with a bounded memory footprint.
type limiter struct {
	mu          sync.Mutex
	rate, burst float64
	m           map[netip.Addr]*tokens
	swept       time.Time
}

func newLimiter(rate, burst float64) *limiter {
	return &limiter{rate: rate, burst: burst, m: map[netip.Addr]*tokens{}}
}

func (l *limiter) allow(ip netip.Addr, now time.Time) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	if now.Sub(l.swept) > time.Minute || len(l.m) >= maxClients {
		l.sweep(now)
	}
	t := l.m[ip]
	if t == nil {
		t = &tokens{n: l.burst, last: now}
		l.m[ip] = t
	}
	t.n = min(l.burst, t.n+now.Sub(t.last).Seconds()*l.rate)
	t.last = now
	if t.n < 1 {
		return false
	}
	t.n--
	return true
}

// sweep forgets clients whose bucket is full again. If an attacker floods the
// table with addresses, it is emptied rather than allowed to grow.
func (l *limiter) sweep(now time.Time) {
	l.swept = now
	for ip, t := range l.m {
		if t.n+now.Sub(t.last).Seconds()*l.rate >= l.burst {
			delete(l.m, ip)
		}
	}
	if len(l.m) >= maxClients {
		clear(l.m)
	}
}

// LimitListener caps the number of open connections, in total and per address.
func LimitListener(l net.Listener, total, perIP int, trusted []netip.Prefix) net.Listener {
	return &limitListener{Listener: l, sem: make(chan struct{}, total), per: perIP, trusted: trusted, n: map[netip.Addr]int{}}
}

type limitListener struct {
	net.Listener
	sem     chan struct{}
	per     int
	trusted []netip.Prefix
	mu      sync.Mutex
	n       map[netip.Addr]int
}

func (l *limitListener) Accept() (net.Conn, error) {
	for {
		c, err := l.Listener.Accept()
		if err != nil {
			return nil, err
		}
		ip := netip.Addr{}
		if ap, err := netip.ParseAddrPort(c.RemoteAddr().String()); err == nil {
			ip = ap.Addr().Unmap().WithZone("")
		}
		if !l.take(ip) {
			_ = c.Close()
			continue
		}
		return &limitConn{Conn: c, free: func() { l.release(ip) }}, nil
	}
}

func (l *limitListener) take(ip netip.Addr) bool {
	exempt := false
	for _, p := range l.trusted {
		exempt = exempt || p.Contains(ip)
	}
	ip = bucket(ip)
	select {
	case l.sem <- struct{}{}:
	default:
		return false
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	if !exempt && l.n[ip] >= l.per {
		<-l.sem
		return false
	}
	l.n[ip]++
	return true
}

func (l *limitListener) release(ip netip.Addr) {
	ip = bucket(ip)
	l.mu.Lock()
	if l.n[ip]--; l.n[ip] <= 0 {
		delete(l.n, ip)
	}
	l.mu.Unlock()
	<-l.sem
}

type limitConn struct {
	net.Conn
	once sync.Once
	free func()
}

func (c *limitConn) Close() error {
	err := c.Conn.Close()
	c.once.Do(c.free)
	return err
}
