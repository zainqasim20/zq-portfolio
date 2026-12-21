// Render portfolio showcase videos for website projects.
//
//   node scripts/render.mjs the-florist                 # 16:9 + 9:16
//   node scripts/render.mjs the-florist --formats 16x9  # one format
//   node scripts/render.mjs --all
//
// Steps per project:
//  1. Copy its screenshots into video-studio/public/projects/<slug>/
//  2. Write configurations/<slug>.json (kept if it already exists, so manual
//     edits to captions/colours survive re-renders)
//  3. Render the master MP4 into renders/
//  4. Make web, preview and poster files in ../public/media/videos/<slug>/
//  5. Register the video in ../content/videos and the project's JSON
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const STUDIO = path.resolve(".");
const SITE = path.resolve("..");
const args = process.argv.slice(2);
const formats = (args.includes("--formats") ? args[args.indexOf("--formats") + 1] : "16x9,9x16").split(",");
const projDir = path.join(SITE, "content/projects");
const allProjects = fs.readdirSync(projDir).map((f) => JSON.parse(fs.readFileSync(path.join(projDir, f), "utf8")));
const slugs = args.includes("--all")
  ? allProjects.filter((p) => p.screenshots?.full?.length).map((p) => p.slug)
  : args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--formats");

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
// Windows needs a shell for npx.cmd, so quote any argument with spaces.
const q = (x) => (process.platform === "win32" && /\s/.test(x) ? `"${x}"` : x);
const run = (cmd, a) => execFileSync(cmd, a.map(q), { stdio: "inherit", cwd: STUDIO, shell: process.platform === "win32" });

function jpegSize(file) {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  throw new Error("Not a JPEG: " + file);
}

const ASPECT = { "16x9": "16:9", "9x16": "9:16", "1x1": "1:1" };


