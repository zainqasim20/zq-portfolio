# Design system

All tokens are CSS variables in `src/app/globals.css` and Tailwind theme
colours (`bg-bg`, `text-fg-2`, `border-line`, `text-blue-hi`, …). Never hard-code
hex values in components except a project's own brand `accent`.

## Colour + themes (v5 — dark default, light optional)

Tokens in `src/app/globals.css`; `:root` is dark, `:root[data-theme="light"]` flips them.
Toggle: `layout/ThemeToggle.tsx` (header), saved in localStorage `zq-theme`,
circle-reveal transition via the View Transitions API, no flash (inline script).

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` / `--bg-2` | #080808 / #0e0e0e | #f4f4ef / #ebebe4 | page / footer |
| `--surface` | #121212 | #ffffff | cards |
| `--fg` / `--fg-2` / `--fg-3` | #f2f2ee / #a6a6a0 / #8a8a84 | #0b0b0b / #44443f / #63635c | text (all AA) |
| `--accent` | #c8ff3d | #c8ff3d | lime FILL (`bg-accent`), always with black text |
| `--lime` | #c8ff3d | #4d6b00 | lime TEXT/borders (`text-lime`) — olive in light for contrast |

Rule: never use `bg-lime` (removed); fills are `bg-accent`, text accents `text-lime`.
Use `bg-surface`, `bg-fg text-bg` etc. — no hard-coded hex except device chrome.
Theme-specific images: classes `theme-dark-only` / `theme-light-only`.

## Type (v5)

- **Clash Display** (500/600/700) — headings, mixed case, tight but not touching.
- **Satoshi** (400/500/700) — body and `t-label`.
- Both from Fontshare (ITF Free Font Licence, free for commercial use), self-hosted
  in `src/fonts/` via `next/font/local`.
- `.serif` = key phrase as a tilted lime tag (always `--accent` fill).

## Logo (v4 — Zain: "no cuts, no overlap, real depth")

**ZQ** from Unbounded ExtraBold: **Z** warm white, **Q** lime, with a clear gap.
- The font's raw outlines overlap themselves (that caused visible "cuts" in 3D).
  `scripts/blender/clean-outlines.mjs` merges them into clean solid shapes →
  `scripts/blender/zq-clean.svg` and `src/components/brand/zq-paths.ts`.
- Flat SVG: `Monogram.tsx` (favicon `src/app/icon.svg`, footer, OG image).
- The 3D ZQ logo was rejected (2026-12-22); the header shows a "Zain Qasim."
  text wordmark until Zain sends his new logo.
- Re-render: `blender -b -P scripts/blender/render_logo.py -- scripts/blender/zq-clean.svg <out-dir> 160`,
  then trim into `public/brand/` under a NEW file name (image cache).

## Cursor

The normal system cursor is always visible. A small lime label ("View",
"Play") appears beside it only over elements with `data-cursor`.

## Project mockups

`work/Devices.tsx`: Safari-style browser and iPhone-style phone (status bar +
Dynamic Island above the page, so nothing on the site is covered). Both show
the full-length screenshot and scroll INSIDE the frame. Phone screenshots are a
true 390×844 phone screen at 3×.

## Layout

- `.wrap` container: max 1680px, gutter `clamp(16px, 4vw, 56px)`.
- Section rhythm: `py-16 md:py-24` (no `vh` paddings — Zain: "too much empty space").
- Homepage is short: Hero (headline + 3D mascot on a lime stage that talks
  and listens + one clean row of 4 numbers) → projects as sticky stacking
  cards (live recordings) → lime band → disciplines (numbered list + big
  stage) → video studio (big player + playlist) → footer (lime "let's talk"
  panel with the waving mascot, links row, giant centred name). Everything
  else lives on its own page. Nav label for `/work` is "Projects".
- Mascot: `components/mascot/Mascot.tsx`. Poses = `public/media/mascot/{idle,wave,point,talk,listen}.webp`.
  New pose: make it in ChatGPT Images from an existing pose ("same exact
  character, same framing, change ONLY the pose", flat magenta #FF00FF
  background), save to `assets/originals/mascot/<pose>.png`, run
  `node scripts/mascot-key.mjs`.
- Update 2026-12-26: home projects = open alternating scenes (`.scene`),
  Projects page = big brand-coloured tiles (`.work-tile`), both with live mockups.
- Update 2026-12-26: hero opens with Zain walking in and watching the letters
  land (`HeroWalk.tsx`); the still photo is the end state and the fallback.
- Update 2026-12-25: hero = real B&W cut-out lit from the right + vector
  PORTFOLIO letters that drop in; projects = one lead card + three side by
  side (no pinned/sideways scroll, no hover-only content).
- No floating stat badges, no tilted/overlapping card decks (Zain, Round 6).
- Section heads: lime index + lime dot + label, then a two-line headline with
  the second line in lime.

## Components

| Component | Where |
|---|---|
| Buttons `.btn .btn-primary/.btn-ghost` (fill wipes up on hover) | globals.css |
| `Magnetic` wrapper for primary CTAs | motion/Magnetic.tsx |
| `BrowserFrame`, `PhoneFrame`, `BrandPlate` | work/Devices.tsx |
| `SectionHead`, `PageHero` | components/ |
| `VideoTile`, `Theatre` (player), `VideoGallery` | media/ |
| `AgentGraph` (interactive SVG node map) | ai/ |
| `ContactForm`, `CopyEmail` | contact/ |

## Avoid (from the brief)

Glassmorphism, glow overload, random gradients, floating icons, bento grids,
over-rounded containers, terminal aesthetics, emoji icons, decorative motion
with no meaning.
