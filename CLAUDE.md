# Zain Qasim — Portfolio (instructions for Claude)

This is Zain Qasim's long-term personal portfolio. Zain manages it by giving
plain-English instructions (often by voice, sometimes in Hindi/Urdu). **Always
reply in English, in simple words.**

@AGENTS.md

## Read before changing anything

| Doing this | Read first |
|---|---|
| Anything | `docs/PROJECT_CONTEXT.md` (who Zain is, what's approved, current status) |
| Visual / layout changes | `docs/DESIGN_SYSTEM.md`, `docs/ANIMATION_GUIDELINES.md` |
| Adding or editing projects, videos, CV details | `docs/UPDATE_WORKFLOW.md`, `docs/PROJECT_DATABASE.md` |
| Making videos | `docs/VIDEO_PRODUCTION.md` |
| Publishing | `docs/DEPLOYMENT.md` |

## Golden rules

1. **Never invent facts.** No made-up projects, clients, metrics, quotes,
   research or results. Only use the CV (`assets/documents/`), what Zain says,
   or what is visible on a live site. If something is missing, add it to
   `docs/MISSING_ASSETS.md` and carry on.
2. **Content lives in `/content` (JSON), not in components.** Routine updates
   (new project, new video, new job) change JSON + media only. Never rebuild
   the site or redesign for a content update.
3. **Preserve the approved design.** Palette, type, motion and layout rules are
   in `docs/DESIGN_SYSTEM.md`. Don't change them unless Zain asks.
4. **Label made-for-portfolio videos.** Videos from the video studio are
   `"kind": "portfolio-showcase"` and must never be presented as an original
   paid client campaign.
5. **Never delete or overwrite originals** in `assets/originals/` or
   `assets/incoming/`. Processed copies go to `public/media/`.
6. **Publish only when Zain explicitly says so** (push to GitHub / deploy).
   Don't spend money or API credits without asking.
7. **Verify before claiming.** Build (`npm run build`), look at screenshots
   (`node scripts/qa-screens.mjs`), check rendered video frames. Never report
   untested work as done.
8. After meaningful changes: update the relevant doc and add a line to
   `CHANGELOG.md`. Commit with a clear message.

## Commands

```bash
npm run dev                                   # local preview, http://localhost:3000
npm run build                                 # production build + type check
node scripts/capture-website.mjs <slug>       # screenshots of a project's live site
node scripts/import-assets.mjs                # process files dropped in assets/incoming
node scripts/validate-content.mjs             # check content JSON + media paths
node scripts/qa-screens.mjs http://localhost:3000 --pages /,/work --widths 390,1440 --full
cd video-studio && node scripts/render.mjs <slug>   # render showcase videos (MP4)
```

Windows / Git Bash: prefix commands that take `/` paths with `MSYS_NO_PATHCONV=1`.
