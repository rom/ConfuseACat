package httpd

import (
	"compress/gzip"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"net/netip"
	"regexp"
	"strings"
	"testing"
	"testing/fstest"
	"time"

	"github.com/rom/confuseacat/web"
)

func site(t *testing.T, o Options) *Server {
	t.Helper()
	s, err := New(web.Static(), o)
	if err != nil {
		t.Fatal(err)
	}
	return s
}

func do(s http.Handler, method, target string, mod ...func(*http.Request)) *httptest.ResponseRecorder {
	r := httptest.NewRequest(method, target, nil)
	for _, f := range mod {
		f(r)
	}
	w := httptest.NewRecorder()
	s.ServeHTTP(w, r)
	return w
}

func TestSecurityHeadersOnEveryAnswer(t *testing.T) {
	s := site(t, Options{HSTS: true})
	for _, u := range []string{"/", "/app.js", "/nope", "/healthz"} {
		h := do(s, "GET", u).Header()
		if c := h.Get("Content-Security-Policy"); !strings.HasPrefix(c, "default-src 'none'") || strings.Contains(c, "unsafe") {
			t.Errorf("%s: CSP %q", u, c)
		}
		for _, k := range []string{"Permissions-Policy", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Cross-Origin-Opener-Policy", "Cross-Origin-Embedder-Policy", "Cross-Origin-Resource-Policy", "Strict-Transport-Security"} {
			if h.Get(k) == "" {
				t.Errorf("%s: %s is missing", u, k)
			}
		}
	}
}

func TestOnlyKnownFiles(t *testing.T) {
	s := site(t, Options{})
	for _, u := range []string{"/../main.go", "/..%2f..%2fetc/passwd", "/assets", "/assets/", "/index.html/", "//index.html", "/static/index.html", "/.git/config", "/app.js%00"} {
		if c := do(s, "GET", u).Code; c != 404 {
			t.Errorf("%s: %d", u, c)
		}
	}
}

func TestMethodsAndBodies(t *testing.T) {
	s := site(t, Options{})
	for _, m := range []string{"POST", "PUT", "DELETE", "OPTIONS", "TRACE", "PATCH", "CONNECT"} {
		if c := do(s, m, "/").Code; c != 405 {
			t.Errorf("%s: %d", m, c)
		}
	}
	r := httptest.NewRequest("GET", "/", strings.NewReader("body"))
	w := httptest.NewRecorder()
	s.ServeHTTP(w, r)
	if w.Code != 400 {
		t.Errorf("GET with a body: %d", w.Code)
	}
}

func TestCompressionAndValidators(t *testing.T) {
	s := site(t, Options{})
	w := do(s, "GET", "/app.js", func(r *http.Request) { r.Header.Set("Accept-Encoding", "br, gzip;q=1.0") })
	if w.Header().Get("Content-Encoding") != "gzip" {
		t.Fatal("not compressed")
	}
	z, err := gzip.NewReader(w.Body)
	if err != nil {
		t.Fatal(err)
	}
	b, err := io.ReadAll(z)
	if err != nil || len(b) != len(s.files["/app.js"].body) {
		t.Fatalf("%d bytes, %v", len(b), err)
	}
	tag := w.Header().Get("Etag")
	w = do(s, "GET", "/app.js", func(r *http.Request) { r.Header.Set("Accept-Encoding", "gzip"); r.Header.Set("If-None-Match", tag) })
	if w.Code != 304 {
		t.Errorf("revalidation: %d", w.Code)
	}
	if w = do(s, "GET", "/app.js", func(r *http.Request) { r.Header.Set("Accept-Encoding", "gzip;q=0") }); w.Header().Get("Content-Encoding") != "" {
		t.Error("compressed although refused")
	}
}

