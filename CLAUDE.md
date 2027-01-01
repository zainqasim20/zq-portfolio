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
5. **Keep the folder lean (Zain, 2026-12-21).** When something is removed,
   replaced or no longer used by the website, delete its files and code too —
   don't let the folder grow. Keep only what the live site uses, plus the
   sources needed to rebuild it (content JSON, scripts,
   `assets/screenshots/*/meta.json`) and Zain's own uploads in
   `assets/originals/` (his photo, CV). Screenshots are stored once, in
   `public/media/projects/`. Video masters are deleted after their web copies
   exist. `qa/` and `video-studio/renders/` are scratch: empty them when done.
6. **Always publish (Zain, 2026-12-24).** When a change is done and
   verified, commit AND push to `main` (Vercel deploys) right away — never
   ask "push it?". Keep only the latest version live: delete superseded
   files/assets in the same commit. Still don't spend money or paid credits
   without asking.
7. **Verify before claiming.** Build (`npm run build`), look at screenshots
   (`node scripts/qa-screens.mjs`), check rendered video frames. Never report
   untested work as done.
8. After meaningful changes: update the relevant doc and add a line to
   `CHANGELOG.md`. Commit with a clear message. **Keep this file and the docs
   up to date** with every new instruction Zain gives.
9. **Zain's feedback so far** (don't repeat these mistakes): no blue/orange;
   no generic fonts; logo must be clean 3D with real depth (no cuts/overlap);
   no wasted empty space; normal cursor always; real phone/browser mockups
   that never cut content; scrolling inside screens only when the visitor
   chooses; no outdated striped-row layouts; short homepage, page-to-page site.
   Reference he likes: his own project danyaleditx.vercel.app (app-like tabs,
   highlight-tag headings, clean card grids, phone bottom tab bar).
   Round 5 (2026-12-22): dark default + light mode with auto-switching
   accessible colours; project cards must PLAY the live site (screen
   recordings, `scripts/record-site.mjs`) with name + "View case study"
   inside the card; Motion page full of motion; giant name CENTRED in the
   footer; maximum content in minimum space; Anton font rejected.
   Round 6 (2026-12-24): cartoon/mascot hero rejected (ChatGPT cartoon "fat
   face, cut body", Blender mascot "dirty") — hero now uses his REAL photo
   until he approves a mascot; stats as one clean row (no floating badges);
   no tilted/overlapping card decks; video tiles show clean poster frames
   zoomed on the website screen (no dark 9:16 frames); footer = lime
   "let's talk" panel + compact links + giant centred name.
   Round 7 (2026-12-24): Zain DOES want the mascot (not his real photo) —
   polished, full body, slim face. It must move, talk and LISTEN: voice
   command "open about" → he points up, a hand flies to that menu link and
   opens it (all of its files were deleted 2026-12-30, see the last
   mascot line below). Work
   section = sticky stacking project cards (not a 2x2 grid); disciplines =
   numbered list + big stage; videos = one big player + playlist.
   Round 8: sticky stack, tab list and video player all called OUTDATED /
   removed. Now: projects = sideways scroll gallery, disciplines = bento,
   no video section on home, no mascot in footer CTA, no glow/box behind
   the mascot. Mascot lives on every page and his arm stretches to links.
   Then (2026-12-24, later) Zain dropped the mascot entirely: use his REAL
   photo, styled like the "design engineer portfolio" reel he shared (B&W
   cut-out, giant outlined word, live Figma cursors, typing intro). Photo
   edits are done in ChatGPT (he asked for that). Free tools only.
   DARK THEME ONLY now (light theme removed on his request).
   2026-12-25: light on his photo must come from ONE side with real falloff
   (never a green outline all round); no scroll takeover and nothing that
   needs hover in the Work section (sideways gallery rejected); big words
   must be sharp vectors and drop in randomly on load.
   2026-12-26: hero has a walk-in video (`HeroWalk.tsx`). He wants it ultra
   realistic with his face 100% the same; if a clip changes his face or
   expression, don't publish it. Clips are made in Google Flow (his Chrome,
   50 free credits a day), always starting AND ending on the approved photo.
   Projects must never look like the disciplines bento: home projects are open
   "scenes" (no boxes), disciplines stay boxed cards. Phones are always full
   `PhoneFrame` mockups playing the live mobile recording, never cropped
   stills. Zain chose the project order (`order` in content JSON): keep it,
   add new projects after SwiftMEP unless he says otherwise. Home shows only
   The Florist, Perfect Food, Momentum, Taskerz (the only `featured: true`).
   Projects page: never grey blocks, always browser AND phone. Project screens
   must follow the live sites by themselves (the daily GitHub job re-records a
   changed site; never an iframe, it made the site lag). The job commits to `main`,
   so run `git pull --rebase` before pushing. Navbar always visible, links in one
   box, Download CV prominent; floating WhatsApp button stays (since 2026-12-30: filled lime icon on a dark circle with a thin lime ring).
   Contact icons are filled, not outlined. The green light
   on his photo always needs a visible source on the lit side: home = hanging tube
   that flickers with the light on him (`.hero-lamp`, `.lit`); About = lime light
   from the right wall (he rejected the tube there).
   2026-12-28: home projects section copies a travel reel he shared (title opens
   from the centre, projects flash in one by one, top and bottom halves close,
   letters shuffle into "See more projects"). This replaces the open "scenes"
   and is the one place where a sticky scroll section is wanted.
   2026-12-28: SPEED FIRST. He found the site slow and stuck. It must never lag
   on any page, also with many more videos and animations. Follow the Speed
   rules in `docs/ANIMATION_GUIDELINES.md` for everything new, and run
   `scripts/speed-check.mjs` (desktop and phone size) before publishing.
   2026-12-28: GOOGLE. He wants to be found for his services on the free
   vercel.app address (no domain purchase). Four service pages in
   `content/services.json`; new content must be SEO friendly and true (see
   UPDATE_WORKFLOW). "Services" is in every menu: new content must be easy to
   find from the menu or home page, and tell him where to look. Services has an
   arrow with a dropdown. AI Lab lives on the Motion page above the videos.
   He will add a lot more media: speed must hold, and image/video quality is
   never lowered to get it.
   2026-12-29: the hero stays alive through letters that jump, the intro text that
   retypes, the lamp and the cursors, but his FACE never repeats a movement: the walk-in
   plays once, then he stands still. Cursors: Claude, ChatGPT, video tools AND Figma all
   equally big, never behind the text box. "Now Live" comes in slowly (one project a second, from other
   sides) and replays on every visit. NEVER state a number of videos anywhere.
   Project backgrounds (`stage`) = the brand's own colour (blue and orange are fine
   THERE only). Projects page: 4 tabs at most, no search, no list view. One call to
   action per page (the footer has it). Title is "AI Designer & Developer"; the Douxl job
   uses it too (his choice). CV source is `assets/documents/cv.html`: edit it, run
   `node scripts/make-cv.mjs`, keep `content/*.json` in step. Rule cards under the AI Lab stack like stairs.
   Services page shows no project screens, so it is never confused with Projects.
   2026-12-30: PHONES matter as much as desktop. The phone hero must do everything the
   desktop one does (walk-in, cursors, typing) on ONE screen. Minimum space, maximum
   content: tight spacing, no empty areas. Check every page at 390 and 360 px. Keep the
   stats as they are (he refused more of them).
   2026-12-30 (later): every service needs its own kind of picture (design = wireframe to
   screen, website = live site, motion = real videos, AI = agents); never a website picture
   for motion or AI. Hero cursors all equal and spread out. Reload always starts at the top.
   Rules are numbered 01, 02. "Available for projects" sits by the logo. Videos in the wall
   stay one height. Every number on the site must be one he can explain from his CV.
   Cursors glide SLOWLY over the whole hero and rest here and there; they never touch each
   other and never cover text (fast ones and tiny moves in one spot were both rejected). Tools show their real logo, never a made-up letter badge if a logo exists,
   and always as an SVG vector (never a picture) in our lime on the dark tile, true to the real logo with its
   detail and depth (a simplified cartoon version was rejected), never in the brand's own colours.
   He does not use the OpenAI API: say ChatGPT, never "API".
   2026-12-31: no moment where nothing moves in an opening or between two animations: a still
   screen looks like a glitch or buffering to a new visitor. Fill the wait with real projects.
   2027-01-01: but NOT around "Now Live": no videos or project strips behind, above or below that
   title (rejected, they overlap). Moving strips only when the halves close into "See more projects".
   IMAGE EDITING: always in ChatGPT Images, never with scripts here (no
   background removal, keying, colour or face work). Steps are in the user
   skill `chatgpt-image-editing`. Start from
   `assets/originals/photos/zain-cardigan.webp`, one prompt for everything,
   and use ChatGPT's file on the site unchanged (position it with CSS only).

   LINKED FOLDERS (2026-12-26): approved videos arrive on `main` by themselves
   from `Downloads/Videos` (see UPDATE_WORKFLOW). Pull before you push.

## Commands

```bash
npm run dev                                   # local preview, http://localhost:3000
npm run build                                 # production build + type check
node scripts/capture-website.mjs <slug>       # screenshots of a project's live site
node scripts/record-site.mjs <slug>           # screen-record the live site (desktop + phone MP4)
python scripts/hero-video.py w l j out         # hero walk-in video (steps are at the top of the file)
node scripts/refresh-live.mjs [slug]          # check live sites, re-record changed ones (runs daily on GitHub)
node scripts/make-cv.mjs                      # CV: assets/documents/cv.html → the Download CV file
node scripts/import-assets.mjs                # process files dropped in assets/incoming
node scripts/validate-content.mjs             # check content JSON + media paths
node scripts/speed-check.mjs http://localhost:3100 1440 /,/work   # is scrolling smooth? (needs a production build running)
node scripts/qa-screens.mjs http://localhost:3000 --pages /,/work --widths 390,1440 --full
cd video-studio && node scripts/render.mjs <slug>   # render showcase videos (MP4)
```

Windows / Git Bash: prefix commands that take `/` paths with `MSYS_NO_PATHCONV=1`.
