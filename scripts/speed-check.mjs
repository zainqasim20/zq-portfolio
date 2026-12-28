// Is scrolling smooth? Scrolls pages in bursts like a visitor and reports frames.
//
//   node scripts/speed-check.mjs http://localhost:3100 1440 /,/work,/motion
//   node scripts/speed-check.mjs https://zainqasim.vercel.app 390 /,/work
//
// Use a production build (npm run build, npx next start -p 3100), close other
// heavy work first and run it twice: the first run fills caches.
// Good: p95 under about 25 ms, over100 = 0, maxVideos 4 at most (phones 2).
import { chromium } from "playwright"; const [base, w, list] = process.argv.slice(2), M = +w < 700;
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu"] });
for (const path of list.split(",")) { const c = await b.newContext({ viewport: { width: +w, height: M ? 844 : 900 }, deviceScaleFactor: M ? 2 : 1, isMobile: M, hasTouch: M }), p = await c.newPage(), s = await c.newCDPSession(p); const errs = []; p.on("crash", () => console.log("CRASH", path)); p.on("pageerror", (e) => errs.push(e.message.slice(0, 80)));
  await s.send("Network.enable"); let bytes = 0; s.on("Network.dataReceived", (e) => (bytes += e.encodedDataLength || 0));
  await p.goto(base + path, { waitUntil: "load" }); await p.waitForTimeout(2500); const first = bytes;
  await p.evaluate(() => { window.__f = []; window.__v = []; let l = performance.now(); const g = (t) => { __f.push(t - l); l = t; requestAnimationFrame(g); }; requestAnimationFrame(g); });
  await p.mouse.move(+w / 2, 400); let steps = 0, last = -1;
  for (; steps < 26; steps++) { for (let i = 0; i < 4; i++) { if (M) await p.evaluate(() => scrollBy({ top: 110, behavior: "instant" })); else await p.mouse.wheel(0, 120); await p.waitForTimeout(30); } await p.waitForTimeout(steps % 2 ? 450 : 60); const y = await p.evaluate(() => { __v.push([...document.querySelectorAll("video")].filter((v) => !v.paused).length); return scrollY; }); if (y === last && steps > 3) break; last = y; }
  const r = await p.evaluate(() => { const f = __f.slice(1).sort((a, b) => a - b); return { fps: Math.round(1000 / (f.reduce((a, b) => a + b, 0) / f.length)), p95: Math.round(f[Math.floor(f.length * 0.95)]), max: Math.round(f.at(-1)), over50: f.filter((x) => x > 50).length, over100: f.filter((x) => x > 100).length, maxVideos: Math.max(...__v), end: Math.round((scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100) + "%" }; });
  console.log(path.padEnd(22), `first ${(first / 1e6).toFixed(1)}MB total ${(bytes / 1e6).toFixed(1)}MB`, JSON.stringify(r), errs.join("|")); await c.close(); } await b.close();
