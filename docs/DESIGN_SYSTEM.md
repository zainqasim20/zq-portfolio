# Design system

All tokens are CSS variables in `src/app/globals.css` and Tailwind theme
colours (`bg-bg`, `text-fg-2`, `border-line`, `text-blue-hi`, …). Never hard-code
hex values in components except a project's own brand `accent`.

## Colour

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#08090B` | Page background |
| `--bg-2` | `#101216` | Raised areas, hover rows |
| `--surface` | `#15171B` | Chips, inputs |
| `--surface-2` | `#1C1F25` | |
| `--line` / `--line-strong` | `#24272E` / `#353943` | Hairlines, borders |
| `--fg` | `#F5F5F3` | Primary text (warm white) |
| `--fg-2` | `#A3A7AF` | Secondary text (lifted from #999DA5 for contrast) |
| `--fg-3` | `#6B707A` | Labels, meta (large/label use only) |
| `--blue` / `--blue-hi` | `#456BFF` / `#6F8CFF` | The accent. One hero accent per view. |
| `--violet` | `#9474FF` | AI / human-review moments only |

Each project has its own `accent` (in its JSON) used for its card glow,
case-study cover gradient and video accent. Keep project colours inside their
own section.

## Type

- **Geist** (display + body), **Geist Mono** (labels), via `next/font`.
- Fluid scale classes: `t-mega` (name), `t-display`, `t-h1`, `t-h2`, `t-h3`,
  `t-lead`, `t-body`, `t-label` (mono, uppercase, tracked).
- Tight negative tracking on large type; line-height 0.84–1.02 for headings,
  1.45–1.65 for text. Max text width ~40–52ch.
- Headlines are art-directed into lines with `<SplitLines lines={[...]}/>`.

## Layout

- `.wrap` container: max 1680px, gutter `clamp(16px, 4vw, 56px)`.
- `.grid-12` 12-column grid. Text usually spans 6–7 columns on the left so the
  3D sculpture can sit on the right.
- Section rhythm: `py-[12vh]`–`py-[18vh]`. Hairline `border-t border-line` between
  sections on inner pages.
- Section heads: mono label with index (`01 ── Introduction`) + big two-tone
  headline (second line in `text-fg-2`).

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
