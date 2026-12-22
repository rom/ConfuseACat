//go:build !linux || !(amd64 || arm64)

package sandbox

import "errors"

func apply() Report {
	return Report{{Name: "sandbox", Err: errors.New("only available on Linux on amd64 and arm64")}}
}
