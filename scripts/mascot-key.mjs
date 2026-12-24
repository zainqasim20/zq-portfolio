// Mascot poses → web images.
//   node scripts/mascot-key.mjs
// Reads assets/originals/mascot/<pose>.png (ChatGPT renders; either already
// transparent or on a flat magenta #FF00FF background), keys out the magenta,
// removes the pink fringe, then crops ALL poses with one shared box so the
// feet stay in the same place when poses swap. Writes public/media/mascot/<pose>.webp.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets/originals/mascot";
const OUT = "public/media/mascot";
const WIDTH = 720;
fs.mkdirSync(OUT, { recursive: true });

const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".png"));
const keyed = [];
for (const f of files) {
  const { data, info } = await sharp(path.join(SRC, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // "magenta-ness": red and blue high, green low
    const m = Math.min(r, b) - g;
    if (m > 90) data[i + 3] = 0;
    else if (m > 25) {
      // edge pixel: partial alpha + remove the pink spill
      data[i + 3] = Math.min(data[i + 3], Math.round(255 * (1 - (m - 25) / 65)));
      const v = Math.min(r, b, g + 25);
      data[i] = Math.min(r, v + 10);
      data[i + 2] = Math.min(b, v + 10);
    } else if (r > g + 12 && b > g + 12) {
      // faint spill on opaque pixels
      const v = Math.round((r + b) / 2 - (r + b) / 2 * 0.06);
      data[i] = Math.min(r, v);
      data[i + 2] = Math.min(b, v);
    }
  }
  // bounding box of visible pixels
  let x0 = info.width, y0 = info.height, x1 = 0, y1 = 0;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 24) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  // centre of the legs/feet (bottom 28%), used to line the poses up
  let lx0 = info.width, lx1 = 0;
  for (let y = Math.round(y1 - (y1 - y0) * 0.28); y <= y1; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 24) {
        if (x < lx0) lx0 = x;
        if (x > lx1) lx1 = x;
      }
  keyed.push({ f, data, info, box: { x0, y0, x1, y1 }, legs: (lx0 + lx1) / 2 });
  console.log(f, info.width + "x" + info.height, "box", x0, y0, x1, y1);
}

// shift every pose so the feet line up (same centre, same floor line), then
// crop all of them with one shared box
const W = keyed[0].info.width, H = keyed[0].info.height;
const cx = keyed.reduce((a, k) => a + k.legs, 0) / keyed.length;
const floor = Math.max(...keyed.map((k) => k.box.y1));
const PADX = 200;
const CW = W + PADX * 2;
const placed = [];
for (const k of keyed) {
  const dx = Math.round(cx - k.legs) + PADX, dy = floor - k.box.y1;
  const raw = await sharp(k.data, { raw: k.info }).png().toBuffer();
  const buf = await sharp({ create: { width: CW, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: raw, left: dx, top: dy }]).png().toBuffer();
  placed.push({ k, buf, box: { x0: k.box.x0 + dx, y0: k.box.y0 + dy, x1: k.box.x1 + dx, y1: k.box.y1 + dy } });
}
const u = placed.reduce((a, p) => ({ x0: Math.min(a.x0, p.box.x0), y0: Math.min(a.y0, p.box.y0), x1: Math.max(a.x1, p.box.x1), y1: Math.max(a.y1, p.box.y1) }), { x0: CW, y0: H, x1: 0, y1: 0 });
// keep the figure centred: symmetric crop around the feet centre
const half = Math.max(cx + PADX - u.x0, u.x1 - (cx + PADX)) + 12;
const left = Math.max(0, Math.round(cx + PADX - half)), top = Math.max(0, u.y0 - 12);
const width = Math.min(CW - left, Math.round(half * 2)), height = Math.min(H, u.y1 + 4) - top;
for (const { k, buf } of placed) {
  const pose = k.f.replace(/\.png$/, "");
  await sharp(buf).extract({ left, top, width, height }).resize({ width: WIDTH }).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(OUT, `${pose}.webp`));
  console.log("→", `${OUT}/${pose}.webp`);
}
console.log("crop", { left, top, width, height });

// "reach" pose: the pointing pose with the hand cut off at the wrist. The site
// draws a stretchy sleeve + hand from the wrist (Mascot.tsx ARM) to the link.
if (fs.existsSync(path.join(OUT, "point.webp"))) {
  const { data, info } = await sharp(path.join(OUT, "point.webp")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cutY = Math.round(info.height * 0.126), cutX = Math.round(info.width * 0.3);
  for (let y = 0; y < cutY; y++) for (let x = 0; x < cutX; x++) data[(y * info.width + x) * 4 + 3] = 0;
  await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(OUT, "reach.webp"));
  console.log("→", `${OUT}/reach.webp`);
}
