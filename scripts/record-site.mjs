// Record each project's LIVE website as a short video (desktop + phone), so the
// portfolio cards play the real site with all its animations.
//
//   node scripts/record-site.mjs                 # every project with a url
//   node scripts/record-site.mjs the-florist     # one or more slugs
//
// Note: Remotion's bundled ffmpeg splits arguments on commas, so no
// comma-joined filters (use -vf scale=... -r 30 separately).
// Output: public/media/projects/<slug>/live-desktop.mp4 and live-mobile.mp4
// (H.264, muted, ~12 s, small). Read-only: it scrolls, never clicks or submits.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { chromium, devices } from "playwright";
import { HIDE_OVERLAYS, hideFloaters } from "./lib/page-clean.mjs";

const ROOT = process.cwd();
const TMP = path.join(ROOT, "qa", "rec");
const wanted = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const dir = path.join(ROOT, "content/projects");
const projects = fs
  .readdirSync(dir)
  .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
  .filter((p) => p.url && /^https?:/.test(p.url) && !/tiktok\.com|instagram\.com/.test(p.url))
  .filter((p) => !wanted.length || wanted.includes(p.slug));

fs.mkdirSync(TMP, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu"] });

/** Ease the page down like a person reading: smooth scroll over `ms`, with pauses. */
async function tour(page, ms) {
  await page.evaluate(async (total) => {
    const max = Math.min(document.documentElement.scrollHeight - innerHeight, innerHeight * 4.5);
    const stops = [0.22, 0.48, 0.74, 1];
    const per = total / stops.length;
    let from = 0;
    for (const s of stops) {
      const to = max * s;
      const t0 = performance.now();
      await new Promise((done) => {
        const step = (t) => {
          const k = Math.min(1, (t - t0) / (per * 0.7));
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          window.scrollTo(0, from + (to - from) * e);
          if (k < 1) requestAnimationFrame(step);
          else setTimeout(done, per * 0.3);
        };
        requestAnimationFrame(step);
      });
      from = to;
    }
  }, ms);
}

async function record(p, kind) {
  const out = path.join(ROOT, "public/media/projects", p.slug, `live-${kind}.mp4`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const size = kind === "desktop" ? { width: 1440, height: 900 } : { width: 390, height: 844 };
  const ctx = await browser.newContext({
    ...(kind === "mobile" ? devices["iPhone 14"] : {}),
    viewport: size,
    deviceScaleFactor: kind === "mobile" ? 2 : 1,
    recordVideo: { dir: TMP, size },
    locale: "en-US",
  });
  const page = await ctx.newPage();
  const t0 = Date.now();
  await page.goto(p.url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.addStyleTag({ content: HIDE_OVERLAYS }).catch(() => {});
  await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(1500);
  await hideFloaters(page);
  // Load every image up front (no grey lazy-load boxes during the tour) and keep
  // hiding chat bubbles / pop-ups that appear late.
  await page.evaluate(() => {
    document.querySelectorAll("img").forEach((i) => {
      i.loading = "eager";
      const ds = i.getAttribute("data-src") || i.getAttribute("data-lazy-src");
      if (ds && !i.src.includes(ds)) i.src = ds;
    });
    setInterval(() => {
      for (const el of document.querySelectorAll("body *")) {
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed") continue;
        const r = el.getBoundingClientRect();
        if (r.top > innerHeight * 0.5 && r.width < 340 && r.height < 200) el.style.setProperty("display", "none", "important");
      }
    }, 300);
  }).catch(() => {});
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  const lead = (Date.now() - t0) / 1000; // loading time to cut from the start
  await page.waitForTimeout(1800); // let the hero intro animation play
  await tour(page, 10000);
  await page.waitForTimeout(600);
  const video = page.video();
  await ctx.close();
  const raw = await video.path();
  const w = kind === "desktop" ? 1280 : 390;
  // Run the bundled ffmpeg from video-studio/ with RELATIVE paths (Windows .cmd shims break on spaces).
  const vs = path.join(ROOT, "video-studio");
  const rel = (x) => path.relative(vs, x).split(path.sep).join("/");
  const args = ["ffmpeg", "-y", "-loglevel", "error", "-ss", lead.toFixed(2), "-i", rel(raw), "-t", "12.5", "-vf", `scale=${w}:-2`, "-r", "30", "-an", "-c:v", "libx264", "-crf", kind === "desktop" ? "29" : "28", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", rel(out)];
  // Call the Remotion CLI through node directly: no shell, so arguments arrive intact.
  execFileSync(process.execPath, [path.join(vs, "node_modules/@remotion/cli/remotion-cli.js"), ...args], { stdio: "inherit", cwd: vs });
  fs.rmSync(raw, { force: true });
  return `/media/projects/${p.slug}/live-${kind}.mp4`;
}

for (const p of projects) {
  try {
    const desktop = await record(p, "desktop");
    const mobile = await record(p, "mobile");
    const pf = path.join(dir, `${p.slug}.json`);
    const json = JSON.parse(fs.readFileSync(pf, "utf8"));
    json.live = { desktop, mobile, recordedAt: new Date().toISOString().slice(0, 10) };
    fs.writeFileSync(pf, JSON.stringify(json, null, 2) + "\n");
    const kb = (f) => Math.round(fs.statSync(path.join(ROOT, "public", f)).size / 1024);
    console.log(`✓ ${p.slug}  desktop ${kb(desktop)}KB  mobile ${kb(mobile)}KB`);
  } catch (e) {
    console.log(`✗ ${p.slug}  ${String(e.message || e).slice(0, 160)}`);
  }
}
await browser.close();
fs.rmSync(TMP, { recursive: true, force: true });
