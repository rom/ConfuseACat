# ConfuseACat

Living pictures for curious cats. ConfuseACat fills a phone, tablet, computer or 4K TV with birds, fish, mice, butterflies, a laser dot and other things a cat cannot ignore. The animals react when a paw lands. It is not a game: there is no score and nothing to win.

![The home screen with ten scenes, language flags and the intensity control](docs/home.webp)

| | | |
|---|---|---|
| ![Birds on a log](docs/garden-moving.webp) | ![Koi under rippling water](docs/pond-moving.webp) | ![Mice around an apple](docs/mice-moving.webp) |

## Quick start

You need Go 1.27 or later. Node is needed only to change the browser client.

```bash
git clone https://github.com/rom/confuseacat && cd confuseacat
```

```bash
make run
```

Open <http://localhost:8080>, or `http://<address of this computer>:8080` on a tablet or TV in the same network. The result is one file, `confuseacat`, that contains everything.

By default the program listens on `127.0.0.1` only; `make run` opens it to your network.

## What is in it

| Scene | |
|---|---|
| **Garden birds** ![](docs/garden.webp) | **Coral reef** ![](docs/reef.webp) |
| **Koi pond** ![](docs/pond.webp) | **Laser dot** ![](docs/laser.webp) |
| **Woodland mice** ![](docs/mice.webp) | **Butterfly meadow** ![](docs/meadow.webp) |
| **Creepy crawlers** ![](docs/crawlers.webp) | **Toy box** ![](docs/toys.webp) |
| **Firefly night** ![](docs/fireflies.webp) | **Cat cinema** (real film) ![](docs/cinema.webp) |

- **Five intensity levels**, from Doze (a few slow animals) to Zoomies (many, fast and bold).
- **Music for every scene and level**, composed while it plays. Tempo and instruments follow the level.
- **Sound effects** for wings, water, paws and toys, and field recordings of birds, crickets and frogs.
- **Demo mode** tours all scenes while a virtual paw plays. Start it from the home screen or open `/?demo=1`.
- **Ten languages**, chosen with the flags on the home screen or in Settings: English, Swedish, Norwegian, Danish, Finnish, German, French, Spanish, Italian and Japanese.
- **Paw lock**: leaving a scene takes a two-second hold on the corner button, so a cat stays in.
- **Session length**: the scene winds down by itself and suggests a nap.
- **Online help** in every language, with advice on keeping it safe and fun for the cat.
- **Phones to 4K TVs**: touch, mouse, keyboard and TV remote. The resolution adapts to the graphics hardware.

![Demo mode](docs/demo.webp)

| Settings | Help |
|---|---|
| ![Settings](docs/settings.webp) | ![Help](docs/help.webp) |

| Tablet, German | Phone, Swedish |
|---|---|
| <img src="docs/tablet.webp" width="420" alt="Tablet layout"> | <img src="docs/phone.webp" width="280" alt="Phone layout"> |

Links can start a scene directly: `/?scene=pond&level=2&lang=sv`. Scenes are `garden`, `reef`, `laser`, `mice`, `pond`, `meadow`, `crawlers`, `toys`, `fireflies` and `cinema`.

Browsers keep the screen awake only on `https://` or `localhost`. Use TLS, or raise the screen timeout on the tablet.

### Be kind to the cat

Stay nearby, secure the screen so that it cannot tip over, and keep sessions to 5 to 15 minutes. Finish the laser dot with a toy or treat the cat can really catch.

## Options

```
-addr 127.0.0.1:8080        address to listen on
-sandbox auto               auto, strict (refuse to start unless every layer is active) or off
-tls-cert, -tls-key         serve HTTPS (TLS 1.3 only) with HTTP/2 and HSTS
-hosts                      host names to answer to, for example cats.example.org
-trusted-proxies            networks whose X-Forwarded-For is believed
-rate 80, -burst 600        requests per second and client
-max-conns 512, -max-conns-per-client 128
-access-log                 log every request
```

`confuseacat selfcheck` tries to break out of the sandbox, `confuseacat healthcheck` asks a running server whether it is well.

## Security

The server hands out embedded files and nothing else, so it can give up almost everything. It has one dependency, `golang.org/x/sys`.

**The program confines itself** as soon as its socket is open. This needs no privileges:

| Layer | Effect |
|---|---|
| `no_new_privs`, capabilities | none held, none obtainable |
| Landlock | no access to any file; no TCP connect or bind; no abstract sockets; no signals to other processes |
| seccomp | about 50 system calls allowed. No new sockets, no executable memory, threads but no processes. `execve`, `ptrace`, `bpf`, `io_uring`, namespaces and similar kill the process |
| Memory | write+execute refused by the kernel, no core dumps, not traceable |

Landlock needs Linux 5.13, and 6.12 for all of it. With `-sandbox auto` missing layers are logged; with `strict` the server refuses to start.

**In the browser**: a Content Security Policy without `unsafe-*`, Trusted Types, cross-origin isolation headers and a restrictive Permissions Policy. No cookies, no third-party requests.

**On the network**: GET and HEAD only, no request bodies, short timeouts, small headers, limits on requests and connections per client.

**The system around it** is in [`deploy/`](deploy):

| | |
|---|---|
| `systemd/` | Socket activation, so the service has no network of its own. Dynamic user, empty root file system, system call filter. `systemd-analyze security` rates it 0.5 of 10 (lower is safer) |
| `selinux/` | Policy module with its own domain and port type |
| `apparmor/` | Profile for distributions without SELinux |
| `container/` | Image from `scratch`, compose file and seccomp profile |
| `nftables/` | Home network only, with a limit on new connections |

### Install with systemd

```bash
make build && sudo install -m 755 confuseacat /usr/local/bin/
```

```bash
sudo cp deploy/systemd/confuseacat.* /etc/systemd/system/ && sudo systemctl daemon-reload && sudo systemctl enable --now confuseacat.socket
```

On Fedora, RHEL and others with SELinux (needs `selinux-policy-devel` and `policycoreutils-python-utils`):

```bash
sudo deploy/selinux/install.sh
```

The unit accepts private networks only. To serve the internet, put a reverse proxy in front and set `-hosts` and `-trusted-proxies`.

### Run in a container

```bash
docker compose -f deploy/container/compose.yaml up -d
```

## Development

| Path | |
|---|---|
| `main.go`, `internal/` | Server, sandbox, systemd protocol |
| `web/src/` | Client: three.js scenes, WebAudio music and effects, interface, translations |
| `web/static/` | Built client and media, embedded into the binary |
| `tools/assets/` | Scripts that turned photographs, scans and recordings into the media |
| `tools/shots/` | Renders scenes without a GPU, used for the pictures above |

```bash
make web
```

```bash
make check
```

To add a language, copy `web/src/i18n/en.js`, translate it and list it in `web/src/i18n/index.js`.

## Credits and licence

The code is under the GPL, see [LICENSE](LICENSE). The animals come from photographs and recordings on iNaturalist (CC0), scans from Poly Haven (CC0) and film by Tero Laakso, jcapaldi, utahdarkhorse (CC BY 2.0) and Iwan Gabovitch (CC0). Every source is listed in [credits.txt](web/static/credits.txt) and in the app under Settings, Credits.
