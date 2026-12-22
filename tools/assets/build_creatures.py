#!/usr/bin/env python3
"""Turn background-removed wildlife photographs into animatable "photo meshes".

usage: build_creatures.py CUTOUT_DIR SOURCES_JSON OUT_DIR

For every subject this writes a colour+alpha WebP (edges de-fringed and bled so
that filtering never picks up background) and a coarse depth grid obtained by
solving a Poisson equation inside the silhouette, i.e. "inflating" the photo.
The browser rebuilds a closed, bendable 3D body from that grid.
"""
import base64, json, os, sys
import cv2
import numpy as np
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve

SRC, SOURCES, OUT = (sys.argv[1:4] + [""] * 3)[:3]

# name: (cutout, kind, dict(options)).  rot is degrees counter-clockwise applied
# after flip; fish and birds end up facing right, everything seen from above
# ends up facing up.
S = dict(
    # fish -------------------------------------------------------------------
    bicolor=("angel35", "fish", {}),
    emperor=("angel6", "fish", dict(rot=17)),
    regal=("angel7", "fish", dict(flip=1, rot=30)),
    teardrop=("bfish21", "fish", dict(flip=1)),
    raccoon=("bfish8", "fish", dict(rot=-14)),
    tomato=("clown6", "fish", dict(flip=1, rot=-13)),
    clarkii=("clown30", "fish", dict(rot=-13, drop=[(0.45, 0.0), (1.0, 0.0), (1.0, 0.58), (0.88, 0.5), (0.8, 0.36), (0.62, 0.355), (0.45, 0.33)])),
    powderblue=("tang14", "fish", {}),
    sohal=("tang20", "fish", dict(rot=-8)),
    lined=("tang31", "fish", dict(gain=1.25)),
    # birds ------------------------------------------------------------------
    bluetit=("bluetit7", "bird", dict(flip=1)),
    bluetit2=("bluetit10", "bird", dict(flip=1, gain=1.15)),
    cardinal=("cardinal39", "bird", dict(flip=1)),
    goldfinch=("goldfinch14", "bird", {}),
    robin=("robin17", "bird", dict(flip=1)),
    bluejay=("jay1", "bird", dict(flip=1)),
    # butterflies (one good half is mirrored so both wings share a hinge) ------
    monarch=("monarch13", "butterfly", dict(erode=5, dark=1)),
    admiral=("nymph23", "butterfly", dict(side=1)),
    checkerspot=("nymph25", "butterfly", dict(rot=-6)),
    birdwing=("swallow2", "butterfly", dict(rot=90, axis=0.41, side=1)),
    zebra=("swallow26", "butterfly", dict(side=-1)),
    tiger=("swallow31", "butterfly", dict(side=-1)),
    # crawlers -----------------------------------------------------------------
    beetle=("beetle35", "crawler", {}),
    tenlined=("beetle33", "crawler", {}),
    ladybird=("ladyb24", "crawler", dict(rot=-24)),
    eyed=("ladyb13", "crawler", dict(rot=8)),
    fly=("fly34", "crawler", dict(rot=-4, keepalpha=1)),
    roach=("roach22", "crawler", dict(rot=52)),
    gecko=("gecko22", "crawler", dict(rot=122)),
    # set dressing -------------------------------------------------------------
    coral_elkhorn=("acro14", "prop", {}), coral_white=("acro15", "prop", {}),
    coral_gold=("acro18", "prop", {}), coral_blue=("acro2", "prop", {}),
    coral_finger=("acro33", "prop", {}), coral_table=("acro39", "prop", {}),
    coral_soft=("gorg9", "prop", {}), anemone_pink=("anem9", "prop", {}),
    anemone_red=("anem19", "prop", {}), sponge=("gorg5", "prop", {}),
    daisy=("daisy24", "prop", {}), poppy=("poppy2", "prop", {}), poppy2=("poppy6", "prop", {}),
    cornflower=("cornf26", "prop", {}), cornflower2=("cornf17", "prop", {}),
    coneflower=("lav11", "prop", {}), coneflower2=("lav10", "prop", {}),
    lily=("lily13", "prop", dict(drop=[(0, 0), (.12, .32), (.3, .14), (1, .3), (1, 0)])),
    lilypad=("lily7", "prop", dict(keep=(0, 0, 0.5, 1))),
    lilypad2=("lily21", "prop", dict(keep=(0, 0, 1, 0.61))),
    feather=("feather37", "prop", {}),
)
MAXPX = dict(fish=1024, bird=1024, butterfly=900, crawler=800, prop=768)
GRID = dict(fish=72, bird=72, butterfly=36, crawler=48, prop=28)


