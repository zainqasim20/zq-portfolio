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

## Type (v4 — styled after Zain's Danyal EditX site)

- **Anton** — every heading, UPPERCASE, single weight (condensed, bold).
  Any element using `font-[family-name:var(--ff-display)]` is forced to
  uppercase/regular weight in globals.css.
- **Manrope** — body text and `t-label`.
- `.serif` = the key phrase as a **tilted lime tag** (like "MAKE IT YOURS.").
  Use it once per heading.
- Logo letters stay Unbounded (outlines in zq-paths.ts), not Anton.

## App-like navigation (v4)

- Desktop header: tabs with a lime underline under the active page.
- Phones: bottom tab bar (Home, Projects, Motion, AI Lab, Contact) in
  `layout/BottomTabs.tsx`; About + CV stay in the top menu.
- Projects page: one-row swipeable filter chips (lime = active), search,
  and clean cards with category/region badges and a phone screenshot.

## Logo (v4 — Zain: "no cuts, no overlap, real depth")

**ZQ** from Unbounded ExtraBold: **Z** warm white, **Q** lime, with a clear gap.
- The font's raw outlines overlap themselves (that caused visible "cuts" in 3D).
  `scripts/blender/clean-outlines.mjs` merges them into clean solid shapes →
  `scripts/blender/zq-clean.svg` and `src/components/brand/zq-paths.ts`.
- Flat SVG: `Monogram.tsx` (favicon `src/app/icon.svg`, footer, OG image).
- 3D: Blender render `public/brand/zq-hero-3d.png` (hero on all devices, videos)
  and `public/brand/zq-icon-3d.png` (header). Deep extrude (~26% of height),
  round bevels, clear-coat materials, studio light. On desktop the hero image
  tilts in 3D with the mouse (`brand/HeroLogo.tsx`).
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
