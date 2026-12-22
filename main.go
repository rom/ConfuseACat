// Command confuseacat serves living pictures for cats.
package main

import (
	"context"
	"crypto/tls"
	"crypto/x509"
	"encoding/pem"
	"errors"
	"flag"
	"fmt"
	"log/slog"
	"net"
	"net/http"
	"net/netip"
	"os"
	"os/signal"
	"runtime/debug"
	"strings"
	"syscall"
	"time"

	"github.com/rom/confuseacat/internal/httpd"
	"github.com/rom/confuseacat/internal/sandbox"
	"github.com/rom/confuseacat/internal/sdnotify"
	"github.com/rom/confuseacat/web"
)

var version = "dev"

func main() {
	if len(os.Args) == 3 && os.Args[1] == sandbox.ProbeArg {
		os.Exit(sandbox.Probe(os.Args[2]))
	}
	if err := run(os.Args[1:]); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return
		}
		fmt.Fprintln(os.Stderr, "confuseacat:", err)
		os.Exit(1)
	}
}

func run(args []string) error {
	fl := flag.NewFlagSet("confuseacat", flag.ContinueOnError)
	fl.Usage = func() {
		fmt.Fprintf(fl.Output(), "Usage: confuseacat [flags]\n       confuseacat selfcheck    try to break out of the sandbox\n       confuseacat healthcheck  ask a running server whether it is well\n       confuseacat version\n\nFlags:\n")
		fl.PrintDefaults()
	}
	addr := fl.String("addr", "127.0.0.1:8080", "address to listen on; use :8080 to reach it from tablets and TVs. Ignored with systemd socket activation")
	mode := fl.String("sandbox", "auto", "auto, strict (refuse to start unless every layer is active) or off")
	cert := fl.String("tls-cert", "", "TLS certificate file (PEM)")
	key := fl.String("tls-key", "", "TLS key file (PEM)")
	hosts := fl.String("hosts", "", "comma separated host names to answer to; empty for any")
	proxies := fl.String("trusted-proxies", "", "comma separated networks whose X-Forwarded-For is believed")
	rate := fl.Float64("rate", 80, "requests per second and client, 0 for no limit")
	burst := fl.Float64("burst", 600, "requests a client may make at once")
	conns := fl.Int("max-conns", 512, "open connections in total")
	perIP := fl.Int("max-conns-per-client", 128, "open connections per client")
	access := fl.Bool("access-log", false, "log every request")
	if err := fl.Parse(args); err != nil {
		return err
	}
	switch fl.Arg(0) {
	case "":
	case "version":
		fmt.Println("confuseacat", version)
		return nil
	case "selfcheck":
		return sandbox.SelfCheck(func(s string) { fmt.Println(s) })
	case "healthcheck":
		return healthcheck(*addr, *cert)
	default:
		return fmt.Errorf("unknown command %q", fl.Arg(0))
	}
	m, err := sandbox.ParseMode(*mode)
	if err != nil {
		return err
	}
	if *conns < 1 || *perIP < 1 {
		return errors.New("connection limits must be at least 1")
	}
	if (*cert == "") != (*key == "") {
		return errors.New("-tls-cert and -tls-key belong together")
	}
	log := slog.New(slog.NewTextHandler(os.Stderr, nil))
	nets, err := prefixes(*proxies)
	if err != nil {
		return err
	}
	useTLS := *cert != ""

	// Everything below, up to the sandbox, is what needs access to the system.
	time.Now().Local().Zone() // loads the time zone
	var tc *tls.Config
	if useTLS {
		pair, err := tls.LoadX509KeyPair(*cert, *key)
		if err != nil {
			return err
		}
		tc = &tls.Config{MinVersion: tls.VersionTLS13, Certificates: []tls.Certificate{pair}, NextProtos: []string{"h2", "http/1.1"}}
	}
	handler, err := httpd.New(web.Static(), httpd.Options{Hosts: split(*hosts), TrustedProxies: nets, HSTS: useTLS, Rate: *rate, Burst: *burst, AccessLog: *access, Log: log})
	if err != nil {
		return err
	}
	notify := sdnotify.New()
	ln, err := sdnotify.Listener()
	if err != nil {
		return err
	}
	if ln == nil {
		if ln, err = net.Listen("tcp", *addr); err != nil {
			return err
		}
	}
	ln = httpd.LimitListener(ln, *conns, *perIP, nets)
	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	debug.FreeOSMemory()

	if os.Geteuid() == 0 {
		if m == sandbox.Strict {
			return errors.New("refusing to run as root in strict mode")
		}
		log.Warn("running as root; use an ordinary or dynamic user instead")
	}
	report, err := sandbox.Apply(m)
	if err != nil {
		return fmt.Errorf("sandbox: %w", err)
	}
	if m == sandbox.Off {
		log.Warn("the sandbox is switched off")
	}
	for _, l := range report {
		if l.Err != nil {
			log.Warn("sandbox", "layer", l.Name, "active", false, "reason", l.Err)
		} else {
			log.Info("sandbox", "layer", l.Name, "active", true, "detail", l.Detail)
		}
	}

	srv := &http.Server{
		Handler: handler, TLSConfig: tc, ErrorLog: slog.NewLogLogger(log.Handler(), slog.LevelDebug),
		ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second, WriteTimeout: 3 * time.Minute, IdleTimeout: time.Minute, MaxHeaderBytes: 8 << 10,
	}
	done := make(chan error, 1)
	go func() {
		if useTLS {
			done <- srv.ServeTLS(ln, "", "")
		} else {
			done <- srv.Serve(ln)
		}
	}()
	scheme := "http"
	if useTLS {
		scheme = "https"
	}
	log.Info("ready", "url", scheme+"://"+ln.Addr().String(), "version", version)
	notify.Send("READY=1\nSTATUS=Entertaining cats on " + ln.Addr().String())
	quit := make(chan struct{})
	go notify.Watchdog(quit, func() bool { return true })

	select {
	case err := <-done:
		return err
	case <-stop:
	}
	close(quit)
	notify.Send("STOPPING=1")
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := srv.Shutdown(ctx); err != nil {
		_ = srv.Close()
	}
	return nil
}