func TestVideoRanges(t *testing.T) {
	w := do(site(t, Options{}), "GET", "/assets/film/turtle.mp4", func(r *http.Request) { r.Header.Set("Range", "bytes=100-199") })
	if w.Code != 206 || w.Body.Len() != 100 || w.Header().Get("Content-Type") != "video/mp4" {
		t.Fatalf("%d, %d bytes, %s", w.Code, w.Body.Len(), w.Header().Get("Content-Type"))
	}
}

func TestHosts(t *testing.T) {
	s := site(t, Options{Hosts: []string{"cat.example", "::1"}})
	for h, code := range map[string]int{"cat.example": 200, "CAT.example:8080": 200, "[::1]:8080": 200, "evil.example": 421} {
		if c := do(s, "GET", "/healthz", func(r *http.Request) { r.Host = h }).Code; c != code {
			t.Errorf("%s: %d", h, c)
		}
	}
}

func TestRateLimitPerClient(t *testing.T) {
	s := site(t, Options{Rate: 1, Burst: 3, TrustedProxies: []netip.Prefix{netip.MustParsePrefix("10.0.0.0/8")}})
	from := func(remote, fwd string) int {
		return do(s, "GET", "/index.html", func(r *http.Request) {
			r.RemoteAddr = remote
			if fwd != "" {
				r.Header.Set("X-Forwarded-For", fwd)
			}
		}).Code
	}
	for i := range 5 {
		want := 200
		if i >= 3 {
			want = 429
		}
		// The forged header of an untrusted client must not buy a new allowance.
		if c := from("192.0.2.1:1", fmt.Sprintf("203.0.113.%d", i)); c != want {
			t.Fatalf("request %d: %d", i, c)
		}
	}
	if c := from("10.0.0.5:1", "198.51.100.7"); c != 200 {
		t.Errorf("behind the proxy: %d", c)
	}
	for range 3 {
		from("[2001:db8::1]:1", "")
	}
	if c := from("[2001:db8::ffff]:1", ""); c != 429 {
		t.Errorf("same IPv6 network: %d", c)
	}
}

func TestLimiterStaysSmall(t *testing.T) {
	l, now := newLimiter(1, 2), time.Now()
	for i := range maxClients * 2 {
		l.allow(netip.AddrFrom4([4]byte{byte(i >> 24), byte(i >> 16), byte(i >> 8), byte(i)}), now)
	}
	if len(l.m) > maxClients {
		t.Fatal(len(l.m))
	}
}

func TestLimitListener(t *testing.T) {
	in, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	ln := LimitListener(in, 10, 2, nil)
	defer ln.Close()
	got := make(chan net.Conn, 10)
	go func() {
		for {
			c, err := ln.Accept()
			if err != nil {
				return
			}
			got <- c
		}
	}()
	dial := func() {
		c, err := net.Dial("tcp", in.Addr().String())
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { c.Close() })
	}
	dial()
	dial()
	a := <-got
	<-got
	dial()
	select {
	case <-got:
		t.Fatal("third connection was accepted")
	case <-time.After(100 * time.Millisecond):
	}
	a.Close()
	a.Close() // must not release twice
	dial()
	select {
	case <-got:
	case <-time.After(time.Second):
		t.Fatal("slot was not released")
	}
}

func TestSiteIsComplete(t *testing.T) {
	s := site(t, Options{})
	refs := regexp.MustCompile(`(?:src|href)="(/[^"]+)"|url\((/[^)]+)\)`)
	for _, p := range []string{"/index.html", "/style.css"} {
		for _, m := range refs.FindAllStringSubmatch(string(s.files[p].body), -1) {
			if u := m[1] + m[2]; s.files[u] == nil {
				t.Errorf("%s refers to %s, which does not exist", p, u)
			}
		}
	}
}

func TestNeedsIndex(t *testing.T) {
	if _, err := New(fstest.MapFS{"a.js": {Data: []byte("x")}}, Options{}); err == nil {
		t.Fatal("accepted a site without index.html")
	}
}
