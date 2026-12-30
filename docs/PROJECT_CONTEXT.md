# Project context

## Who this is for

**Zain Qasim** — AI Designer & Developer (site title since 2026-12-29), Lahore, Pakistan. 4+ years.
Email zain6400qasim@gmail.com · WhatsApp +92 305 5286140 ·
LinkedIn linkedin.com/in/zain-qasim-9zq · Behance behance.net/zainqasim20.

Source of truth for facts: the CV at `assets/documents/cv.html`
(also served as `/documents/zain-qasim-cv.pdf`) and Zain's own instructions.

Behind "8+ Industries" (Zain, 2026-12-30): e-commerce (The Florist, Korric, BikeBox), food
(Perfect Food), home services (Taskerz, SwiftMEP), chauffeurs (Safer Driver, Safe Driver UAE),
heavy-vehicle booking (GoZowo), real estate (Apex Skyline), telecom (NOW Mobile), government
paperwork services (Hadir 247), video and creator content (Danyal Editx, @mubin.faisal.ahmed).

Positioning: one multidisciplinary person who takes an idea through research,
design, development, AI automation, animation and video, to delivery.
Audience: international clients, recruiters, freelance leads.

## What's approved (keep unless Zain asks)

- **Look:** premium dark, editorial, oversized Geist type, warm white on
  near-black, electric blue `#456BFF` + violet `#9474FF` accents. Details in
  `DESIGN_SYSTEM.md`.
- **Identity:** ZQ monogram, a white Z linked through a lime Q ring
  (`src/components/brand/Monogram.tsx`, see DESIGN_SYSTEM "Logo").
- **3D narrative on the homepage** (one fixed WebGL canvas, scroll-driven):
  0 ZQ → 1 design layers → 2 code lines → 3 AI node network → 4 film-frame
  carousel → 5 ZQ reassembled. Sections opt in with `data-scene="n"`;
  `data-scene-hide` fades it out under full-width content.
- **Navigation:** Projects · Services (arrow lists all four) · Motion · About · Contact + Download CV.
- **Routes:** `/`, `/work`, `/work/[slug]`, `/motion` (AI Lab first, then the videos; `/ai-lab` forwards there), `/about`, `/contact`,
  `/services` (all four, in every menu), `/services/[slug]` (one page each, also
  linked from the home disciplines, the footer and the case studies).

## Architecture

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4.
- GSAP + Lenis (wheel smoothing on desktop only; touch and reduced-motion stay native).
- three.js via React Three Fiber + drei, loaded after idle, only on the homepage,
  never on devices without WebGL.
- All pages statically generated from `/content/*.json` at build time.
- `/api/contact` sends email through Resend when `RESEND_API_KEY` is set;
  otherwise the form opens the visitor's email app (never fakes success).
- `video-studio/` is a separate Remotion project (own `package.json`), never
  shipped to visitors.

## Status (update as work progresses)

See `CHANGELOG.md` for history and `MISSING_ASSETS.md` for what's blocked.

Done:
- Full site, all routes, 15 projects with case-study pages, SEO (metadata,
  sitemap, robots, JSON-LD, OG image, 404).
- Screenshots of all 13 live project sites (desktop, mobile, full page, inner pages).
- Video studio with a reusable website-showcase template (16:9, 9:16, 1:1),
  synthesized royalty-free sound kit, and an automatic render → optimise →
  register pipeline.

Next / open:
- Zain's existing client videos (Taskerz, Safer Driver, Hadir 247, Danyal Editx,
  TikTok edits) need to be added via `assets/incoming/`.
- Personal showreel once client videos are in.
- Portrait photo for the About page (optional).
- Resend key for the contact form (optional).
- Custom domain (optional).

## Known limitations

- Case-study depth is limited to what the CV says. Research, wireframes,
  outcomes and metrics are intentionally empty until Zain provides them.
- Brand colours shown on case studies are read automatically from the live site
  and can include generic colours (e.g. WhatsApp green); edit `accent` in the
  project JSON to correct.
- The headless test browser renders WebGL in software; use the GPU flags in
  `scripts/qa-screens.mjs` for realistic frame rates.
