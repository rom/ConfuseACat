// Package sandbox lets the process give up everything it does not need once
// its listening socket is open. It needs no privileges and complements, rather
// than replaces, the protection configured in systemd, SELinux or a container.
package sandbox

import (
	"errors"
	"fmt"
	"strings"
)

// Mode says what happens when a layer is not available.
type Mode string

const (
	Auto   Mode = "auto"   // use what the kernel offers and log the rest
	Strict Mode = "strict" // refuse to start unless every layer is active
	Off    Mode = "off"
)

// ParseMode validates a command line value.
func ParseMode(s string) (Mode, error) {
	switch m := Mode(s); m {
	case Auto, Strict, Off:
		return m, nil
	}
	return "", fmt.Errorf("unknown sandbox mode %q (use auto, strict or off)", s)
}

// Layer is the outcome of one protection.
type Layer struct {
	Name   string
	Detail string
	Err    error
}

// Report lists all layers in the order they were applied.
type Report []Layer

func (r Report) String() string {
	p := make([]string, 0, len(r))
	for _, l := range r {
		if l.Err != nil {
			p = append(p, fmt.Sprintf("%s: NOT ACTIVE (%v)", l.Name, l.Err))
		} else {
			p = append(p, fmt.Sprintf("%s: %s", l.Name, l.Detail))
		}
	}
	return strings.Join(p, "; ")
}

// Err joins the failures of all layers.
func (r Report) Err() error {
	var errs []error
	for _, l := range r {
		if l.Err != nil {
			errs = append(errs, fmt.Errorf("%s: %w", l.Name, l.Err))
		}
	}
	return errors.Join(errs...)
}

// Apply confines the whole process, irreversibly.
func Apply(m Mode) (Report, error) {
	if m == Off {
		return nil, nil
	}
	r := apply()
	if m == Strict {
		return r, r.Err()
	}
	return r, nil
}
