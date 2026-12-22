#!/usr/bin/env python3
"""Paint nishikigoi (koi) as seen from above: scales, skin patterns and fin rays.
usage: build_koi.py OUT_DIR   (updates OUT_DIR/creatures.json)"""
import base64, json, sys
OUT = sys.argv[1]; sys.argv = sys.argv[:1]
import cv2, numpy as np
from PIL import Image
from build_creatures import inflate, bleed
W, H, S = 1024, 560, 2
w, h = W * S, H * S
X, Y = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5 - h / 2) / w)
s = 1 - X                                                  # 0 nose .. 1 tail tip
prof = np.interp(np.linspace(0, .84, 400), [0, .012, .04, .1, .18, .28, .4, .55, .68, .78, .84], [0, .026, .046, .066, .081, .09, .088, .069, .043, .026, .021])
prof = np.convolve(np.pad(prof, 12, "edge"), np.ones(25) / 25, "valid"); prof[0:6] *= np.linspace(.2, 1, 6)
hw = np.interp(s, np.linspace(0, .84, 400), prof); q = Y / np.maximum(hw, 1e-5)
body = np.clip((hw - np.abs(Y)) * w / 2.0, 0, 1) * (s < .84)


def noise(rng, cells, sig=1.0):
    n = rng.normal(size=(max(2, int(cells * h / w)) + 2, cells + 2)).astype(np.float32)
    n = cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC); return n * sig


def fan(cx, cy, ang, spread, r, rng, rays=22, fork=0.0):
    """alpha and ray brightness of a fin fanning from (cx,cy); ang in degrees, x to the left."""
    dx, dy = -(X - cx), Y - cy; R = np.hypot(dx, dy); A = np.degrees(np.arctan2(dy, dx)) - ang; t = A / spread
    edge = r * (1 - .16 * np.abs(t) ** 2.4 - fork * np.exp(-(t * 3.2) ** 2)) * (1 + .012 * np.sin(A * 1.9))
    a = np.clip((edge - R) * w / 3, 0, 1) * np.clip((1 - np.abs(t)) * R * w * .05, 0, 1)
    wob = A + 2.0 * np.sin(R * 40)
    ray = .5 + .5 * np.cos(wob / spread * np.pi * rays); fine = .5 + .5 * np.cos(wob / spread * np.pi * rays * 3 * (1 + 0 * R))
    return a, .80 + .20 * ray ** 2 - .10 * fine * (R / r), R / r


