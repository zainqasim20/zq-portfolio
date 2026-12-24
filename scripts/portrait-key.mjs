// Zain's hero photo: key out the flat magenta background ChatGPT put behind
// him, remove the pink fringe, trim, and write the web cut-out + a round avatar.
//   node scripts/portrait-key.mjs
import sharp from "sharp";
const SRC = process.argv[2] ?? "assets/originals/photos/zain-bw-blazer-chinos-magenta.png";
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
const cut = await sharp(data, { raw: info }).png().toBuffer();
const trimmed = await sharp(cut).trim({ threshold: 1 }).png().toBuffer();
await sharp(trimmed).resize({ height: 1400, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 95 }).toFile("public/media/profile/zain-hero.webp");
const m = await sharp(trimmed).metadata();
const size = Math.round(m.width * 0.42);
await sharp(trimmed).extract({ left: Math.round(m.width / 2 - size / 2), top: 0, width: size, height: size }).resize(320, 320).flatten({ background: "#1a1a1a" }).webp({ quality: 88 }).toFile("public/media/profile/zain-avatar-v3.webp");
console.log("cut-out", m.width, m.height);