def crop(im):
    ys, xs = np.where(im[..., 3] > 60)
    return im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def largest(a, keep_ratio=0.02):
    n, l, st, _ = cv2.connectedComponentsWithStats((a > 90).astype(np.uint8))
    big = st[1:, 4].max()
    ok = np.isin(l, [i for i in range(1, n) if st[i, 4] > big * keep_ratio])
    return nd.binary_dilation(ok, iterations=3)


def bleed(im):
    """Replace colour at soft edges/outside by the nearest solid interior colour."""
    a = im[..., 3]
    core = nd.binary_erosion(a > 215, iterations=2)
    if core.sum() < 50:
        core = a > 128
    idx = nd.distance_transform_edt(~core, return_distances=False, return_indices=True)
    rgb = im[..., :3][idx[0], idx[1]]
    smooth = cv2.GaussianBlur(rgb, (0, 0), 1.2)
    rgb = np.where(core[..., None], rgb, smooth)
    return np.dstack([rgb, a])


def inflate(alpha, cols):
    """Poisson inflation, returned as an 8 bit (rows, cols) vertex grid."""
    h, w = alpha.shape
    rows = max(6, int(round(cols * h / w)))
    s = 4
    m = cv2.resize(alpha, ((cols - 1) * s, (rows - 1) * s), interpolation=cv2.INTER_AREA) > 110
    m = np.pad(m, 1)
    idx = -np.ones(m.shape, int); idx[m] = np.arange(m.sum())
    ys, xs = np.where(m); n = len(ys); me = idx[ys, xs]
    R, C, V = [me], [me], [np.full(n, 4.0)]
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        nb = idx[ys + dy, xs + dx]; k = nb >= 0
        R.append(me[k]); C.append(nb[k]); V.append(np.full(k.sum(), -1.0))
    u = spsolve(coo_matrix((np.concatenate(V), (np.concatenate(R), np.concatenate(C))), (n, n)).tocsr(), np.ones(n))
    z = np.zeros(m.shape); z[m] = np.sqrt(u)
    scale = z.max()
    near = nd.maximum_filter(m.astype(np.uint8), size=2 * s + 1)
    g = np.zeros((rows, cols), np.uint8)
    for r in range(rows):
        for c in range(cols):
            y, x = min(r * s + 1, m.shape[0] - 1), min(c * s + 1, m.shape[1] - 1)
            if near[y, x]:
                g[r, c] = 1 + int(round(254 * z[y, x] / scale))
    # half thickness relative to image width
    return g, float(scale / (cols * s))


