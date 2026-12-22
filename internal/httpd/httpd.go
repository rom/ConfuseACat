// Package httpd serves the embedded client with strict security headers and
// protection against slow, greedy or malformed clients.
package httpd

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"encoding/hex"
	"io/fs"
	"log/slog"
	"net"
	"net/http"
	"net/netip"
	"path"
	"strings"
	"time"
)

// csp allows our own files and nothing else. blob: is needed for textures that
// the 3D loader unpacks from model files.
const csp = "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' blob:; media-src 'self'; " +
	"connect-src 'self' blob:; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; " +
	"require-trusted-types-for 'script'; trusted-types 'none'"

const permissions = "accelerometer=(), camera=(), display-capture=(), " +
	"encrypted-media=(), geolocation=(), gyroscope=(), hid=(), idle-detection=(), local-fonts=(), magnetometer=(), microphone=(), midi=(), payment=(), " +
	"publickey-credentials-get=(), serial=(), usb=(), xr-spatial-tracking=(), autoplay=(self), fullscreen=(self), screen-wake-lock=(self)"

var types = map[string]string{
	".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json",
	".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
	".woff2": "font/woff2", ".glb": "model/gltf-binary", ".mp3": "audio/mpeg", ".mp4": "video/mp4", ".webm": "video/webm", ".txt": "text/plain; charset=utf-8",
}

type file struct {
	body, gz []byte
	ctype    string
	etag     string
	cache    string
}

// Options configures the handler.
type Options struct {
	Hosts          []string       // allowed Host names; empty allows any
	TrustedProxies []netip.Prefix // may set X-Forwarded-For
	HSTS           bool
	Rate           float64 // requests per second and client, 0 for no limit
	Burst          float64
	AccessLog      bool
	Log            *slog.Logger
}

// Server is the HTTP handler.
type Server struct {
	opt   Options
	files map[string]*file
	hosts map[string]bool
	limit *limiter
}

// New reads the whole site into an immutable table. Requests are looked up in
// that table, so no path from a client ever reaches a file system.
func New(site fs.FS, opt Options) (*Server, error) {
	if opt.Log == nil {
		opt.Log = slog.New(slog.DiscardHandler)
	}
	s := &Server{opt: opt, files: map[string]*file{}, hosts: map[string]bool{}}
	for _, h := range opt.Hosts {
		s.hosts[strings.ToLower(h)] = true
	}
	if opt.Rate > 0 {
		s.limit = newLimiter(opt.Rate, opt.Burst)
	}
	err := fs.WalkDir(site, ".", func(p string, d fs.DirEntry, err error) error {
		if err != nil || d.IsDir() {
			return err
		}
		ct, ok := types[path.Ext(p)]
		if !ok || strings.HasPrefix(path.Base(p), ".") {
			return nil
		}
		b, err := fs.ReadFile(site, p)
		if err != nil {
			return err
		}
		sum := sha256.Sum256(b)
		f := &file{body: b, ctype: ct, etag: hex.EncodeToString(sum[:12]), cache: "no-cache"}
		if strings.Contains(p, "/") { // media; the entry points are always revalidated
			f.cache = "public, max-age=86400"
		}
		if len(b) > 1024 && (strings.HasPrefix(ct, "text/") || strings.Contains(ct, "json") || strings.Contains(ct, "svg")) {
			var z bytes.Buffer
			w, _ := gzip.NewWriterLevel(&z, gzip.BestCompression)
			_, _ = w.Write(b)
			_ = w.Close()
			if z.Len() < len(b)*9/10 {
				f.gz = z.Bytes()
			}
		}
		s.files["/"+p] = f
		return nil
	})
	if err != nil {
		return nil, err
	}
	if s.files["/index.html"] == nil {
		return nil, fs.ErrNotExist
	}
	s.files["/"] = s.files["/index.html"]
	return s, nil
}

func (s *Server) headers(h http.Header) {
	h.Set("Content-Security-Policy", csp)
	h.Set("Permissions-Policy", permissions)
	h.Set("X-Content-Type-Options", "nosniff")
	h.Set("X-Frame-Options", "DENY")
	h.Set("Referrer-Policy", "no-referrer")
	h.Set("Cross-Origin-Opener-Policy", "same-origin")
	h.Set("Cross-Origin-Embedder-Policy", "require-corp")
	h.Set("Cross-Origin-Resource-Policy", "same-origin")
	h.Set("Origin-Agent-Cluster", "?1")
	h.Set("X-Permitted-Cross-Domain-Policies", "none")
	if s.opt.HSTS {
		h.Set("Strict-Transport-Security", "max-age=63072000; includeSubDomains")
	}
}

