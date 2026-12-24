// Mascot 3D, step 0: cut the A-pose picture out of its light-grey background.
//   node scripts/mascot3d-mask.mjs
// Flood-fills from the image border through pixels that look like the
// background (low saturation, mid-light grey) and writes a transparent PNG +
// a preview. Input: assets/originals/mascot3d/apose.png
import sharp from "sharp";

const SRC = "assets/originals/mascot3d/apose.png";
const OUT = "assets/originals/mascot3d/apose-cut.png";
const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const bg = new Uint8Array(W * H);
const isBgLike = (i) => {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  return mx - mn < 14 && mn > 150 && mx < 244; // pale neutral grey (shoes are brighter white)
};
const q = [];
for (let x = 0; x < W; x++) q.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) q.push(y * W, y * W + W - 1);
while (q.length) {
  const i = q.pop();
  if (bg[i] || !isBgLike(i)) continue;
  bg[i] = 1;
  const x = i % W, y = (i / W) | 0;
  if (x > 0) q.push(i - 1);
  if (x < W - 1) q.push(i + 1);
  if (y > 0) q.push(i - W);
  if (y < H - 1) q.push(i + W);
}
// grow the background by 1px to eat the grey halo
const grown = bg.slice();
for (let y = 1; y < H - 1; y++)
  for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    if (!bg[i] && (bg[i - 1] || bg[i + 1] || bg[i - W] || bg[i + W])) {
      const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
      if (Math.max(r, g, b) - Math.min(r, g, b) < 20 && Math.min(r, g, b) > 120) grown[i] = 1;
    }
  }
// sneakers are white/grey like the backdrop: fill each shoe row solid
// between its outermost object pixels (left and right shoe separately)
const shoeTop = Math.round(H * 0.875);
for (const [a, b] of [[0, W >> 1], [W >> 1, W]]) {
  const lo = [], hi = [];
  for (let y = shoeTop; y < H; y++) {
    let l = -1, h = -1;
    for (let x = a; x < b; x++) if (!grown[y * W + x]) { if (l < 0) l = x; h = x; }
    if (l >= 0 && h - l > W * 0.2) l = h = -1; // not a shoe row
    lo.push(l); hi.push(h);
  }
  const last = lo.reduce((m, v, k) => (v >= 0 ? k : m), -1);
  for (let k = 0; k <= last; k++) {
    let l = Infinity, h = -Infinity;
    for (let j = Math.max(0, k - 14); j <= Math.min(last, k + 3); j++) if (lo[j] >= 0) { l = Math.min(l, lo[j]); h = Math.max(h, hi[j]); }
    if (l === Infinity) continue;
    const y = shoeTop + k;
    for (let x = l; x <= h; x++) grown[y * W + x] = 0;
  }
}
for (let i = 0; i < W * H; i++) if (grown[i]) data[i * 4 + 3] = 0;
await sharp(data, { raw: info }).png().toFile(OUT);
await sharp(data, { raw: info }).flatten({ background: "#ff00ff" }).resize({ width: 512 }).png().toFile("qa/apose-cut.png");
console.log("wrote", OUT, W, H);