def build(name, cut, kind, o):
    im = cv2.imread(f"{SRC}/{cut}.png", cv2.IMREAD_UNCHANGED)
    if "keep" in o:
        im = crop(im); h, w = im.shape[:2]; x0, y0, x1, y1 = o["keep"]
        im = im[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]
    im = crop(im).copy()
    if "drop" in o:
        h, w = im.shape[:2]
        poly = (np.array(o["drop"]) * (w, h)).astype(np.int32)
        mask = np.ones((h, w), np.uint8); cv2.fillPoly(mask, [poly], 0)
        im[..., 3] = im[..., 3] * mask
    if o.get("dark"):  # remove the soft cast shadow of a pinned specimen
        hsv = cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2HSV)
        sh = (hsv[..., 1] < 175) & (hsv[..., 2] < 95) & (hsv[..., 2] > 34)
        blur = cv2.GaussianBlur(im[..., :3], (0, 0), 3)
        flat = np.abs(im[..., :3].astype(int) - blur.astype(int)).sum(2) < 14
        reach = nd.binary_dilation(im[..., 3] < 60, iterations=26)
        im[..., 3][nd.binary_opening(sh & flat & reach, iterations=2)] = 0
    a = im[..., 3].astype(np.float32)
    if not o.get("keepalpha"):
        a = np.clip((a - 70) / 130, 0, 1) * 255
    a = a * largest(a.astype(np.uint8), 0.9 if kind == "butterfly" else 0.02)
    if o.get("erode"):
        a = cv2.erode(a, np.ones((o["erode"], o["erode"])))
    im[..., 3] = a.astype(np.uint8)
    im = bleed(im)
    if o.get("flip"):
        im = im[:, ::-1].copy()
    if o.get("rot"):
        h, w = im.shape[:2]; d = int(np.hypot(h, w)) + 4
        M = cv2.getRotationMatrix2D((w / 2, h / 2), o["rot"], 1); M[0, 2] += d / 2 - w / 2; M[1, 2] += d / 2 - h / 2
        alpha = cv2.warpAffine(im[..., 3], M, (d, d), flags=cv2.INTER_CUBIC)
        rgb = cv2.warpAffine(im[..., :3], M, (d, d), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        im = np.dstack([rgb, alpha])
    im = crop(im)
    if kind == "butterfly":
        a = im[..., 3].astype(float); h, w = a.shape
        # the body axis is the mirror line with the best left/right overlap
        best = max(range(int(w * .3), int(w * .7)), key=lambda c: (lambda k: (np.minimum(a[:, c - k:c][:, ::-1], a[:, c:c + k])).sum())(min(c, w - c)))
        best = int(o["axis"] * w) if "axis" in o else best
        side = o.get("side", 1); half = im[:, best:] if side > 0 else im[:, :best][:, ::-1]
        im = np.concatenate([half[:, ::-1], half], 1)
    if "gain" in o:
        im[..., :3] = np.clip(im[..., :3].astype(float) * o["gain"], 0, 255)
    pad = 6
    im = cv2.copyMakeBorder(im, pad, pad, pad, pad, cv2.BORDER_REPLICATE); im[:pad, :, 3] = im[-pad:, :, 3] = 0; im[:, :pad, 3] = im[:, -pad:, 3] = 0
    im = bleed(im)
    s = min(1, MAXPX[kind] / max(im.shape[:2]))
    if s < 1:
        im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    from PIL import Image
    Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGRA2RGBA)).save(f"{OUT}/{name}.webp", quality=86, alpha_quality=92, method=6, exact=True)
    g, t = inflate(im[..., 3], GRID[kind])
    return name, dict(kind=kind, w=im.shape[1], h=im.shape[0], cols=g.shape[1], rows=g.shape[0], thick=round(t, 4), depth=base64.b64encode(g.tobytes()).decode())


if __name__ == "__main__":
    from concurrent.futures import ProcessPoolExecutor
    only = set(sys.argv[4:])
    todo = {k: v for k, v in S.items() if not only or k in only}
    path = f"{OUT}/creatures.json"
    meta = json.load(open(path)) if only and os.path.exists(path) else {}
    with ProcessPoolExecutor(4) as ex:
        for f in [ex.submit(build, k, *v) for k, v in todo.items()]:
            k, v = f.result(); meta[k] = v
    json.dump(dict(sorted(meta.items())), open(path, "w"), separators=(",", ":"))
    src = json.load(open(SOURCES))
    json.dump({k: dict(title=src[v[0]]["title"], author=src[v[0]]["artist"], license=src[v[0]]["lic"], page=src[v[0]]["page"]) for k, v in sorted(S.items())}, open(f"{OUT}/sources.json", "w"), indent=1)
