// Capture desktop + mobile screenshots of project websites.
//
//   node scripts/capture-website.mjs                 # every project with a url
//   node scripts/capture-website.mjs the-florist     # one or more slugs
//   node scripts/capture-website.mjs --url https://x.com --slug new-project
//
// Writes originals to assets/screenshots/<slug>/ and web copies to
// public/media/projects/<slug>/, then records paths in the project JSON.
// Read-only: it scrolls and looks, it never clicks buttons, submits forms,
// accepts cookie banners or books anything. Overlays are hidden with CSS.
import fs from "node:fs";
import path from "node:path";
import { chromium, devices } from "playwright";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const flag = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);

let targets;
if (flag("--url")) {
  targets = [{ slug: flag("--slug") ?? new URL(flag("--url")).hostname.split(".")[0], url: flag("--url") }];
} else {
  const dir = path.join(ROOT, "content/projects");
  const all = fs.readdirSync(dir).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));
  const wanted = args.filter((a) => !a.startsWith("--"));
  targets = all
    .filter((p) => p.url && /^https?:/.test(p.url) && !/tiktok\.com|instagram\.com/.test(p.url))
    .filter((p) => !wanted.length || wanted.includes(p.slug));
}

const HIDE_OVERLAYS = `
  [id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[class*="gdpr" i],
  [id*="popup" i]:not(body):not(html),[class*="popup" i]:not(body):not(html),[class*="newsletter-modal" i],
  [role="dialog"],[class*="modal" i][class*="show" i],[class*="smartbanner" i],[class*="app-banner" i],
  [class*="whatsapp" i][class*="float" i],[class*="wa-chat" i],[id*="chat-widget" i],
  iframe[src*="tawk"],iframe[title*="chat" i],[class*="intercom" i],#hubspot-messages-iframe-container,
  .modal-backdrop,[aria-modal="true"]{display:none !important;visibility:hidden !important}
  html,body{overflow:auto !important}
  *{scroll-behavior:auto !important}`;

// Hide floating widgets (chat bubbles, back-to-top) and centred modals that
// the CSS list misses. Fixed headers/nav bars at the top are kept.
async function hideFloaters(page) {
  await page.evaluate(() => {
    const vw = innerWidth, vh = innerHeight;
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const isHeader = r.top <= 4 && r.height < vh * 0.25;
      if (isHeader) continue;
      const small = r.width < 160 && r.height < 160;
      const label = String(el.className) + " " + el.id;
      const modal =
        r.width > vw * 0.5 && r.height > vh * 0.3 &&
        (r.top > 0 || (cs.position === "fixed" && /modal|popup|overlay|dialog|app-bar|deeplink|download|newsletter|subscribe|promo/i.test(label)));
      const bottomBar = r.bottom >= vh - 2 && r.height < vh * 0.2 && cs.position === "fixed";
      if (small || modal || (bottomBar && /cookie|consent|app|download|banner/i.test(el.className + el.id + el.textContent.slice(0, 200)))) {
        el.style.setProperty("display", "none", "important");
      }
    }
  }).catch(() => {});
}

async function settle(page) {
  await page.addStyleTag({ content: HIDE_OVERLAYS }).catch(() => {});
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
  await page.waitForTimeout(1200);
}

async function scrollThrough(page) {
  // Trigger lazy images and scroll animations, then return to the top.
  await page.evaluate(async () => {
    const h = Math.min(document.body.scrollHeight, 16000);
    for (let y = 0; y < h; y += Math.round(window.innerHeight * 0.7)) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 220));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(900);
}

async function brandInfo(page) {
  return page.evaluate(() => {
    const meta = (n) => document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.getAttribute("content") ?? null;
    const counts = {};
    const add = (c, w) => {
      if (!c || c === "rgba(0, 0, 0, 0)" || c === "transparent") return;
      const m = c.match(/\d+(\.\d+)?/g);
      if (!m) return;
      const [r, g, b, a = 1] = m.map(Number);
      if (a < 0.5) return;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      if (max - min < 28) return; // skip greys, keep brand hues
      const hex = "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
      counts[hex] = (counts[hex] || 0) + w;
    };
    document.querySelectorAll("a, button, [class*=btn], header, nav, h1, h2").forEach((el) => {
      const s = getComputedStyle(el);
      add(s.backgroundColor, 3);
      add(s.color, 1);
    });
    const fonts = {};
    document.querySelectorAll("h1, h2, p, a").forEach((el) => {
      const f = getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim();
      fonts[f] = (fonts[f] || 0) + 1;
    });
    const links = [...document.querySelectorAll("header a[href], nav a[href]")]
      .map((a) => a.href)
      .filter((h) => h.startsWith(location.origin) && !h.includes("#") && h.replace(/\/$/, "") !== location.origin && !/cart|checkout|account|login|register|my-account|wp-admin|search|wishlist|compare|track|privacy|terms|policy|faq|career|blog|news|tel:|mailto:/i.test(h))
      // Prefer pages that show the product: shop, services, products, booking.
      .sort((a, b) => {
        const score = (u) => (/shop|product|collection|categor|service|occasion|book|fleet|plan|bundle|sim|solution|project/i.test(u) ? 0 : /about|contact/i.test(u) ? 2 : 1);
        return score(a) - score(b);
      });
    return {
      title: document.title,
      description: meta("description") || meta("og:description"),
      themeColor: meta("theme-color"),
      ogImage: meta("og:image"),
      colors: Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([c]) => c),
      fonts: Object.entries(fonts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([f]) => f),
      internalLinks: [...new Set(links)].slice(0, 6),
    };
  });
}

