.PHONY: all build web test check selfcheck run clean
VERSION ?= $(shell git describe --tags --always --dirty 2>/dev/null || echo dev)
export CGO_ENABLED = 0

all: build

build: ## the server; the client is already built and committed
	go build -trimpath -ldflags "-s -w -X main.version=$(VERSION)" -o confuseacat .

web: ## rebuild the browser client (needs Node)
	cd web && npm ci && node build.mjs

test:
	go vet ./...
	go test ./...

selfcheck: build ## try to break out of the sandbox
	./confuseacat selfcheck

check: test selfcheck
	systemd-analyze security --offline=true --threshold=10 deploy/systemd/confuseacat.service

run: build
	./confuseacat -addr :8080

clean:
	rm -f confuseacat
