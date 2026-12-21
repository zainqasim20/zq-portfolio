# Changelog

## 2026-12-21 — First build

- Next.js 16 site with all routes: home, work archive, 15 case studies, motion
  gallery, AI Lab, about, contact, 404.
- ZQ identity: SVG monogram, favicon, OG image, and a real-time 3D sculpture
  that changes with scroll (ZQ → design layers → code → AI nodes → film frames → ZQ).
- Content system: everything in `content/*.json`, seeded from the CV.
- Screenshot automation for all 13 live project sites (desktop, mobile,
  full page, inner pages, brand colours).
- Smooth scrolling (Lenis, desktop wheel only), CSS-driven reveals, magnetic
  buttons, contextual cursor, reduced-motion support.
- Contact form with validation and honest fallback (email app) until Resend is configured.
- SEO: per-page metadata, sitemap, robots, Person + CreativeWork JSON-LD.
- Video studio (Remotion): website-showcase template in 16:9 / 9:16 / 1:1,
  synthesized sound kit, render → optimise → register pipeline.
- Media importer, content validator, QA screenshot script.
- Project documentation in `docs/`.
- Performance: 3D measured at 48–61 fps on Intel UHD 620; renders only when visible.
