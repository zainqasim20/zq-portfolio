# Design system

All tokens are CSS variables in `src/app/globals.css` and Tailwind theme
colours (`bg-bg`, `text-fg-2`, `border-line`, `text-blue-hi`, …). Never hard-code
hex values in components except a project's own brand `accent`.

## Colour (approved 2026-12-21, v2 — "richer than single blue")

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0A0A0F` | Page background (blue-black) |
| `--bg-2` / `--surface` | `#111118` / `#17171F` | Cards, raised areas |
| `--line` / `--line-strong` | `#24242E` / `#363642` | Hairlines, borders |
| `--fg` | `#F4F1EA` | Primary text (warm white) |
| `--fg-2` / `--fg-3` | `#AEACB6` / `#8A8994` | Secondary text / labels (AA) |
| `--blue` | `#5B7CFF` | Brand trio 1 |
| `--violet` | `#A46BFF` | Brand trio 2 |
| `--coral` | `#FF7A59` | Brand trio 3: section numbers, dots, Q tail |
| `--mint` | `#3DDC97` | Status only (availability dot) |
| `--paper` / `--ink` | `#F2EEE6` / `#0B0B10` | Light "paper" sections (numbers) |
| `--grad` | blue → violet → coral | `.grad-text` accents, marquee band |

Rules: the gradient is for accents (one or two phrases per view, the band,
the Q ring); body stays warm white on near-black. Each project keeps its own
`accent` for its card glow and case-study cover.

## Type (approved v2)

- **Bricolage Grotesque** — all headings (`t-mega` … `t-h3`). Expressive grotesk.
- **Instrument Serif italic** — accent words via `.serif` (often with `.grad-text`):
  "From research *to release.*", "*& Developer*", section numbers on cards.
- **Manrope** — body text.
- **JetBrains Mono** — `t-label` (uppercase, tracked).
- Loaded with `next/font/google`; CSS variables `--ff-display`, `--ff-serif`,
  `--ff-body`, `--ff-code`.

## Logo (approved v2)

ZQ mark: a bold warm-white **Z** overlapping a blue→violet **Q ring**, with a
**coral tail**; the ring is cut away where the Z crosses it. Component:
`src/components/brand/Monogram.tsx` (`mono` for single colour, `draw` for the
stroke-draw entrance). Same geometry in the 3D scene and the video studio.
Never put the mark on a busy photo without a dark backing.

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
