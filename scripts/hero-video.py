"""Hero walk-in: two Google Flow clips on a blue screen -> one web video with transparency.
Top half = colour, bottom half = matte (HeroWalk.tsx joins them in WebGL).
Clips: assets/originals/hero-walk/{walk,look}.mp4. In a scratch folder:
1. ffmpeg -i walk.mp4 -sws_flags bicubic+full_chroma_int+full_chroma_inp+accurate_rnd w/%03d.png (same for look -> l/)
2. join frames: copy w/094-096 + l/001-004 as in/1..7.png, then ffmpeg -framerate 3 -i in/%d.png
   -vf minterpolate=fps=27:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none j/%03d.png (20-27 are used)
3. python scripts/hero-video.py w l j out
4. ffmpeg -framerate 30 -i out/%03d.png -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart public/media/hero/zain-walk.mp4
"""
import sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter

W, L, J, OUT = sys.argv[1:5]
load = lambda p: np.asarray(Image.open(p).convert("RGB")).astype(np.float32)
# walk: skip the empty start, thin out the still ending; the join frames carry his head into the look clip
walk = [f"{W}/{i:03d}.png" for i in list(range(6, 78)) + list(range(78, 97, 2))]
look = [f"{L}/{i:03d}.png" for i in range(1, 121)]
jobs = walk + [f"{J}/{i:03d}.png" for i in range(20, 28)] + look

def cut(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    bg = np.median(np.concatenate([a[:40, 1000:].reshape(-1, 3), a[:40, 300:500].reshape(-1, 3)]), 0)
    key = np.clip((b - np.maximum(r, g)) / (bg[2] - max(bg[0], bg[1])), 0, 1)
    # smooth the video's blocky colour edges, then pull the matte in half a pixel (no dark outline)
    key = np.asarray(Image.fromarray((key * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))).astype(np.float32) / 255
    al = np.clip((1 - key - 0.42) / 0.50, 0, 1)
    fg = np.clip((a - (1 - al[..., None]) * bg) / np.maximum(al[..., None], 0.15), 0, 255)
    r, g, b = fg[..., 0], fg[..., 1], fg[..., 2]
    # he is black and white; only the lime light (green above blue AND red above blue) keeps colour
    b = np.minimum(b, np.maximum(r, g))
    y = 0.3 * r + 0.59 * g + 0.11 * b
    # measured on the untouched frame, so blue edges on his left never turn green
    lime = np.clip((np.minimum(a[..., 1], a[..., 0] + 25) - a[..., 2] - 14) / 24, 0, 1)
    lime = Image.fromarray((lime * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1))
    lime = np.asarray(lime).astype(np.float32)[..., None] / 255
    fg = np.stack([r, g, b], -1) * lime + y[..., None] * (1 - lime)
    return fg * al[..., None], al * 255  # premultiplied

def run(j):
    i, p = j
    f, m = cut(load(p))
    out = np.concatenate([f, np.repeat(m[..., None], 3, -1)], 0)
    Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(f"{OUT}/{i:03d}.png", compress_level=1)

if __name__ == "__main__":
    with Pool(8) as p: p.map(run, list(enumerate(jobs, 1)))
    print(len(jobs), "frames")
