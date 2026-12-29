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
  1.6 screens (native scroll, reversible). The opening plays by time (one project
  a second) and again on every visit, the closing
  follows the scroll. The rule cards in the AI Lab also stack with sticky. Flashes stay under 3 a second.
- Scroll areas inside frames (case-study walkthrough) use `data-lenis-prevent`.

## 3D scene

- One fixed canvas on the homepage (`SceneLayer` → `ZQScene`), loaded after
  `requestIdleCallback`, `frameloop="demand"`: it only renders while visible and
  the tab is active.
- Adaptive resolution via drei `PerformanceMonitor` (DPR steps down on weak GPUs).
- Measured on Intel UHD 620 (the dev laptop): 48–61 fps.
- Pointer tilt on desktop only.

## Speed (Zain, 2026-12-28: "the site must never stop anywhere")

Every new section, animation or video follows these rules:

1. **Looping clips only through `AutoVideo`.** `src/lib/player.ts` plays the
   few nearest the middle of the screen (4, on phones 2), starts nothing while
   the visitor scrolls, and unloads clips that are far away.
2. **Never load a whole website in an iframe.** Mockups play a recording; the
   daily GitHub job records a site again when it changes.
3. **Pictures through `next/image`** with a true `sizes`, also behind a video.
   Never the raw file as a `poster`.
4. **Animate only `transform` and `opacity`.** No animated `blur`, no
   `backdrop-filter` on anything wide (only the small glass nav has it).
5. **Endless animations** in a `main section`, `main header`, `.marquee` or
   `footer` pause by themselves off screen (`RevealObserver.tsx`). A JavaScript
   loop must stop itself off screen; prefer CSS.
6. **Values that change on every scroll step** go on the one element that uses
   them, never on a parent with many children.
7. **Video tiles** (`VideoTile`) show a picture; the preview exists only while
   the mouse is on it.
8. **Media links carry a fingerprint** (`?v=`, added by `src/lib/content.ts`), so
   browsers and Vercel keep files for a year and a changed file still shows at
   once. Put new media in the content JSON, not hard-coded in components.
   Vercel's free plan converts about 5,000 images and sends about 100 GB a
   month: keep one good master per picture, never several versions of it.
9. **Never load many pictures at one moment** during an animation: one after
   another (see `warm` in `ReelStage.tsx`).
