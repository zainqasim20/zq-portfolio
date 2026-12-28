# Animation guidelines

## Principles

- Motion explains hierarchy or state. No decoration for its own sake.
- Nothing blocks the visitor: no forced intro, no fake loader, every animation
  is interruptible, links work immediately.
- `prefers-reduced-motion`: everything renders in its final state (globals.css),
  the 3D stays on the hero only, Lenis is off.
- Touch devices keep native scrolling.

## Timing

| Kind | Duration | Easing |
|---|---|---|
| Micro-interactions (hover colour, underline) | 150–300 ms | `--ease-out` |
| Buttons (fill wipe) | 450 ms | `--ease-out` |
| UI transitions (menu, filters) | 300–500 ms | `--ease-out` |
| Page enter (`.page-enter`) | 600 ms | `--ease-out` |
| Section reveals (`data-reveal`, `.mask-line`) | 800–1000 ms | `--ease-out` |
| Image clip reveals (`.clip-reveal`) | 1100 ms | `--ease-out` |
| 3D state blend | damped, λ≈4 | exponential damping |

`--ease-out: cubic-bezier(0.16,1,0.3,1)`, `--ease-in-out: cubic-bezier(0.65,0,0.35,1)`.
Stagger with the `--d` CSS variable in ms (`style={{"--d": 120}}`), 60–90 ms steps.

## How reveals work

`RevealObserver` (one IntersectionObserver for the whole site) sets
`data-in="true"` on:
- `[data-reveal]` — fade + rise
- `.mask-line` — line slides up out of a mask (use via `SplitLines`)
- `.clip-reveal` — image wipes up (observer watches the parent, because a fully
  clipped element never reports as visible)

CSS does the animation, so there's no per-frame JavaScript.

## Scrolling

- Lenis (`SmoothScroll.tsx`) only for mouse wheels, `lerp 0.12` so it settles
  quickly. Driven by GSAP's ticker; ScrollTrigger updates on Lenis scroll.
- Never pin long sections, never hijack direction, never trap scroll. One
  exception Zain asked for: the home projects reel is `position: sticky` for
  1.4 screens (native scroll, reversible). The opening plays by time, the closing
  follows the scroll. Flashes stay under 3 a second.
- Scroll areas inside frames (case-study walkthrough) use `data-lenis-prevent`.

## 3D scene

- One fixed canvas on the homepage (`SceneLayer` → `ZQScene`), loaded after
  `requestIdleCallback`, `frameloop="demand"`: it only renders while visible and
  the tab is active.
- Adaptive resolution via drei `PerformanceMonitor` (DPR steps down on weak GPUs).
- Measured on Intel UHD 620 (the dev laptop): 48–61 fps.
- Pointer tilt on desktop only.
