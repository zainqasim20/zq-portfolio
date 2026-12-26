// Keep the portfolio in step with the projects' live websites.
//
//   node scripts/refresh-live.mjs               # check all, refresh the changed ones
//   node scripts/refresh-live.mjs --baseline    # only store what the sites look like now
//   node scripts/refresh-live.mjs korric        # refresh these now, changed or not
//
// Sites shown live (`embed: true`) only get new still pictures: those show for
// a moment while the live page loads.
//
// Runs every day on GitHub (.github/workflows/refresh-live.yml). For each site
// it compares headings, texts, pictures and colours
// with last time (assets/screenshots/<slug>/fingerprint.json). If the site
// really changed, its screenshots and recordings are made again.
// Read-only: it looks at the sites, it never clicks or submits.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const baselineOnly = args.includes("--baseline");
const forced = args.filter((a) => !a.startsWith("--"));
const dir = path.join(ROOT, "content/projects");
const projects = fs
  .readdirSync(dir)
  .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
  .filter((p) => (p.live || p.embed) && (!forced.length || forced.includes(p.slug)));

const file = (slug) => path.join(ROOT, "assets/screenshots", slug, "fingerprint.json");
const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10);
const CHANGED_AT = 3; // this many different items means a real change, not noise

async function look(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "en-US" });
  try {
    const page = await ctx.newPage();
    const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    if (!res || res.status() >= 400) throw new Error(`status ${res?.status()}`);
    await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
    if (/just a moment|attention required|access denied|captcha|under maintenance|maintenance mode/i.test(await page.title())) throw new Error("blocked or under maintenance");
    return await page.evaluate(() => {
      // Numbers move by themselves (counters, prices, dates), so they are ignored.
      const clean = (s) => s.replace(/[\d٠-٩]+/g, "#").replace(/\s+/g, " ").trim().toLowerCase();
      const out = new Set();
      for (const el of document.querySelectorAll("h1,h2,h3,h4,p,li,nav a,button")) {
        const t = clean(el.textContent || "");
        if (t.length > 2 && t.length < 240) out.add("t:" + t);
      }
      for (const i of document.images) {
        const n = (i.currentSrc || i.src).split("?")[0].split("/").pop();
        if (n && !i.src.startsWith("data:")) out.add("i:" + n.replace(/-\d+x\d+(?=\.)/, ""));
      }
      for (const s of ["body", "header", "footer", "h1", "h2"]) {
        const el = document.querySelector(s);
        if (el) {
          const c = getComputedStyle(el);
          out.add(`c:${s}:${c.backgroundColor}:${c.color}`);
          out.add(`f:${s}:${c.fontFamily}`);
        }
      }
      return [...out];
    });
  } finally {
    await ctx.close();
  }
}

const browser = await chromium.launch();
const changed = [];
const queue = [...projects];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let p; (p = queue.shift()); ) {
      try {
        // Two visits: whatever differs between them is random (sliders, rotating products) and ignored.
        const a = new Set((await look(browser, p.url)).map(hash));
        const b = new Set((await look(browser, p.url)).map(hash));
        const stable = [...a].filter((x) => b.has(x)).sort();
        if (stable.length < 12) throw new Error(`only ${stable.length} items, page looks broken`);
        const old = fs.existsSync(file(p.slug)) ? JSON.parse(fs.readFileSync(file(p.slug), "utf8")) : null;
        const seen = new Set([...a, ...b]);
        const diff = old ? old.filter((x) => !seen.has(x)).length + stable.filter((x) => !old.includes(x)).length : Infinity;
        console.log(`${p.slug}: ${stable.length} items, ${old ? `${diff} different` : "first look"}`);
        if (baselineOnly) fs.writeFileSync(file(p.slug), JSON.stringify(stable) + "\n");
        else if (forced.length || diff >= CHANGED_AT) changed.push({ slug: p.slug, embed: p.embed, stable });
      } catch (e) {
        console.log(`${p.slug}: skipped, kept as it is (${String(e.message || e).split("\n")[0]})`);
      }
    }
  }),
);
await browser.close();

const shotAt = (slug) => JSON.parse(fs.readFileSync(path.join(ROOT, "assets/screenshots", slug, "meta.json"), "utf8")).capturedAt;
for (const { slug, embed, stable } of changed) {
  const lastShot = shotAt(slug);
  const before = fs.readFileSync(path.join(dir, `${slug}.json`), "utf8");
  for (const s of embed ? ["capture-website.mjs"] : ["capture-website.mjs", "record-site.mjs"]) execFileSync(process.execPath, [path.join("scripts", s), slug], { stdio: "inherit" });
  const now = JSON.parse(fs.readFileSync(path.join(dir, `${slug}.json`), "utf8"));
  // Remember the new look only if the files were really made, else try again tomorrow.
  const done = shotAt(slug) !== lastShot && (embed || now.live?.recordedAt === new Date().toISOString().slice(0, 10));
  if (done) fs.writeFileSync(file(slug), JSON.stringify(stable) + "\n");
  else {
    fs.writeFileSync(path.join(dir, `${slug}.json`), before);
    execFileSync("git", ["checkout", "--", `public/media/projects/${slug}`]);
    console.log(`${slug}: could not be captured, kept the old files`);
  }
}
console.log(changed.length ? `Changed: ${changed.map((c) => c.slug).join(", ")}` : "Nothing changed.");
