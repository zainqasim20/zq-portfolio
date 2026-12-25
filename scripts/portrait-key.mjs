// Zain's hero photo. Input = one ChatGPT outfit edit of his cardigan photo with
// his real face put back (scripts/real-face.py), in colour on magenta. Key out the flat magenta background ChatGPT put behind
// him, remove the pink fringe, trim, and write the web cut-out + a round avatar.
//   node scripts/portrait-key.mjs
import sharp from "sharp";
const SRC = process.argv[2] ?? "assets/originals/photos/zain-real-face.png";
const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const m = Math.min(r, b) - g;
  if (m > 90) data[i + 3] = 0;
  else if (m > 20) {
    data[i + 3] = Math.min(data[i + 3], Math.round(255 * (1 - (m - 20) / 70)));
    const v = Math.min(r, b, g + 20);
    data[i] = Math.min(r, v); data[i + 2] = Math.min(b, v);
  } else if (r > g + 10 && b > g + 10) {
    const v = Math.round((g + Math.min(r, b)) / 2);
    data[i] = Math.min(r, v); data[i + 2] = Math.min(b, v);
  }
}
// The lime light comes from ONE side (right, behind him). Keep the colour there
// and make everything left of his head-centre truly neutral grey.
let bx0 = info.width, bx1 = 0;
for (let i = 0; i < info.width * info.height; i++) if (data[i * 4 + 3] > 128) { const x = i % info.width; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; }
const mid = (bx0 + bx1) / 2, ramp = (bx1 - bx0) * 0.12;
for (let i = 0; i < info.width * info.height; i++) {
  const o = i * 4;
  const side = Math.max(0, Math.min(1, (i % info.width - mid) / ramp)); // 0 left, 1 right
  // only the lime light keeps colour (green above red); skin and fabric go grey
  const lime = Math.max(0, Math.min(1, ((data[o + 1] - data[o]) / Math.max(data[o + 1], 14) - 0.04) / 0.12));
  const k = side * lime, l = 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2];
  for (let c = 0; c < 3; c++) data[o + c] = Math.round(l + (data[o + c] - l) * k);
  data[o] = Math.min(data[o], data[o + 1]); // the photo is grey + lime: any pink left is backdrop spill
  data[o + 2] = Math.min(data[o + 2], data[o + 1]);
}
const cut = await sharp(data, { raw: info }).png().toBuffer();
const trimmed0 = await sharp(cut).trim({ threshold: 1 }).png().toBuffer();
// centre on the HEAD (top 12% of the figure), not on the blazer's outline
const t = await sharp(trimmed0).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const TW = t.info.width, TH = t.info.height;
let sx = 0, n = 0;
for (let y = 0; y < Math.round(TH * 0.12); y++)
  for (let x = 0; x < TW; x++) if (t.data[(y * TW + x) * 4 + 3] > 128) { sx += x; n++; }
const headX = n ? sx / n : TW / 2;
const half = Math.ceil(Math.max(headX, TW - headX)) + 4;
const padL = Math.round(half - headX), padR = Math.round(2 * half - TW - padL);
const trimmed = await sharp(trimmed0).extend({ left: padL, right: Math.max(0, padR), top: 0, bottom: 0, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
await sharp(trimmed).resize({ height: 1400, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 95 }).toFile("public/media/profile/zain-hero-v6.webp");
const m = await sharp(trimmed).metadata();
const size = Math.round(TH * 0.2);
await sharp(trimmed).extract({ left: Math.round(m.width / 2 - size / 2), top: 0, width: size, height: size }).resize(320, 320).flatten({ background: "#1a1a1a" }).webp({ quality: 88 }).toFile("public/media/profile/zain-avatar-v6.webp");
console.log("cut-out", m.width, m.height, "head at", Math.round(headX), "of", TW);
