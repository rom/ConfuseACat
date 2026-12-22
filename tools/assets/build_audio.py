#!/usr/bin/env python3
"""Pick the cleanest few seconds of each field recording and export short mono MP3s.
usage: build_audio.py RECORDINGS_DIR OUT_DIR"""
import json, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfiltfilt
IN, OUT = sys.argv[1:3]
SR = 44100
SEL = dict(bluetit="cyanistes", robin="erithacus", cardinal="cardinalis", bluejay="cyanocitta", sparrow="passer", blackbird="turdus", cricket="gryllus", frog="hyla")
LEN = dict(cricket=6, frog=5, robin=4, blackbird=4)
meta = {m["k"]: m for m in json.load(open(f"{IN}/meta.json"))}
src = {}


def band(x, lo, hi):
    return sosfiltfilt(butter(4, [lo, hi], "band", fs=SR, output="sos"), x)


import glob
for name, pre in SEL.items():
    cand = []
    for f in sorted(glob.glob(f"{IN}/{pre}[0-9].*")):
        raw = subprocess.run(["ffmpeg", "-v", "error", "-t", "60", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
        x = np.frombuffer(raw, np.float32).copy(); n = int(LEN.get(name, 2.6) * SR)
        if len(x) < n + SR // 2: continue
        hop = SR // 5; hi = band(x, 1800, 9000); lo = band(x, 80, 900)
        P = lambda y: np.array([np.mean(y[i:i + hop] ** 2) for i in range(0, len(y) - hop, hop)]) + 1e-12
        ph, pl = P(hi), P(lo); w = n // hop; noise = np.percentile(ph, 10)
        for i in range(len(ph) - w):
            s = ph[i:i + w]
            cand.append((np.log10(s.mean() / noise) + .7 * np.log10(s.mean() / pl[i:i + w].mean()) + .4 * np.log10(np.sort(s)[w // 3] / noise), f, i * hop, hi, n))
    used, k = set(), 0
    for sc, f, i, hi, n in sorted(cand, key=lambda c: -c[0]):
        if f in used: continue
        used.add(f); y = hi[i:i + n].copy(); y /= np.percentile(np.abs(y), 99.8) * 1.15; y = np.tanh(y) * .85
        fade = int(.12 * SR); y[:fade] *= np.linspace(0, 1, fade); y[-fade * 2:] *= np.linspace(1, 0, fade * 2)
        k += 1; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "96k", f"{OUT}/{name}{k}.mp3"], input=y.astype(np.float32).tobytes(), check=True)
        m = meta[f.split("/")[-1].split(".")[0]]; src[f"{name}{k}"] = dict(title=m["taxon"], author=m["author"], license=m["lic"], page=m["page"]); print(name, k, f.split("/")[-1], round(sc, 2), round(i / SR, 1))
        if k == 2: break
json.dump(src, open(f"{OUT}/sources.json", "w"), indent=1)