def koi(name, base, red, black, seed, r_amt=.1, b_amt=2, r_cells=7, b_cells=9, tancho=False, scaly=.22, metal=0.):
    rng = np.random.default_rng(seed); col = np.ones((h, w, 3)) * np.array(base, float); a = body.copy()
    red, black = np.array(red, float), np.array(black, float)
    edge = noise(rng, 90, .07)
    if tancho: rm = np.clip((.052 - np.hypot(s - .1, Y * 1.05) + edge * .02) * 160, 0, 1)
    else: rm = np.clip((noise(rng, r_cells) - r_amt + edge) * 9, 0, 1) * np.clip((s - .045 + edge * .1) * 90, 0, 1)
    bm = np.clip((noise(rng, b_cells) - b_amt + edge * 1.5) * 10, 0, 1)
    for m, c in ((rm, red), (bm, black)):
        v = c * (1 + noise(rng, 40, .035)[..., None]); col = col * (1 - m[..., None]) + v * m[..., None]
    skin = col.copy()
    # scales: staggered rows in unrolled body coordinates
    th = np.arcsin(np.clip(q, -1, 1)) / (np.pi / 2); k = 17
    u = s * 62; v = th * k * .5; row = np.floor(u); vv = v + .5 * (row % 2); fu = u - row; fv = vv - np.floor(vv) - .5
    d = np.sqrt((fu * .95) ** 2 + (fv * 1.55) ** 2)
    rim = np.exp(-((d - .74) / .11) ** 2); gleam = np.exp(-((d - .42) / .2) ** 2)
    on = np.clip((s - .205 - .03 * (1 - q ** 2)) * 60, 0, 1) * np.clip((.83 - s) * 30, 0, 1)
    col *= 1 + (on * (-rim * scaly + gleam * (.07 + metal * .22)))[..., None]
    # head: gill plate, nostrils, lips
    gill = np.exp(-(((s - .192 + .022 * q ** 2) / .0035) ** 2)) * (np.abs(q) > .25); col *= 1 - .33 * gill[..., None]
    for sy in (-1, 1):
        n = np.exp(-((s - .035) ** 2 + (Y - sy * .017) ** 2) / (2 * .0022 ** 2)); col *= 1 - .7 * n[..., None]
    # round body shading and dorsal ridge
    sh = np.clip(1.03 - .52 * np.abs(q) ** 2.4, .2, 1.1); col *= sh[..., None]
    col += (60 + 60 * metal) * (np.exp(-((q + .18) / .16) ** 2) * (s > .02) * (.55 + .45 * np.sin(s * 9 + 1)))[..., None] * np.clip(1 - s, 0, 1)[..., None]
    out = np.zeros((h, w, 4)); finc = np.array(base, float) * .55 + 110
    def lay(al, ray, rr, c, op):
        al = al * op; out[..., :3] = out[..., :3] * (1 - al[..., None]) + (np.array(c) * ray[..., None]) * al[..., None] + 0
        out[..., 3] = np.maximum(out[..., 3], al)
    for sy in (-1, 1):
        lay(*fan(1 - .255, sy * .072, sy * 47, 31, .152, rng), finc * (1 - .0 * sy), .93)
        lay(*fan(1 - .50, sy * .058, sy * 34, 24, .085, rng, 16), finc, .9)
    t = fan(1 - .80, 0, 0, 27, .205, rng, 30, .30); tc = col[int(h / 2), int(w * .24)] * .35 + finc * .65
    lay(*t, tc, .94)
    for sy in (-1, 1):                                       # barbels
        b = np.exp(-(((Y - sy * (.024 + (s < .03) * (.03 - s) * .9)) / .0016) ** 2)) * (s < .03) * (s > .004); out[..., :3] = out[..., :3] * (1 - b[..., None]) + finc * .8 * b[..., None]; out[..., 3] = np.maximum(out[..., 3], b)
    out[..., :3] = out[..., :3] * (1 - a[..., None]) + col * a[..., None]; out[..., 3] = np.maximum(out[..., 3], a)
    # dorsal fin folded along the back
    df = np.clip((.009 * np.sin(np.clip((s - .36) / .27, 0, 1) * np.pi) - np.abs(Y - .004 * np.sin(s * 22))) * w / 3, 0, 1); ray = .72 + .28 * np.sin((s + np.abs(Y) * 2) * 520)
    out[..., :3] = out[..., :3] * (1 - .8 * df[..., None]) + skin * .85 * ray[..., None] * .8 * df[..., None]
    for sy in (-1, 1):                                       # eyes
        ex, ey = s - .066, Y - sy * .0525; r = np.hypot(ex, ey * 1.35)
        for rad, c in ((.0105, (60, 50, 40)), (.0085, (18, 14, 12))): m = np.clip((rad - r) * w / 2, 0, 1)[..., None]; out[..., :3] = out[..., :3] * (1 - m) + np.array(c) * m; out[..., 3] = np.maximum(out[..., 3], m[..., 0])
        g = np.exp(-((ex + .002) ** 2 + (ey - .002) ** 2) / (2 * .0014 ** 2)); out[..., :3] += 190 * g[..., None]
    out[..., 3] *= 255; im = np.clip(out, 0, 255).astype(np.uint8)
    im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA); im = cv2.copyMakeBorder(im, 4, 4, 4, 4, cv2.BORDER_CONSTANT); im = bleed(im)
    Image.fromarray(im).save(f"{OUT}/{name}.webp", quality=88, alpha_quality=92, method=6, exact=True)
    g, t = inflate(im[..., 3], 64)
    return dict(kind="koi", w=im.shape[1], h=im.shape[0], cols=g.shape[1], rows=g.shape[0], thick=round(t, 4), depth=base64.b64encode(g.tobytes()).decode())


R, K = (226, 62, 18), (26, 25, 30)
new = dict(
    koi_kohaku=koi("koi_kohaku", (247, 241, 230), R, K, 3, .05),
    koi_sanke=koi("koi_sanke", (246, 240, 230), (222, 58, 20), K, 11, .15, .75, 6, 16),
    koi_showa=koi("koi_showa", (238, 230, 220), (214, 52, 16), K, 21, .2, .0, 6, 7),
    koi_ogon=koi("koi_ogon", (240, 176, 44), (250, 190, 70), K, 5, .9, 9, scaly=.34, metal=1.),
    koi_asagi=koi("koi_asagi", (112, 138, 164), (214, 92, 40), (60, 78, 104), 9, 1.0, 1.2, scaly=.42),
    koi_tancho=koi("koi_tancho", (249, 245, 238), R, K, 13, tancho=True),
)
p = f"{OUT}/creatures.json"; m = json.load(open(p)); m.update(new); json.dump(dict(sorted(m.items())), open(p, "w"), separators=(",", ":"))