func fail(w http.ResponseWriter, code int) {
	h := w.Header()
	h.Set("Content-Type", "text/plain; charset=utf-8")
	h.Set("Cache-Control", "no-store")
	w.WriteHeader(code)
	_, _ = w.Write([]byte(http.StatusText(code) + "\n"))
}

type recorder struct {
	http.ResponseWriter
	code int
}

func (r *recorder) WriteHeader(c int) { r.code = c; r.ResponseWriter.WriteHeader(c) }

// ServeHTTP implements http.Handler.
func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	ip := s.client(r)
	if s.opt.AccessLog {
		rec, t0 := &recorder{w, 200}, time.Now()
		w = rec
		defer func() {
			s.opt.Log.Info("request", "client", ip, "method", r.Method, "path", r.URL.Path, "status", rec.code, "ms", time.Since(t0).Milliseconds())
		}()
	}
	s.headers(w.Header())
	switch {
	case s.limit != nil && r.URL.Path != "/healthz" && !s.limit.allow(ip, time.Now()):
		w.Header().Set("Retry-After", "5")
		fail(w, http.StatusTooManyRequests)
	case len(s.hosts) > 0 && !s.hosts[hostname(r.Host)]:
		fail(w, http.StatusMisdirectedRequest)
	case r.Method != http.MethodGet && r.Method != http.MethodHead:
		w.Header().Set("Allow", "GET, HEAD")
		w.Header().Set("Connection", "close")
		fail(w, http.StatusMethodNotAllowed)
	case r.ContentLength != 0:
		w.Header().Set("Connection", "close")
		fail(w, http.StatusBadRequest)
	case r.URL.Path == "/healthz":
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		_, _ = w.Write([]byte("ok\n"))
	default:
		s.serve(w, r)
	}
}

func (s *Server) serve(w http.ResponseWriter, r *http.Request) {
	f := s.files[r.URL.Path]
	if f == nil {
		fail(w, http.StatusNotFound)
		return
	}
	h, body, tag := w.Header(), f.body, f.etag
	h.Set("Content-Type", f.ctype)
	h.Set("Cache-Control", f.cache)
	if f.gz != nil {
		h.Set("Vary", "Accept-Encoding")
		if acceptsGzip(r.Header.Get("Accept-Encoding")) && r.Header.Get("Range") == "" {
			h.Set("Content-Encoding", "gzip")
			body, tag = f.gz, tag+"-gz"
		}
	}
	h.Set("Etag", `"`+tag+`"`)
	http.ServeContent(w, r, "", time.Time{}, bytes.NewReader(body)) // handles ranges and validators
}

func acceptsGzip(v string) bool {
	for _, p := range strings.Split(v, ",") {
		name, q, _ := strings.Cut(strings.TrimSpace(p), ";")
		if strings.EqualFold(name, "gzip") {
			q = strings.ReplaceAll(q, " ", "")
			return q != "q=0" && q != "q=0.0" && q != "q=0.00" && q != "q=0.000"
		}
	}
	return false
}

func hostname(hostport string) string {
	if h, _, err := net.SplitHostPort(hostport); err == nil {
		hostport = h
	}
	return strings.ToLower(strings.Trim(hostport, "[]"))
}

// client finds the address to account for. X-Forwarded-For counts only when it
// was added by a trusted proxy, and then only its rightmost untrusted entry.
func (s *Server) client(r *http.Request) netip.Addr {
	ap, _ := netip.ParseAddrPort(r.RemoteAddr)
	ip := ap.Addr().Unmap().WithZone("")
	if !s.trusted(ip) {
		return bucket(ip)
	}
	hops := strings.Split(strings.Join(r.Header.Values("X-Forwarded-For"), ","), ",")
	for i := len(hops) - 1; i >= 0; i-- {
		a, err := netip.ParseAddr(strings.TrimSpace(hops[i]))
		if err != nil {
			break
		}
		if ip = a.Unmap().WithZone(""); !s.trusted(ip) {
			break
		}
	}
	return bucket(ip)
}

func (s *Server) trusted(ip netip.Addr) bool {
	for _, p := range s.opt.TrustedProxies {
		if p.Contains(ip) {
			return true
		}
	}
	return false
}

// bucket groups IPv6 clients by /64, which is what one customer usually gets.
func bucket(ip netip.Addr) netip.Addr {
	if ip.Is6() {
		if p, err := ip.Prefix(64); err == nil {
			return p.Addr()
		}
	}
	return ip
}
