// Check /content for missing fields, broken media paths and duplicate ids.
//   node scripts/validate-content.mjs      (exit code 1 on errors)
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [], warnings = [];
const exists = (p) => p && fs.existsSync(path.join(ROOT, "public", p.replace(/^\//, "")));
const read = (f) => {
  try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { errors.push(`${path.relative(ROOT, f)}: invalid JSON (${e.message})`); return null; }
};
const CATS = ["Product Design", "UI/UX Design", "Websites", "Development", "Mobile Applications", "E-Commerce", "AI Automation", "Motion Graphics", "3D Animation", "Video Editing"];

const profile = read(path.join(ROOT, "content/profile.json"));
if (profile && !exists(profile.cv)) errors.push(`profile.cv not found: ${profile.cv}`);

const slugs = new Set();
for (const f of fs.readdirSync(path.join(ROOT, "content/projects"))) {
  const p = read(path.join(ROOT, "content/projects", f));
  if (!p) continue;
  const where = `projects/${f}`;
  for (const k of ["slug", "name", "type", "summary", "role", "accent", "categories", "contribution"]) if (!p[k] || (Array.isArray(p[k]) && !p[k].length)) errors.push(`${where}: missing ${k}`);
  if (p.slug && `${p.slug}.json` !== f) errors.push(`${where}: slug "${p.slug}" doesn't match filename`);
  if (slugs.has(p.slug)) errors.push(`${where}: duplicate slug`);
  slugs.add(p.slug);
  (p.categories || []).forEach((c) => CATS.includes(c) || errors.push(`${where}: unknown category "${c}"`));
  if (p.cover && !exists(p.cover)) errors.push(`${where}: cover missing ${p.cover}`);
  Object.values(p.screenshots || {}).flat().forEach((s) => exists(s) || errors.push(`${where}: screenshot missing ${s}`));
  (p.videos || []).forEach((v) => [v.src, v.poster, v.preview].forEach((s) => s && !exists(s) && warnings.push(`${where}: video file missing, hidden on the site ${s}`)));
  if (p.status === "draft-needs-review") warnings.push(`${where}: wording not yet confirmed by Zain`);
}

const services = read(path.join(ROOT, "content/services.json")) || [];
for (const s of services) {
  const where = `services.json (${s.slug})`;
  for (const k of ["slug", "id", "name", "title", "description", "h1", "intro", "offer", "steps", "work", "faqs"]) if (!s[k]?.length) errors.push(`${where}: missing ${k}`);
  if (s.description?.length > 160) warnings.push(`${where}: description is longer than 160 characters`);
  if (s.title?.length > 47) warnings.push(`${where}: title is longer than 60 characters with the name added`);
  (s.work || []).forEach((w) => slugs.has(w.slug) || errors.push(`${where}: unknown project ${w.slug}`));
}

const TABS = (read(path.join(ROOT, "content/motion-tabs.json")) || []).map((t) => t.id);
const ids = new Set();
const vdir = path.join(ROOT, "content/videos");
if (fs.existsSync(vdir)) for (const f of fs.readdirSync(vdir)) {
  const v = read(path.join(vdir, f));
  if (!v) continue;
  if (ids.has(v.id)) errors.push(`videos/${f}: duplicate id ${v.id}`);
  ids.add(v.id);
  for (const k of ["src", "poster"]) if (!exists(v[k])) warnings.push(`videos/${f}: ${k} missing, hidden on the site ${v[k]}`);
  if (!["original", "portfolio-showcase"].includes(v.kind)) errors.push(`videos/${f}: kind must be original or portfolio-showcase`);
  if (!v.tabs?.length || v.tabs.some((t) => !TABS.includes(t))) errors.push(`videos/${f}: tabs must be ids from content/motion-tabs.json`);
  if (v.project && !slugs.has(v.project)) errors.push(`videos/${f}: unknown project ${v.project}`);
  if (v.needsReview) warnings.push(`videos/${f}: needs review`);
}

console.log(`${slugs.size} projects, ${ids.size} videos.`);
warnings.forEach((w) => console.log("  warn  " + w));
errors.forEach((e) => console.log("  ERROR " + e));
console.log(errors.length ? `\n${errors.length} error(s).` : "\nContent OK.");
process.exit(errors.length ? 1 : 0);
