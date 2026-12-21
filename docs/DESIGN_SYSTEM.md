# Design system

All tokens are CSS variables in `src/app/globals.css` and Tailwind theme
colours (`bg-bg`, `text-fg-2`, `border-line`, `text-blue-hi`, …). Never hard-code
hex values in components except a project's own brand `accent`.

## Colour (approved 2026-12-21, v3 — Zain: "blue and orange look bad")

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#080808` | Page background (true black) |
| `--bg-2` / `--surface` | `#0F0F0F` / `#141414` | Cards, raised areas |
| `--line` / `--line-strong` | `#222222` / `#333333` | Hairlines, borders |
| `--fg` | `#EDEDE8` | Primary text (warm white) |
| `--fg-2` / `--fg-3` | `#A3A39D` / `#85857F` | Secondary text / labels (AA) |
| `--lime` | `#C8FF3D` | The one signature colour: CTAs, accent words, dots, Q of the logo |

Legacy names (`--blue`, `--violet`, `--coral`, `--mint`, `--grad`) still exist
but all resolve to lime so old markup can't bring the v2 colours back. Use
`text-lime` / `bg-lime` in new code. Each project keeps its own `accent` for
its card glow and case-study cover — that is where extra colour comes from.

## Type (approved v3)

- **Unbounded** — all headings (`t-mega` … `t-h3`), hero name in UPPERCASE.
  Wide, bold, playful. `.serif` is now just "accent word in lime" (no italic).
- **Space Grotesk** — body text and `t-label` (uppercase, tracked).
- Loaded with `next/font/google`; CSS variables `--ff-display`, `--ff-body`.
- Video studio uses the same two fonts (`video-studio/src/theme.ts`).

## Logo (approved v3)

**ZQ** set in Unbounded ExtraBold: **Z** warm white, **Q** lime.
- Outlines: `src/components/brand/zq-paths.ts` (single source).
- Flat SVG: `Monogram.tsx` (favicon `src/app/icon.svg`, footer, OG image).
- 3D: Blender render `public/brand/zq-3d-hero.png` (hero, phones, videos) and
  `public/brand/zq-3d-icon.png` (header). Live WebGL version on desktop:
  `three/Logo3D.tsx` (extruded from the same outlines, follows the mouse).
- Re-render: `blender -b -P scripts/blender/render_logo.py -- scripts/blender/Unbounded-ExtraBold.ttf <out-dir> 192`, then trim into `public/brand/`
  (white clear-coat Z, lime clear-coat Q, studio HDRI, transparent PNG).

## Layout

- `.wrap` container: max 1680px, gutter `clamp(16px, 4vw, 56px)`.
- Section rhythm: `py-16 md:py-24` (no `vh` paddings — Zain: "too much empty space").
- Homepage is short: Hero + numbers → 3 featured projects → band → services →
  videos → contact. Everything else lives on its own page (Projects, Motion,
  AI Lab, About). Nav label for `/work` is "Projects".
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
