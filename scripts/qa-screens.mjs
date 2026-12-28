// QA screenshots of the local site at several widths.
//   node scripts/qa-screens.mjs [baseUrl] [--pages /,/work] [--widths 390,1440] [--full]
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const base = args.find((a) => a.startsWith("http")) ?? "http://localhost:3000";
const pages = flag("--pages", "/,/work,/work/the-florist,/services,/motion,/about,/contact").split(",");
const widths = flag("--widths", "390,1440").split(",").map(Number);
const full = args.includes("--full");
const out = path.resolve(flag("--out", "qa/screens"));
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ args: ["--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu"] });
const errors = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, deviceScaleFactor: 1, hasTouch: w < 768, isMobile: w < 768 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`[${w}] ${page.url()} pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`[${w}] ${page.url()} console: ${m.text()}`));
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    await page.waitForTimeout(2500);
    const name = `${p === "/" ? "home" : p.replace(/\//g, "_").slice(1)}-${w}`;
    await page.screenshot({ path: path.join(out, `${name}.png`) });
    if (full) {
      // Scroll through so reveals fire, then capture the whole page.
      const total = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < total; y += 450) {
        if (w < 768) await page.evaluate((yy) => window.scrollTo(0, yy), y);
        else await page.mouse.wheel(0, 450);
        await page.waitForTimeout(90);
      }
      // Viewport-by-viewport frames: what a visitor actually sees.
      await page.evaluate(() => (window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)));
      await page.waitForTimeout(600);
      const vh = w < 768 ? 844 : 900;
      let k = 0;
      for (let y = 0; y < total; y += vh) {
        await page.evaluate((yy) => (window.__lenis ? window.__lenis.scrollTo(yy, { immediate: true }) : window.scrollTo(0, yy)), y);
        await page.waitForTimeout(900);
        await page.screenshot({ path: path.join(out, `${name}-v${String(k++).padStart(2, "0")}.png`) });
      }
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) errors.push(`[${w}] ${p} horizontal overflow ${overflow}px`);
  }
  await ctx.close();
}
await browser.close();
console.log(errors.length ? errors.join("\n") : "No console errors or overflow.");
