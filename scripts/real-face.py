"""Put Zain's REAL face back on a ChatGPT outfit edit.

  python scripts/real-face.py <original photo> <edited photo> <out.png> [debug.png]

ChatGPT redraws the whole picture, so the face always drifts a little. This
finds the same face points in both photos, lines the original up with the
edit (move, turn, scale only: never warped), matches brightness, and blends
the original face pixels back in with a soft edge.
Needs: pip install opencv-python numpy
"""
import sys

import cv2
import numpy as np

orig = cv2.imread(sys.argv[1])
edit = cv2.imread(sys.argv[2])
H, W = edit.shape[:2]
oh, ow = orig.shape[:2]

# face box in the cardigan photo (fractions of the picture)
FX0, FY0, FX1, FY1 = 0.345, 0.115, 0.52, 0.295
fx0, fy0, fx1, fy1 = int(FX0 * ow), int(FY0 * oh), int(FX1 * ow), int(FY1 * oh)

up = 4
g0 = cv2.cvtColor(orig[fy0:fy1, fx0:fx1], cv2.COLOR_BGR2GRAY)
g0 = cv2.resize(g0, None, fx=up, fy=up, interpolation=cv2.INTER_CUBIC)
ge = cv2.cvtColor(edit, cv2.COLOR_BGR2GRAY)
top = ge[: int(H * 0.45)]

sift = cv2.SIFT_create(contrastThreshold=0.015)
k0, d0 = sift.detectAndCompute(cv2.createCLAHE(2.0, (8, 8)).apply(g0), None)
ue = 2
k1, d1 = sift.detectAndCompute(cv2.createCLAHE(2.0, (8, 8)).apply(cv2.resize(top, None, fx=ue, fy=ue, interpolation=cv2.INTER_CUBIC)), None)
m = [a for a, b in cv2.BFMatcher().knnMatch(d0, d1, k=2) if a.distance < 0.82 * b.distance]
p0 = np.float32([[k0[x.queryIdx].pt[0] / up + fx0, k0[x.queryIdx].pt[1] / up + fy0] for x in m])
p1 = np.float32([[k1[x.trainIdx].pt[0] / ue, k1[x.trainIdx].pt[1] / ue] for x in m])
M, inl = cv2.estimateAffinePartial2D(p0, p1, ransacReprojThreshold=5, maxIters=8000, confidence=0.999)
n = int(inl.sum())
s = float(np.hypot(M[0, 0], M[1, 0]))
rot = float(np.degrees(np.arctan2(M[1, 0], M[0, 0])))
print(f"matches {len(m)} good {n} scale {s:.3f} turn {rot:.2f}")
assert n >= 8, "not enough matching face points"

warped = cv2.warpAffine(orig, M, (W, H), flags=cv2.INTER_LANCZOS4)

# soft face mask: forehead to under the beard, inside the ears and hairline
P = lambda x, y: (M @ np.array([x * ow, y * oh, 1.0])).astype(int)
poly = np.array([P(*q) for q in [(0.372, 0.197), (0.395, 0.187), (0.43, 0.183), (0.465, 0.185), (0.488, 0.195), (0.494, 0.225), (0.489, 0.25), (0.47, 0.273), (0.437, 0.283), (0.40, 0.275), (0.377, 0.252), (0.368, 0.225)]])
mask = np.zeros((H, W), np.uint8)
cv2.fillPoly(mask, [poly], 255)
soft = max(3, int(9 * np.hypot(M[0, 0], M[1, 0]))) | 1
mask = cv2.GaussianBlur(cv2.erode(mask, np.ones((soft // 2, soft // 2), np.uint8)), (soft * 2 + 1, soft * 2 + 1), 0)
a = mask.astype(np.float32)[..., None] / 255

# match overall brightness/contrast (one number each: shading stays real)
L = lambda im: cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
lw, le = L(warped), L(edit)
sel = mask > 200
for ch in range(3):
    mw, sw, me, se = lw[..., ch][sel].mean(), lw[..., ch][sel].std(), le[..., ch][sel].mean(), le[..., ch][sel].std()
    gain = np.clip(se / max(sw, 1e-3), 0.85, 1.15) if ch == 0 else 1.0
    lw[..., ch] = (lw[..., ch] - mw) * gain + me
wm = cv2.cvtColor(np.clip(lw, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
out = wm * a + edit.astype(np.float32) * (1 - a)
cv2.imwrite(sys.argv[3], np.clip(out, 0, 255).astype(np.uint8))

if len(sys.argv) > 4:
    c = M @ np.array([0.435 * ow, 0.215 * oh, 1.0])
    r = int(0.13 * oh * np.hypot(M[0, 0], M[1, 0]))
    y0, x0 = max(0, int(c[1]) - r), max(0, int(c[0]) - r)
    crop = lambda im: cv2.resize(im[y0:y0 + 2 * r, x0:x0 + 2 * r], (620, 620), interpolation=cv2.INTER_CUBIC)
    cv2.imwrite(sys.argv[4], np.hstack([crop(warped), crop(edit), crop(out.astype(np.uint8))]))
