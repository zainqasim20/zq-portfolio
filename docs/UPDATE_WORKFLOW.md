# Update workflow

How to handle Zain's everyday requests. Always: read the docs → make the
smallest change → build → look at screenshots → update docs + CHANGELOG →
commit. Publish only when Zain says so.

## "Add this new website to my portfolio" (+ URL)

1. Ask (or find in the CV) what Zain actually did on it. Don't assume he built
   everything visible on the site.
2. Create `content/projects/<slug>.json` (copy an existing one; fields are
   described in `PROJECT_DATABASE.md`). Set `status: "draft-needs-review"`
   until Zain confirms the wording.
3. `node scripts/capture-website.mjs <slug>` → screenshots + brand colours.
4. Set `accent` from `assets/screenshots/<slug>/meta.json` colours (pick the
   real brand colour, not WhatsApp green or link pink).
5. `cd video-studio && node scripts/render.mjs <slug>` → 16:9 + 9:16 showcase
   videos, poster, preview; registered automatically.
6. `npm run build`, QA screenshots of `/work` and `/work/<slug>`.

## "Add these new videos"

1. Zain drops files into `assets/incoming/` (any folder structure).
2. `node scripts/import-assets.mjs` → copies originals to `assets/originals/`,
   makes web MP4 + preview + poster in `public/media/videos/<brand>/`, writes
   draft entries to `content/videos/` with `"needsReview": true` and a guessed
   brand/category. Duplicates are skipped by content hash.
3. Fix titles/brand/category/`tabs` in the generated JSON, remove `needsReview`.
4. Client work is `"kind": "original"`. Studio-made is `"portfolio-showcase"`.

## Videos made in the Videos folder (linked, 2026-12-26)

Zain's Reels are made in `Downloads/Videos` with the `zq-video-studio` skill.
When he approves one there, that skill's `scripts/publish.mjs` puts it live by
itself: web copy, preview and poster in `public/media/videos/<brand>/`, entry in
`content/videos/<id>.json`, commit and push to `main`. It works in a clean copy
of `main`, so unfinished work in this folder is never published. Before pushing
from here, run `git pull --rebase --autostash origin main`.

## Tabs on the Motion page

Motion opens with the AI Lab (`components/ai/AILab.tsx`), then the videos.
The tabs show videos and motion graphics only, never website walkthroughs (those
play on their project page). Tabs live in `content/motion-tabs.json`; each video
lists its tabs in `"tabs": ["3d-animation", ...]` and can be in several. A tab
with no videos says "New videos are coming here soon". Link to one tab with
`/motion?tab=3d-animation`. The size switch (All / Vertical 9:16 / Wide 16:9) is
separate and reads `aspect`, so size is never a tab. Keep tabs few: Zain cut 10
to 4 (2026-12-26). Add one only when he asks.

## "Create a cinematic video / 3D phone presentation / 30-second reel for X"

See `VIDEO_PRODUCTION.md`. Reuse templates in `video-studio/src/compositions`.
For a reel: `node scripts/render.mjs <slug> --formats 9x16`.

## "Update my CV" / "Add my latest experience"

- Edit `assets/documents/cv.html`, then run `node scripts/make-cv.mjs`. It writes
  `public/documents/zain-qasim-cv.pdf`, the file behind every Download CV button.
  Look at the PDF: two pages, no heading alone at the bottom of a page.
- Update `content/experience.json`, `content/profile.json` (stats only with
  evidence), `content/education.json`.

## "Replace this project thumbnail"

Put the image in `public/media/projects/<slug>/` and set `cover` in the project JSON.

## "Keep the existing design exactly the same"

Only touch `/content` and `/public/media`. No component or CSS edits.

## "Bring me on Google" / service pages (2026-12-28)

- Words live in `content/services.json`, one entry per service. Simple English,
  only facts from the CV and projects, no promised rankings or invented prices.
- Each page targets one search (service + Lahore/Pakistan). `title` at most 47
  characters (the site adds the name), `description` at most 160. Never copy the
  same text to many pages or make a page per city: Google treats that as spam.
- A new project that shows a service well: add it to that service's `work`.
- `sitemap.ts` picks up new pages by itself.

## "Improve my website performance"

Measure first (Lighthouse / `scripts/qa-screens.mjs`), change one thing, re-measure.