const browser = await chromium.launch();
const report = [];

for (const t of targets) {
  const orig = path.join(ROOT, "assets/screenshots", t.slug);
  const pub = path.join(ROOT, "public/media/projects", t.slug);
  fs.mkdirSync(orig, { recursive: true });
  fs.mkdirSync(pub, { recursive: true });
  const shots = { desktop: [], mobile: [], full: [] };
  const started = Date.now();
  try {
    // ── Desktop ──
    const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: "en-US" });
    const page = await desk.newPage();
    await page.goto(t.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await settle(page);
    await page.waitForTimeout(1500);
    await hideFloaters(page);
    // First screen exactly as a visitor lands on it (before any scrolling).
    await page.screenshot({ path: path.join(orig, "desktop-home.jpg"), type: "jpeg", quality: 92 });
    await scrollThrough(page);
    await settle(page);
    await hideFloaters(page);
    const info = await brandInfo(page);
    fs.copyFileSync(path.join(orig, "desktop-home.jpg"), path.join(pub, "desktop-home.jpg"));
    shots.desktop.push(`/media/projects/${t.slug}/desktop-home.jpg`);

    // Full page, capped so huge pages stay usable for scroll videos.
    const height = await page.evaluate(() => Math.min(document.documentElement.scrollHeight, 9000));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: path.join(orig, "desktop-full.jpg"), type: "jpeg", quality: 85, fullPage: true, clip: { x: 0, y: 0, width: 1440, height } }).catch(async () => {
      await page.screenshot({ path: path.join(orig, "desktop-full.jpg"), type: "jpeg", quality: 85, fullPage: true });
    });
    fs.copyFileSync(path.join(orig, "desktop-full.jpg"), path.join(pub, "desktop-full.jpg"));
    shots.full.push(`/media/projects/${t.slug}/desktop-full.jpg`);

    // Up to two internal pages.
    let i = 1;
    for (const link of info.internalLinks.slice(0, 2)) {
      try {
        await page.goto(link, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
        await settle(page);
        await scrollThrough(page);
        await hideFloaters(page);
        const name = `desktop-page-${i++}.jpg`;
        await page.screenshot({ path: path.join(orig, name), type: "jpeg", quality: 90 });
        fs.copyFileSync(path.join(orig, name), path.join(pub, name));
        shots.desktop.push(`/media/projects/${t.slug}/${name}`);
      } catch {}
    }
    await desk.close();

    // ── Mobile ──
    // Real phone screen: full 390×844 viewport (no browser chrome) at 3× like an iPhone,
    // so the phone mockups show exactly what the live responsive site shows.
    const mob = await browser.newContext({ ...devices["iPhone 14"], viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, locale: "en-US" });
    const mp = await mob.newPage();
    await mp.goto(t.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await mp.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await settle(mp);
    await mp.waitForTimeout(1500);
    await hideFloaters(mp);
    await mp.screenshot({ path: path.join(orig, "mobile-home.jpg"), type: "jpeg", quality: 92 });
    await scrollThrough(mp);
    await settle(mp);
    await hideFloaters(mp);
    fs.copyFileSync(path.join(orig, "mobile-home.jpg"), path.join(pub, "mobile-home.jpg"));
    shots.mobile.push(`/media/projects/${t.slug}/mobile-home.jpg`);
    const mh = await mp.evaluate(() => Math.min(document.documentElement.scrollHeight, 7000));
    await mp.screenshot({ path: path.join(orig, "mobile-full.jpg"), type: "jpeg", quality: 82, fullPage: true, clip: { x: 0, y: 0, width: 390, height: mh } }).catch(() => {});
    if (fs.existsSync(path.join(orig, "mobile-full.jpg"))) {
      fs.copyFileSync(path.join(orig, "mobile-full.jpg"), path.join(pub, "mobile-full.jpg"));
      shots.full.push(`/media/projects/${t.slug}/mobile-full.jpg`);
    }
    await mob.close();

    fs.writeFileSync(path.join(orig, "meta.json"), JSON.stringify({ url: t.url, capturedAt: new Date().toISOString(), ...info }, null, 2));

    // Record in the project file (only screenshot paths + cover if empty).
    const pf = path.join(ROOT, "content/projects", `${t.slug}.json`);
    if (fs.existsSync(pf)) {
      const p = JSON.parse(fs.readFileSync(pf, "utf8"));
      p.screenshots = shots;
      if (!p.cover) p.cover = shots.desktop[0];
      fs.writeFileSync(pf, JSON.stringify(p, null, 2) + "\n");
    }
    report.push({ slug: t.slug, ok: true, seconds: Math.round((Date.now() - started) / 1000), colors: info.colors, fonts: info.fonts });
    console.log(`✓ ${t.slug}  (${Math.round((Date.now() - started) / 1000)}s)  colors=${info.colors.join(",")}`);
  } catch (err) {
    report.push({ slug: t.slug, ok: false, error: String(err.message || err).slice(0, 200) });
    console.log(`✗ ${t.slug}  ${String(err.message || err).slice(0, 160)}`);
  }
}

await browser.close();
fs.writeFileSync(path.join(ROOT, "assets/screenshots/capture-report.json"), JSON.stringify(report, null, 2));