const rel = (f) => "/" + path.relative(path.join(SITE, "public"), f).split(path.sep).join("/");
/** Web MP4 + hover preview + poster from a master; returns public paths. */
function derivatives(master, folder, id, fmt, posterAt = 5.5) {
  const outDir = path.join(SITE, "public/media/videos", folder);
  fs.mkdirSync(outDir, { recursive: true });
  const web = path.join(outDir, `${id}.mp4`);
  const preview = path.join(outDir, `${id}-preview.mp4`);
  const poster = path.join(outDir, `${id}.jpg`);
  const vf = fmt === "9x16" ? "scale=720:-2" : fmt === "1x1" ? "scale=900:-2" : "scale=1280:-2";
  run(npx, ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", master, "-vf", vf, "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", web]);
  run(npx, ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-ss", "3.2", "-t", "6", "-i", master, "-vf", fmt === "9x16" ? "scale=360:-2" : "scale=640:-2", "-an", "-c:v", "libx264", "-crf", "28", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", preview]);
  run(npx, ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-ss", String(posterAt), "-i", master, "-frames:v", "1", "-vf", fmt === "9x16" ? "scale=720:-2" : "scale=1280:-2", "-q:v", "3", poster]);
  // Keep the folder small: the full-size master isn't used by the site once
  // the web copy, preview and poster exist (Zain: delete what we don't use).
  if (fs.existsSync(web) && fs.existsSync(poster)) fs.rmSync(master, { force: true });
  return { src: rel(web), preview: rel(preview), poster: rel(poster) };
}
const writeVideo = (entry) => {
  fs.mkdirSync(path.join(SITE, "content/videos"), { recursive: true });
  fs.writeFileSync(path.join(SITE, "content/videos", `${entry.id}.json`), JSON.stringify(entry, null, 2) + "\n");
};

// ── Showreel / AI workflow (not tied to one project) ──
if (args.includes("--reel") || args.includes("--ai")) {
  for (const fmt of formats) {
    if (args.includes("--reel")) {
      const picks = allProjects
        .filter((p) => p.featured && fs.existsSync(path.join(SITE, "public/media/projects", p.slug, "desktop-home.jpg")))
        .sort((a, b) => a.order - b.order);
      const props = {
        audio: true,
        projects: picks.map((p) => {
          const dst = path.join(STUDIO, "public/projects", p.slug);
          fs.mkdirSync(dst, { recursive: true });
          for (const f of ["desktop-home.jpg", "mobile-home.jpg"]) fs.copyFileSync(path.join(SITE, "public/media/projects", p.slug, f), path.join(dst, f));
          return { name: p.name, type: p.type, accent: p.accent, host: new URL(p.url).hostname.replace(/^www\./, ""), desktop: `projects/${p.slug}/desktop-home.jpg`, mobile: `projects/${p.slug}/mobile-home.jpg` };
        }),
      };
      const cfg = path.join(STUDIO, "configurations", "showreel.json");
      fs.writeFileSync(cfg, JSON.stringify(props, null, 2) + "\n");
      const id = `showreel-${fmt}`;
      const master = path.join(STUDIO, "renders", `${id}.mp4`);
      console.log(`
▶ ${id}`);
      run(npx, ["remotion", "render", "src/index.ts", `Showreel-${fmt}`, master, `--props=${cfg}`, "--codec=h264", "--crf=17", "--audio-bitrate=192k", "--overwrite", "--concurrency=50%", "--log=error"]);
      const d = derivatives(master, "showreel", fmt === "16x9" ? "showreel" : id, fmt, 8);
      writeVideo({ id: fmt === "16x9" ? "showreel" : id, title: `Showreel${fmt === "9x16" ? " (vertical)" : ""}`, brand: "Zain Qasim", category: "Showreel", aspect: ASPECT[fmt], ...d, kind: "portfolio-showcase", description: "Personal showreel built from screenshots of shipped websites.", order: 0 });
      console.log(`✓ ${id}`);
    }
    if (args.includes("--ai")) {
      const id = `ai-workflow-${fmt}`;
      const master = path.join(STUDIO, "renders", `${id}.mp4`);
      console.log(`
▶ ${id}`);
      run(npx, ["remotion", "render", "src/index.ts", `AIWorkflow-${fmt}`, master, "--codec=h264", "--crf=17", "--audio-bitrate=192k", "--overwrite", "--concurrency=50%", "--log=error"]);
      const d = derivatives(master, "ai-workflow", id, fmt, 20);
      writeVideo({ id, title: `How I work with AI agents${fmt === "9x16" ? " (vertical)" : ""}`, brand: "AI Lab", project: "ai-agents-automation", category: "AI workflow", aspect: ASPECT[fmt], ...d, kind: "portfolio-showcase", description: "Illustrative animation of my AI-assisted workflow. Not a screen recording.", order: 5 });
      console.log(`✓ ${id}`);
    }
  }
  process.exit(0);
}

for (const slug of slugs) {
  const p = allProjects.find((x) => x.slug === slug);
  if (!p) { console.log(`✗ ${slug}: no such project`); continue; }
  const src = path.join(SITE, "public/media/projects", slug);
  if (!fs.existsSync(path.join(src, "desktop-full.jpg"))) { console.log(`✗ ${slug}: run capture-website first`); continue; }

  // 1. assets
  const dst = path.join(STUDIO, "public/projects", slug);
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) fs.copyFileSync(path.join(src, f), path.join(dst, f));
  const has = (f) => fs.existsSync(path.join(dst, f));
  const ratio = (f) => { const s = jpegSize(path.join(dst, f)); return s.h / s.w; };

  // 2. config
  const cfgFile = path.join(STUDIO, "configurations", `${slug}.json`);
  let cfg;
  if (fs.existsSync(cfgFile)) cfg = JSON.parse(fs.readFileSync(cfgFile, "utf8"));
  else {
    cfg = {
      name: p.name,
      type: p.type,
      region: p.region,
      host: new URL(p.url).hostname.replace(/^www\./, ""),
      accent: p.accent,
      role: p.role,
      services: p.services.slice(0, 2),
      desktopFull: `projects/${slug}/desktop-full.jpg`,
      desktopHome: `projects/${slug}/desktop-home.jpg`,
      desktopFullRatio: ratio("desktop-full.jpg"),
      desktopPages: ["desktop-page-1.jpg", "desktop-page-2.jpg"].filter(has).map((f) => `projects/${slug}/${f}`),
      mobileFull: has("mobile-full.jpg") ? `projects/${slug}/mobile-full.jpg` : null,
      mobileFullRatio: has("mobile-full.jpg") ? ratio("mobile-full.jpg") : 2.16,
      mobileHome: `projects/${slug}/mobile-home.jpg`,
      // Only claim "mobile-first" where the CV says so.
      mobileCaption: /mobile-first/i.test(p.summary + p.contribution.join(" ")) ? "Designed for the phone first" : "Responsive on every screen",
      audio: true,
    };
    fs.writeFileSync(cfgFile, JSON.stringify(cfg, null, 2) + "\n");
  }

  if (args.includes("--stills")) {
    // Quick visual check: one frame from each scene.
    for (const fmt of formats) {
      for (const fr of [40, 160, 330, 470, 600, 720]) {
        const out = path.join(STUDIO, "renders", "stills", `${slug}-${fmt}-${fr}.png`);
        run(npx, ["remotion", "still", "src/index.ts", `Showcase-${fmt}`, out, `--props=${cfgFile}`, `--frame=${fr}`, "--overwrite", "--log=error"]);
      }
    }
    continue;
  }

  for (const fmt of formats) {
    const id = `${slug}-showcase-${fmt}`;
    const master = path.join(STUDIO, "renders", `${id}.mp4`);
    console.log(`\n▶ ${id}`);
    // 3. master
    run(npx, ["remotion", "render", "src/index.ts", `Showcase-${fmt}`, master, `--props=${cfgFile}`, "--codec=h264", "--crf=17", "--audio-bitrate=192k", "--overwrite", "--concurrency=50%", "--log=error"]);

    // 4. derivatives
    const d = derivatives(master, slug, id, fmt);

    // 5. register
    const entry = {
      id,
      title: `${p.name} — website showcase${fmt === "9x16" ? " (vertical)" : ""}`,
      brand: p.name,
      project: slug,
      category: "Website walkthroughs",
      aspect: ASPECT[fmt],
      ...d,
      kind: "portfolio-showcase",
      description: "A portfolio showcase video made from the live website. Not an original client campaign.",
      order: 100 + (p.order ?? 50),
    };
    fs.mkdirSync(path.join(SITE, "content/videos"), { recursive: true });
    fs.writeFileSync(path.join(SITE, "content/videos", `${id}.json`), JSON.stringify(entry, null, 2) + "\n");
    const pf = path.join(projDir, `${slug}.json`);
    const pj = JSON.parse(fs.readFileSync(pf, "utf8"));
    pj.videos = (pj.videos || []).filter((v) => v.src !== entry.src);
    pj.videos.push({ src: entry.src, poster: entry.poster, preview: entry.preview, aspect: entry.aspect, title: entry.title, kind: entry.kind });
    fs.writeFileSync(pf, JSON.stringify(pj, null, 2) + "\n");
    console.log(`✓ ${id}  →  ${d.src}`);
  }
}