// healthcheck asks the server on this machine for a sign of life. With TLS it
// expects to meet exactly the configured certificate.
func healthcheck(addr, cert string) error {
	host, port, err := net.SplitHostPort(addr)
	if err != nil {
		return err
	}
	if host == "" || host == "0.0.0.0" || host == "::" {
		host = "127.0.0.1"
	}
	scheme, tr := "http", &http.Transport{}
	if cert != "" {
		b, err := os.ReadFile(cert)
		if err != nil {
			return err
		}
		block, _ := pem.Decode(b)
		if block == nil {
			return errors.New("no certificate in " + cert)
		}
		leaf, err := x509.ParseCertificate(block.Bytes)
		if err != nil {
			return err
		}
		pool := x509.NewCertPool()
		pool.AddCert(leaf)
		tc := &tls.Config{RootCAs: pool, MinVersion: tls.VersionTLS13}
		if len(leaf.DNSNames) > 0 {
			tc.ServerName = strings.Replace(leaf.DNSNames[0], "*", "health", 1)
		}
		scheme, tr.TLSClientConfig = "https", tc
	}
	c := &http.Client{Timeout: 3 * time.Second, Transport: tr}
	res, err := c.Get(scheme + "://" + net.JoinHostPort(host, port) + "/healthz")
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return fmt.Errorf("unhealthy: %s", res.Status)
	}
	return nil
}

func split(s string) []string {
	var out []string
	for _, p := range strings.Split(s, ",") {
		if p = strings.TrimSpace(p); p != "" {
			out = append(out, p)
		}
	}
	return out
}

func prefixes(s string) ([]netip.Prefix, error) {
	var out []netip.Prefix
	for _, p := range split(s) {
		if !strings.Contains(p, "/") {
			a, err := netip.ParseAddr(p)
			if err != nil {
				return nil, err
			}
			out = append(out, netip.PrefixFrom(a, a.BitLen()))
			continue
		}
		n, err := netip.ParsePrefix(p)
		if err != nil {
			return nil, err
		}
		out = append(out, n.Masked())
	}
	return out, nil
}
