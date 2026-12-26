// Import new media dropped into assets/incoming/.
//
//   node scripts/import-assets.mjs            # process everything new
//   node scripts/import-assets.mjs --dry      # just report what it would do
//
// For every file:
//   • skips it if an identical file (SHA-1) was imported before
//   • copies the original to assets/originals/<brand>/ (never moves/deletes)
//   • videos: reads size/duration, works out the aspect ratio, makes a web MP4,
//     a 6 s muted hover preview and a poster JPG in public/media/videos/<brand>/,
//     and writes a draft content/videos/<id>.json marked needsReview
//   • images: copied to public/media/images/<brand>/ (Next.js optimises them)
//   • PDFs and others: kept in assets/originals/ and listed in the report
// The brand is guessed from the folder or file name matched against project
// names; anything uncertain is flagged "needsReview" for a human.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const IN = path.join(ROOT, "assets/incoming");
const DRY = process.argv.includes("--dry");
const REG = path.join(ROOT, "docs/ASSET_REGISTRY.json");
const registry = fs.existsSync(REG) ? JSON.parse(fs.readFileSync(REG, "utf8")) : { assets: [] };
const known = new Set(registry.assets.map((a) => a.sha1));

const STUDIO = path.join(ROOT, "video-studio");
const ff = (args) => execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", ["remotion", ...args].map((x) => (/\s/.test(x) ? `"${x}"` : x)), { cwd: STUDIO, shell: process.platform === "win32", encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

const projects = fs.readdirSync(path.join(ROOT, "content/projects")).map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, "content/projects", f), "utf8")));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function guessProject(rel) {
  const n = norm(rel);
  return projects.find((p) => n.includes(norm(p.name)) || n.includes(norm(p.slug))) ?? null;
}
function guessCategory(rel) {
  const n = rel.toLowerCase();
  if (/3d/.test(n)) return "3D Animation";
  if (/talking|explainer|head/.test(n)) return "Explainers";
  if (/walkthrough|website|ui/.test(n)) return "Website walkthroughs";
  if (/ad|promo|campaign/.test(n)) return "Advertisements";
  if (/reel|tiktok|short/.test(n)) return "Short-form";
  return "Motion Graphics";
}
const guessTab = (rel) => ({ "3D Animation": "3d-animation", Explainers: "ads-explainers", Advertisements: "ads-explainers", "Website walkthroughs": "ads-explainers", "Short-form": "video-editing" })[guessCategory(rel)] ?? "motion-graphics"; // a tab on the Motion page
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.startsWith(".") ? [] : [path.join(d, e.name)]));

const VIDEO = /\.(mp4|mov|m4v|webm|mkv)$/i, IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;
const report = { imported: [], skipped: [], review: [] };

for (const file of walk(IN)) {
  const rel = path.relative(IN, file);
  const sha1 = crypto.createHash("sha1").update(fs.readFileSync(file)).digest("hex");
  if (known.has(sha1)) { report.skipped.push(`${rel} (duplicate)`); continue; }
  const proj = guessProject(rel);
  const brand = proj?.slug ?? "unsorted";
  const base = path.basename(file).replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const entry = { sha1, source: rel, brand, type: VIDEO.test(file) ? "video" : IMAGE.test(file) ? "image" : "document", importedAt: new Date().toISOString(), outputs: [] };
  if (DRY) { report.imported.push(`${rel} → ${entry.type} for ${brand}${proj ? "" : " (needs review)"}`); continue; }

  const origDir = path.join(ROOT, "assets/originals", brand);
  fs.mkdirSync(origDir, { recursive: true });
  const orig = path.join(origDir, path.basename(file));
  if (!fs.existsSync(orig)) fs.copyFileSync(file, orig);
  entry.original = path.relative(ROOT, orig).split(path.sep).join("/");

  if (entry.type === "video") {
    const probe = JSON.parse(ff(["ffprobe", "-v", "error", "-print_format", "json", "-show_streams", "-show_format", file]));
    const v = probe.streams.find((s) => s.codec_type === "video");
    let w = v.width, h = v.height;
    const rot = Math.abs(Number(v.tags?.rotate ?? v.side_data_list?.[0]?.rotation ?? 0));
    if (rot === 90 || rot === 270) [w, h] = [h, w];
    const r = w / h;
    const aspect = r > 1.5 ? "16:9" : r < 0.65 ? "9:16" : r < 0.9 ? "4:5" : "1:1";
    const duration = Math.round(Number(probe.format.duration) * 10) / 10;
    const outDir = path.join(ROOT, "public/media/videos", brand);
    fs.mkdirSync(outDir, { recursive: true });
    const id = `${brand}-${base}`.slice(0, 80);
    const web = path.join(outDir, `${id}.mp4`), prev = path.join(outDir, `${id}-preview.mp4`), poster = path.join(outDir, `${id}.jpg`);
    const long = aspect === "9:16" || aspect === "4:5" ? "scale=720:-2" : "scale=1280:-2";
    ff(["ffmpeg", "-y", "-i", file, "-vf", long, "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", web]);
    ff(["ffmpeg", "-y", "-ss", String(Math.min(2, duration / 4)), "-t", "6", "-i", file, "-vf", aspect === "16:9" ? "scale=640:-2" : "scale=360:-2", "-an", "-c:v", "libx264", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart", prev]);
    ff(["ffmpeg", "-y", "-ss", String(Math.min(1.5, duration / 3)), "-i", file, "-frames:v", "1", "-vf", aspect === "16:9" ? "scale=1280:-2" : "scale=720:-2", "-q:v", "3", poster]);
    const pub = (f) => "/" + path.relative(path.join(ROOT, "public"), f).split(path.sep).join("/");
    const vjson = {
      id,
      title: base.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      brand: proj?.name ?? "Unsorted",
      ...(proj ? { project: proj.slug } : {}),
      category: guessCategory(rel),
      tabs: [guessTab(rel)],
      aspect,
      src: pub(web),
      poster: pub(poster),
      preview: pub(prev),
      duration,
      kind: "original",
      needsReview: true,
    };
    const vf = path.join(ROOT, "content/videos", `${id}.json`);
    fs.mkdirSync(path.dirname(vf), { recursive: true });
    fs.writeFileSync(vf, JSON.stringify(vjson, null, 2) + "\n");
    entry.outputs.push(vjson.src, vjson.preview, vjson.poster, path.relative(ROOT, vf));
    entry.meta = { width: w, height: h, aspect, duration };
    report.review.push(`content/videos/${id}.json — check title, brand, category`);
  } else if (entry.type === "image") {
    const outDir = path.join(ROOT, "public/media/images", brand);
    fs.mkdirSync(outDir, { recursive: true });
    const dst = path.join(outDir, `${base}${path.extname(file).toLowerCase()}`);
    fs.copyFileSync(file, dst);
    entry.outputs.push("/" + path.relative(path.join(ROOT, "public"), dst).split(path.sep).join("/"));
  }
  if (!proj) report.review.push(`${rel}: couldn't match a project — filed under "unsorted"`);
  registry.assets.push(entry);
  known.add(sha1);
  report.imported.push(`${rel} → ${entry.type} (${brand})`);
}

if (!DRY) fs.writeFileSync(REG, JSON.stringify(registry, null, 2) + "\n");
console.log(`Imported ${report.imported.length}, skipped ${report.skipped.length}.`);
for (const k of ["imported", "skipped", "review"]) if (report[k].length) console.log(`\n${k.toUpperCase()}\n  ` + report[k].join("\n  "));
