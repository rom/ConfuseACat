#!/usr/bin/env python3
"""Paint anatomically laid out bird wings, feather by feather and barb by barb.
usage: build_wings.py OUT_DIR   (root at the left, leading edge at the top)"""
import sys
import cv2, numpy as np
from PIL import Image
OUT = sys.argv[1]; W, H, SS = 640, 400, 2
rng = np.random.default_rng(7)


def feather(cv, base, ang, ln, wd, col, edge, tip, bar=None):
    a = np.radians(ang); d = np.array([np.cos(a), np.sin(a)]); n = np.array([-d[1], d[0]])
    base = np.array(base, float)
    def shaft(t): return base + d * ln * t + n * wd * .35 * t * t
    def half(t): return wd * (np.clip(t * 9, 0, 1) ** .5) * np.sqrt(np.clip(1 - max(0, (t - .72) / .28) ** 2.2, 0, 1))
    N = int(ln * 1.1)
    for side, k in ((-1, .42), (1, .62)):       # leading vane is the narrow one
        for i in range(N):
            t = i / N; p = shaft(max(0, t - wd * .55 / ln)); q = shaft(t) + n * side * half(t) * k * 2
            c = np.array(col, float) * (1 - .25 * t)
            if bar and (t * bar[0]) % 1 < bar[1]: c = np.array(bar[2], float)
            if t > .9: c = c * .4 + np.array(tip, float) * .6
            c = c * (1 + rng.normal(0, .05)) * (1.08 if side < 0 else .92)
            m = p + (q - p) * .78
            cv2.line(cv, tuple(int(v * 8) for v in p), tuple(int(v * 8) for v in m), (*np.clip(c, 0, 255), 255), 3, cv2.LINE_AA, 3)
            e = np.array(edge, float) * (1 + rng.normal(0, .05))
            cv2.line(cv, tuple(int(v * 8) for v in m), tuple(int(v * 8) for v in q), (*np.clip(e if side < 0 else c * .85, 0, 255), 255), 3, cv2.LINE_AA, 3)
    pts = np.array([shaft(t) * 8 for t in np.linspace(0, .97, 24)], np.int32)
    cv2.polylines(cv, [pts], False, (*np.clip(np.array(col, float) * .45 + 70, 0, 255), 255), 2, cv2.LINE_AA, 3)


def over(dst, src):
    a = src[..., 3:4] / 255.0; soft = cv2.GaussianBlur(src[..., 3], (0, 0), 6)[..., None] / 255.0
    dst[..., :3] = dst[..., :3] * (1 - .35 * soft)          # contact shadow on the feather beneath
    dst[..., :3] = dst[..., :3] * (1 - a) + src[..., :3] * a
    dst[..., 3:4] = np.maximum(dst[..., 3:4], src[..., 3:4])


def wing(name, prim, prim_edge, sec, sec_edge, cov, cov_tip, small, bar=None):
    S = SS; cv = np.zeros((H * S, W * S, 4), np.float64)
    def draw(*a, **k):
        r = a[2] + a[3] + 24; x0, y0 = max(0, int(a[0][0] - r)), max(0, int(a[0][1] - r)); roi = cv[y0:int(a[0][1] + r), x0:int(a[0][0] + r)]
        l = np.zeros(roi.shape, np.float32); feather(l, np.asarray(a[0]) - (x0, y0), *a[1:], **k); over(roi, l)
    wrist = np.array([250, 62.]) * S; shoulder = np.array([4, 104.]) * S; elbow = np.array([90, 96.]) * S
    for i in range(9):                                       # secondaries, inside out
        t = i / 8; b = shoulder * (1 - t) + wrist * t + np.array([0, 26 * S])
        draw(b, 98 - 26 * t, (205 + 25 * t) * S, 21 * S, sec, sec_edge, sec_edge, bar=bar)
    for i in range(10):                                      # primaries fan out from the hand
        t = i / 9; b = wrist + np.array([10 + 62 * t, 14 - 12 * t]) * S
        draw(b, 70 - 62 * t, (236 + 62 * np.sin(t * 2.6)) * S, 16 * S, prim, prim_edge, np.array(prim) * .8, bar=bar)
    for row, (n, ln, y, w) in enumerate(((17, 108, 14, 17), (22, 72, 2, 14), (28, 46, -8, 11))):
        c = [cov, cov, small][row]
        for i in range(n):
            t = i / (n - 1); x = 8 + 330 * t; y0 = np.interp(x, [0, 90, 250, 340], [104, 90, 62, 66]) + y
            draw(np.array([x, y0]) * S, 96 - 62 * t, ln * (1 - .25 * t) * S, w * S, c, np.array(c) * 1.12, cov_tip if row == 0 else np.array(c) * 1.05)
    for i in range(26):
        t = i / 25; x = 2 + 350 * t; y0 = np.interp(x, [0, 90, 250, 350], [98, 82, 52, 60])
        draw(np.array([x, y0]) * S, 80 - 60 * t, 26 * S, 9 * S, small, np.array(small) * 1.1, np.array(small) * 1.1)
    im = np.clip(cv, 0, 255).astype(np.uint8); im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)
    a = im[..., 3]
    from scipy import ndimage as nd
    idx = nd.distance_transform_edt(a < 200, return_distances=False, return_indices=True)
    rgb = im[..., :3][idx[0], idx[1]]
    Image.fromarray(np.dstack([rgb, a])).save(f"{OUT}/wing_{name}.webp", quality=84, exact=True, method=6)


wing("bluetit", (62, 72, 88), (120, 160, 205), (70, 84, 100), (120, 165, 205), (58, 104, 160), (238, 242, 240), (72, 118, 172))
wing("robin", (92, 78, 60), (142, 124, 92), (100, 84, 64), (146, 126, 94), (116, 98, 70), (178, 152, 104), (122, 106, 78))
wing("cardinal", (92, 40, 38), (186, 34, 30), (112, 40, 36), (190, 34, 28), (160, 30, 26), (186, 40, 32), (172, 24, 22))
wing("goldfinch", (24, 22, 22), (232, 228, 210), (26, 24, 24), (236, 234, 220), (26, 24, 24), (244, 242, 232), (232, 204, 28))
wing("bluejay", (58, 78, 118), (92, 132, 196), (60, 104, 178), (90, 140, 210), (66, 112, 188), (240, 244, 248), (98, 124, 178), bar=(11, .2, (22, 26, 40)))
