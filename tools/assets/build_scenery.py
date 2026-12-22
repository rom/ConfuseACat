#!/usr/bin/env python3
"""Backdrops (perspective crops of CC0 panoramas with a lens-style blur) and
tiling PBR textures.  usage: build_scenery.py POLYHAVEN_DIR OUT_DIR"""
import os, sys
import cv2, numpy as np
P, OUT = sys.argv[1:3]
os.makedirs(f"{OUT}/backdrops", exist_ok=True); os.makedirs(f"{OUT}/textures", exist_ok=True)


def persp(name, yaw, pitch, hfov, w=2560, h=1440):
    src = cv2.imread(f"{P}/{name}.jpg"); H, W = src.shape[:2]
    f = w / 2 / np.tan(np.radians(hfov / 2))
    x, y = np.meshgrid(np.arange(w) - w / 2 + .5, np.arange(h) - h / 2 + .5)
    v = np.stack([x, -y, np.full_like(x, f)], -1); v /= np.linalg.norm(v, axis=-1, keepdims=True)
    p, t = np.radians(pitch), np.radians(yaw)
    Y = v[..., 1] * np.cos(p) + v[..., 2] * np.sin(p); Z = -v[..., 1] * np.sin(p) + v[..., 2] * np.cos(p)
    X = v[..., 0] * np.cos(t) + Z * np.sin(t); Z = -v[..., 0] * np.sin(t) + Z * np.cos(t)
    u = ((np.arctan2(X, Z) / (2 * np.pi) + .5) % 1 * W).astype(np.float32); vv = ((.5 - np.arcsin(Y) / np.pi) * H).astype(np.float32)
    return cv2.remap(src, u, vv, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)


def bokeh(im, r):
    """Disc blur in (approximately) linear light, so highlights bloom into discs."""
    lin = (im.astype(np.float32) / 255) ** 4.2
    y, x = np.mgrid[-r:r + 1, -r:r + 1]; k = ((x * x + y * y) <= r * r).astype(np.float32); k /= k.sum()
    lin = cv2.filter2D(lin, -1, k, borderType=cv2.BORDER_REFLECT)
    return np.clip(lin ** (1 / 4.2) * 255, 0, 255).astype(np.uint8)


def save(im, path, q=80):
    from PIL import Image
    Image.fromarray(im[..., ::-1]).save(path, quality=q, method=6)


for out, a in dict(
    garden=("lush_dirt_path", -95, 2, 70, 17), garden2=("garden_nook", -52, 3, 62, 13),
    meadow=("evening_meadow", 10, 1, 64, 11), pond=("chinese_garden", -20, 0, 60, 12),
    night=("lush_dirt_path", 60, 4, 80, 9)).items():
    n, yaw, pitch, fov, r = a
    im = bokeh(persp(n, yaw, pitch, fov), r)
    if out == "night":  # day-for-night grade
        f = im.astype(np.float32) / 255; g = f.mean(2, keepdims=True)
        f = (g * .55 + f * .45) ** 1.7 * np.array([.60, .37, .22]); im = np.clip(f * 255, 0, 255).astype(np.uint8)
    save(cv2.resize(im, (1920, 1080), interpolation=cv2.INTER_AREA), f"{OUT}/backdrops/{out}.webp")

for n in "herringbone_parquet wood_floor_worn multicolored_pebble_floor sand_02 dirty_carpet curly_teddy_natural weathered_planks forest_ground_06 raw_wooden_floor_01".split():
    for k, s, q in (("Diffuse", 2048, 80), ("nor_gl", 1024, 82), ("Rough", 512, 70)):
        f = f"{P}/{n}_{k}.jpg"
        if os.path.exists(f):
            save(cv2.resize(cv2.imread(f), (s, s), interpolation=cv2.INTER_AREA), f"{OUT}/textures/{n}_{k.lower()}.webp", q)
