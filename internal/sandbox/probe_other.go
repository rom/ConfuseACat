//go:build !linux || !(amd64 || arm64)

package sandbox

import "errors"

const ProbeArg = "sandbox-probe"

func Probe(string) int { return 5 }

func SelfCheck(func(string)) error {
	return errors.New("the sandbox is not available on this platform")
}
