# Changelog

## 2027-01-01 — "Now Live" stands alone
- Home projects: removed the two strips of moving projects above and below "Now Live". The title now grows slowly by itself and the first project follows 0.3 s sooner. Moving projects appear only when the screen closes into "See more projects".

## 2027-01-01 — Certificates open the official proof
- About page and CV: Claude Code 101 and Claude 101 link to their public Anthropic certificate pages (verify.skilljar.com). New certificate: put its link in `url` in `content/education.json` and in `cv.html`.

## 2027-01-01 — Claude Duet added to the tools
- Home: Claude Duet has its own cursor in the hero ("managing": it is a proactive agent that keeps the day and the tasks moving), same size as the others. On phones, where only five fit, it takes the place of Next.js.
- Tools (About page and CV): Claude Duet added after Claude Code, with its official logo as an SVG in our lime. The tools grid is 8 across on wide screens (4 on tablets), so the eight AI tools fill their row.

## 2026-12-31 — No pause after "Now Live"
- Home projects: two film strips of real projects run past above and below "Now Live" while it is read, and the first project comes 0.4 s sooner, so the screen never stands still. The opening also starts a little earlier while scrolling in.

## 2026-12-30 — Folder clean-up
- Checked every file against the live site. Removed what was rejected or replaced: the mascot scripts and Blender files (mascot dropped 2026-12-24) and the one-off `seed-projects` script. Nothing the site uses was touched; the scripts can be restored from git (0b47691).

## 2026-12-30 — Clearer services, new AI diagram, calmer hero
- Home: all nine cursors are the same size (Next.js too) and spread out so they never overlap. "Available for projects" is a pill next to the logo (on phones beside the headline). "Now Live" stays readable for about a second, then disappears as the first project comes in.
- Services menu: every service has its own picture of what you get: design = wireframe to screen, website = a live site, motion = three real videos, AI = a task going through an agent. The Motion card on Home plays a 3D video, not a website.
- Motion page: the node diagram is now a small film of one job (brief, split, create, check, decide, live). Rules are 01 to 04. "What I use" removed. All videos in a row share one height.
- Reloading any page starts at the top; the back button still keeps the place.
- WhatsApp button: lime icon on a dark circle with a thin lime ring.
- Home cursors glide slowly across the whole hero, rest here and there and never touch each other. The small "Satoshi · 18" tag under the typing box is gone. CapCut and ChatGPT show their real logos. The "OpenAI API" cursor and tool are gone (he uses ChatGPT, not the API).
- "OpenAI agents" now says "ChatGPT agents" in the CV and on every page.
- Tools (About page and CV): FigJam and Framer removed; Perplexity, Gemini, Google Flow, Blender and GitHub added; VideoCraft corrected to FilmCraft with its owl logo as a detailed SVG in our lime. Logos are a little bigger.
- CV and Douxl job: "10+ features" and "4+ products" removed (he cannot list them); Apex Skyline has its own line as real estate.
- About numbers: "Features shipped" and "Products on one design system" replaced by "8+ Industries" and "0 Handoffs". Apex Skyline is now listed as real estate, as on its own website.

## 2026-12-30 — Phone version tightened
- Home on phones: walk-in, falling letters, cursors, headline, typing box and buttons all fit on the first screen, like desktop. The typing box no longer changes height.
- Projects on phones: one big project, then two small ones (page almost half as long). Footer, services, about, contact, case studies and the Motion page are much shorter with nothing removed; long job lists open with "Show all points".
- The AI Lab diagram stands upright on phones, so all of it is visible without sideways scrolling.
- Contact page: no second "Have a project?" panel under the form.

## 2026-12-29 — New CV, calmer hero
- CV rebuilt in the same look from an editable file (`assets/documents/cv.html`, `scripts/make-cv.mjs`): title and Douxl job are "AI Designer & Developer", the number of videos is gone. Every Download CV button gives this file.
- Hero: the walk-in plays once and his face no longer repeats the turn; letters still jump. Figma's cursor is as big as the others and no cursor goes behind the text box or headline.

## 2026-12-29 — Hero stays alive, slower Now Live, brand colours, simpler pages
- Hero: Zain looks up again every few seconds while letters jump out and drop back (same approved clip, no new video). The intro box types three sentences in turn. AI and video tools are the big cursors, Figma is small; none crosses his face or the text.
- Now Live: one project a second, each from the other side, and it plays again on every visit, also when scrolling back up. Sites in the moving rows stop and pop up under the mouse and open their project.
- Services menu is a panel with icons, one line each and real work. Services page has no project screens any more, so it can't be confused with Projects.
- Project backgrounds use each brand's own colour (GoZowo and Apex blue, Taskerz and SwiftMEP orange, ZQ lime).
- Projects page: four tabs, no search, no list view.
- Motion page: rule cards stack like stairs again, videos are a wall that plays by itself, the second call to action is gone.
- No number of videos anywhere (hero, About, services, tabs, player). Title is now AI Designer & Developer (Zain's choice). WhatsApp button in brand lime. Footer name loses its outline where it fills.

## 2026-12-28 — AI Lab inside Motion, Services dropdown, faster media
- AI Lab moved to the Motion page, above the videos (old /ai-lab links forward there), and left the menus.
- Services has an arrow that lists all four service pages, in the navbar and the phone menu.
- Speed: images and videos are kept by the browser for a year and refresh by themselves when a file changes (before: downloaded again every day). Far fewer image conversions on Vercel. The home projects section no longer prepares all its pictures at once. Same quality.

## 2026-12-28 — Services in the menu
- Zain did not notice the new service pages, so "Services" is now in the navbar, the phone menu and the phone tab bar.
- New Services page: four cards with real work playing on top, each opens its service page.

## 2026-12-28 — Service pages for Google
- Zain wants people searching for his services to find him, on the free vercel.app address.
- Four new pages: UI/UX & Product Design, Website Design & Development, Motion Graphics & Video, AI Agents & Automation. Real projects, what you get, process, questions (`content/services.json`).
- Linked from the home disciplines (the cards open them), the footer and matching case studies. Service and breadcrumb data for Google.
- Clearer Google titles on Projects, Motion, AI Lab, About and Contact. The sitemap no longer says every page changed at each build.

## 2026-12-28 — Speed: smooth on every page
- Zain: the site is slow, lags and gets stuck. Same design, new loading.
- One manager for all looping clips (`src/lib/player.ts`): 4 play at once (2 on phones, before up to 12), none start while scrolling, far ones are unloaded.
- Whole websites are no longer loaded inside the mockups (`embed` removed). ZQ Portfolio, Momentum and Danyal Editx now play recordings, refreshed daily when the site changes.
- Light pictures behind the clips instead of full-size screenshots; media stays in the visitor's browser for a day.
- Off-screen animations pause; blur removed from reveals, the header shade and the phone tab bar; hero cursors glide without JavaScript.
- Motion page tested with 202 videos.

## 2026-12-28 — New video: Agents draft. I decide.
- Website-theme version published on the Motion page (Motion Graphics, Ads & Explainers).

## 2026-12-28 — Home projects cut like a reel
- Zain shared a travel reel. "Work that shipped, for real brands." is now "Now Live": the title opens from the centre to both sides, the four projects flash in behind it one by one (full height, live site on each phone), and the title flashes out.
- Next scroll: one half comes from the top, one from the bottom, they close over the projects, and letters shuffle into "See more projects" (opens /work), between two moving rows of the other projects.
- Works both ways, on phones too (2 x 2); plain static version for reduced motion. The old open scenes were removed.

## 2026-12-26 — WhatsApp button
- Filled white icon, black ring removed.
- About heading: "bring it to life." on one line.
- Tilted lime tags: the glow follows the tilt on every page (the line mask opens after the reveal).
- Contact: several project types can be ticked, more room around the budget arrow, filled icons on the contact cards.

## 2026-12-26 — Motion page: fewer tabs, size switch
- Zain: too many tabs. Now All, Motion Graphics, 3D Animation, Ads & Explainers, Video Editing.
- New size switch beside them: All sizes, Vertical 9:16, Wide 16:9. It works together with the open tab.

## 2026-12-26 — Motion page: tabs by kind of video
- Tabs: All, Motion Graphics, 3D, 2D, Kinetic Typography, Logo Animation, Explainers, Ads & Promos, Reels & Shorts, Product & App, Video Editing (`content/motion-tabs.json`). A video can be in several; each tab has its own link. Empty tabs say new videos are coming, with a small drawing.
- Website walkthroughs taken off Motion (Zain: videos and motion graphics only). They now play on their project page, where their links did not open before. The AI workflow animation is off too: it was never uploaded and showed the old logo.

## 2026-12-26 — Broken videos hidden
- Six showcase videos (AI workflow, GoZowo, Momentum x2, NOW Mobile x2) were listed but their files were never uploaded. Videos without files are now hidden until the files exist. They still carry the old 3D logo, so they wait for a re-render.

## 2026-12-26 — Live-linked projects, navbar, WhatsApp, About and AI Lab fixes
- Project screens are linked to the live sites. Sites that allow it (`embed: true`: ZQ Portfolio, Momentum, Danyal Editx) load for real inside the mockups; the others forbid framing, so `.github/workflows/refresh-live.yml` checks them daily and re-records any that changed (`scripts/refresh-live.mjs`).
- Projects page: bright colour per project (`stage` in JSON, no grey), browser and phone on every website project.
- Navbar never hides: logo left, links in one frosted-glass box in the middle, lime Download CV right. Local time moved to the footer.
- Floating WhatsApp button (white icon on green) on every page.
- About: tool logos all lime on dark tiles; the experience line fills with a lime gradient on scroll and empties on the way up.
- AI Lab diagram: no more jerky scrolling, jumping card or disappearing lines on hover.
- Footer name fills with lime. Hero: a hanging tube light shows where the green light on Zain comes from; it flickers now and then and the light on him dims and returns with it (CSS only, photo file unchanged, off for reduced motion). About photo: lime light from the right wall.
## 2026-12-26 — Video player fixed
- Motion: the player opened far down the page and under the header, so videos could be heard but not seen. It now covers the screen (`Theatre.tsx` renders on the body).

## 2026-12-26 — New ZQ logo, Videos folder linked
- Zain's chosen logo (Z linked through a lime Q ring) in the header instead of the "Zain Qasim." text, on About, the 404 page, the share image and the browser and phone icons. Old logo files and scripts removed.
- Videos approved in `Downloads/Videos` now go live on Motion by themselves. First one: the ZQ Assists Reel.

## 2026-12-26 — Projects shown differently from the disciplines, new order
- Home projects are no longer boxed cards (they looked the same as "What I do"). Each project is an open scene: a brand-coloured block running off the page edge, live browser + live phone on it, big name beside it, sides alternating.
- Projects page redesigned: large tiles in the brand colour with the live site playing by itself in full phone and browser mockups (the old phone was a cropped still picture). Filters wrap instead of being cut off.
- Order set by Zain: The Florist, Safer Driver, GoZowo, Perfect Food (4th), Danyal Editx, Korric, Momentum, Taskerz, Safe Driver UAE, Hadir 247, Apex Skyline, SwiftMEP, then the rest. Home shows four chosen by Zain: The Florist, Perfect Food, Momentum, Taskerz.
- Blue and orange brands get a graphite block (`lib/stage-color.ts`).

## 2026-12-26 — Zain walks into the hero
- On page load he walks in from the left, puts his hands in his pockets, turns to the "P" as it lands, follows the other letters across, then looks at the visitor. About 7 seconds, once per page load.
- Two Google Flow clips (free daily credits, AI-made from `zain-v7.png`). Both end on the real photo, so the face stays anchored and the still photo takes over invisibly. `scripts/hero-video.py` removes the blue and joins them into `public/media/hero/zain-walk.mp4` (0.65 MB).
- `HeroWalk.tsx` plays it with transparency in every browser (WebGL). Reduced motion, data saver, slow network or no autoplay: the photo and letters show as before.

## 2026-12-25 — Hero photo fully made in ChatGPT
- Zain: all image editing must be done in ChatGPT, never by Claude. New photo made there in one edit from his cardigan original, including the transparent background: full hair (it was sliced flat before) and clean edges. File used unchanged (`public/media/profile/zain-v7.png`); round photos are the same file zoomed with CSS (`components/Avatar.tsx`).
- Removed `scripts/portrait-key.mjs` and `scripts/real-face.py`.

## 2026-12-25 — Hero photo redone from the original, real face restored
- Repeated ChatGPT edits had changed Zain's face. Started again from his cardigan photo with ONE edit (black blazer and trousers, white tee, hands in pockets, lime light from the right), then `scripts/real-face.py` lines up and blends his original face pixels back in. `scripts/portrait-key.mjs` makes the black-and-white cut-out and keeps only the lime light in colour.

## 2026-12-25 — One-sided light, sharp dropping letters, calmer Work section
- Hero photo relit in ChatGPT: the green outline is gone; one lime light from behind on the RIGHT with real falloff, left side neutral (`scripts/portrait-key.mjs` also enforces this). Background glow moved to the same side.
- PORTFOLIO / MOTION drawn as vector letters (`scripts/word-paths.py` → `word-paths.ts`) so they stay sharp; film grain now sits behind the content.
- On every load the letters drop in randomly, half from above and half from below, with spin and bounce.
- Work section: sideways scroll gallery removed (Zain: frustrating). One lead project + three side by side, everything visible without hover.

## 2026-12-24 — Dark only, black suit photo, scroll-filled footer name
- Light theme removed (Zain: dark only; lighter site). Theme toggle deleted; header now shows Lahore local time.
- Hero photo: matching black blazer + black relaxed trousers (ChatGPT), cut-out now centred on his head (`scripts/portrait-key.mjs`), avatar too.
- Hero cursors: React/Framer out; Photoshop, Illustrator, CapCut in.
- Disciplines order: 01 Product & UX, 02 Website, 03 Motion & Video, 04 AI Agents.
- Footer: giant ZAIN QASIM fills left-to-right as you scroll to the end (`FootName.tsx`); "Local time" column replaced by "Currently" (role from the CV).
- Motion page: MOTION uses the same outlined word as PORTFOLIO (`components/motion/OutlineWord.tsx`), letters rise in and light up in their own colour on hover.
- Toolkit: app-icon style tiles for tools without a free logo.

## 2026-12-24 — Smart-casual hero photo, letter hover, About logos
- Hero photo re-edited in ChatGPT: open charcoal blazer over a white tee, relaxed light-grey chinos, both hands in pockets (face unchanged) → `public/media/profile/zain-hero.webp`.
- PORTFOLIO letters: hover makes each letter hop up and light up in its own colour (lime, parrot green, purple, pink, yellow, mint, coral, orchid; no blue/orange).
- About: toolkit is now a grid of logo tiles (Simple Icons; letter badges for brands it doesn't carry), education card with the University of Agriculture Faisalabad emblem, certification cards with the Claude/Anthropic marks.
- Removed the "6→3 booking flow screens" number tile (Zain found it confusing; the line stays in his Douxl experience from the CV).

## 2026-12-24 — Real-photo hero (after Zain's "design engineer portfolio" reel)
- Zain dropped the mascot ("keep me real"). Mascot, 3D stage, pose images and three.js removed from the site (sources stay in scripts/; restore from git ee41ad6 if ever needed).
- New photo (cream cardigan) restyled in ChatGPT: background removed, black-and-white studio light, thin lime rim light; keyed by `scripts/portrait-key.mjs` → `public/media/profile/zain-cutout.webp` + `zain-avatar.webp`.
- Hero: giant outlined PORTFOLIO word (letters fill in one by one, P solid), his cut-out in front, Figma-style live cursors with tool names drifting around, "I design it. I build it. I ship it." bottom-left, self-typing intro in a selection box bottom-right, faint grid + lime glow. Numbers row below.

## 2026-12-24 — Real 3D mascot, built in Blender
- Zain wanted a real 3D mascot that walks and reaches, free with no limits. Online image-to-3D tools (Meshy, Tripo) lock downloads behind paid plans, so the model is now built locally in Blender.
- Pipeline: ChatGPT A-pose picture → `scripts/mascot3d-mask.mjs` (cut-out) → `scripts/blender/mascot3d_build.py` (outline inflated into a rounded 3D body, picture as texture, humanoid skeleton from `scripts/blender/mascot_landmarks.json`, per-body-part weights, arms/legs cut free) → `public/media/mascot3d/zain.glb`.
- Site: `components/mascot/stage3d.ts` (three.js, one transparent full-window canvas). He breathes, turns toward the mouse, waves, talks, listens, WALKS between the hero and the corner dock, and when opening a page his real arm turns to the menu link and the bones stretch until the finger taps it. Falls back to the pose pictures without WebGL or with reduced motion.

## 2026-12-24 — Round 8: mascot everywhere, stretchy arm, new sections
- Mascot is one site-wide character (layout): big in the homepage hero (no box, no glow), docks in the bottom-right corner on scroll and on every other page; tap him for a page menu + mic.
- Opening a page: his arm stretches like rubber from his wrist to the menu link, taps it, snaps back ("reach" pose = pointing pose without the hand).
- Projects: sideways scroll-driven gallery of full-bleed live sites (swipe on phones). Disciplines: bento grid + tools strip.
- Removed the video section from the homepage and the mascot from the footer CTA (footer back to the approved version).

## 2026-12-24 — Round 7: talking 3D mascot, new sections
- New mascot made in ChatGPT Images from Zain's photo: polished 3D character, full body, slim face, black blazer + lime pocket square. Five matching poses (standing, waving, pointing, talking, listening), cut out and lined up by the feet (`scripts/mascot-key.mjs`).
- Hero mascot breathes, tilts in 3D toward the mouse, waves hello, and listens: "Talk to me" uses the browser's speech recognition (Chrome/Edge); say "open about / projects / motion / AI lab / contact" (or "dark/light mode") and he points up, a lime hand flies to the menu link, taps it and the page opens. Quick chips do the same without voice.
- Projects: sticky stacking cards — each project a wide card that pins and the next slides over it.
- Disciplines: numbered list + one big stage with each discipline's real visual; auto-advances.
- Video studio: one big player showing each showcase video in full + a playlist.
- Footer: the waving mascot stands on the "Let's talk" panel.

## 2026-12-24 — Round 6: hero, services, videos, footer redone
- Zain rejected the cartoon hero and the stat badges. Hero now shows his real photo in a tall card with a spinning "available" badge; the numbers sit in one clean 4-column row (2x2 on phones).
- Services: four straight, equal cards with a visual stage on top (no tilted deck).
- Video studio: compact bento of widescreen showcases (1 big + 4 small), clean poster frames zoomed on the website screen, clip plays on hover; labels under the image.
- Footer: big lime "Have a project? Let's talk." panel, one compact row of links + local time, giant centred name.
- Removed the cartoon image files and the old sideways video reel.

## 2026-12-22 — New hero with Zain's cartoon
- Removed the 3D ZQ logo (header shows a "Zain Qasim." wordmark until Zain's new logo).
- Blender mascot tried and rejected by Zain; removed (files, three.js).
- New hero: intro text left; Pixar-style cartoon of Zain (made in ChatGPT from his photo) breaking out of a lime card on the right, with the stats as floating glass badges (a 4-up row on phones).

## 2026-12-22 — Round 5: award-level pass
- Research by two parallel agents (award-winning portfolios, motion sites).
- New fonts: Clash Display + Satoshi (Fontshare, self-hosted). Anton removed.
- Light + dark themes (dark default), toggle with circle reveal; lime text turns olive in light mode for AA contrast.
- Hero: giant centred name with the character in front (3D ZQ logo until the cartoon arrives), frosted stats card, spinning disciplines ring.
- Project cards play screen recordings of the LIVE sites (new scripts/record-site.mjs), name + "View case study" inside the card.
- Services: fanned deck of cards that spread on hover. Videos: mixed-shape sideways reel.
- Motion page rebuilt: floating shapes, kinetic letters, showreel that grows on scroll, opposite marquees, masonry tiles flying in from alternating sides.
- About stats as a bento; footer with CTA, local time and the giant name centred.

## 2026-12-21 — Danyal EditX style
- Anton headings in caps with tilted lime tag accents; Manrope body.
- Header tabs with lime underline; app-style bottom tab bar on phones.
- Projects page: one-row filter chips and badge cards.

## 2026-12-21 — Round 3 feedback
- Zain's photo (cinematic grade) on About, Contact and the homepage contact block; original kept in assets/originals/photos.
- Device screens no longer trap page scrolling: "Scroll this site" turns inner scrolling on, "Done"/tap outside turns it off.
- Services: bento grid with real visuals (phone screens, live site, agent network, playing video).
- Videos: big player + thumbnails (hover/tap to switch), one video per brand.
- AI Lab principles as stacking cards; About experience as a timeline; Contact info as icon cards.
- Section buttons aligned right; "View case study" button labelled and animated.
- Service cards split into text + checklist and a large visual (no empty space).
- Cleanup: removed duplicate screenshots (assets/screenshots now keeps only meta.json), QA shots, render masters, unused three.js libraries. New rule in CLAUDE.md: keep the folder lean.

## 2026-12-21 — Redesign v3 (Zain's feedback round 2)
- New palette: true black + warm white + one lime accent (no more blue/violet/coral).
- New fonts: Unbounded (headings) + Space Grotesk (text).
- New logo: ZQ in Unbounded, real 3D (Blender render + live WebGL hero logo).
- Shorter homepage; stats moved into the hero; old sections moved to their own pages.
- Tighter spacing everywhere; smoother blur-in reveals.
- Screenshots recaptured: desktop at 2×, phones at a true 390×844 screen at 3×; images served at quality 90.
- Video studio rebranded to match.
- Later: logo v4 (clean merged outlines, no cuts, gap between letters, deeper 3D); hero uses the Blender render with mouse tilt. Normal cursor restored (label only on hover). Realistic iPhone/Safari mockups that scroll inside. Video strip: three different brands + hover zoom.

## 2026-12-21 — First build

- Next.js 16 site with all routes: home, work archive, 15 case studies, motion
  gallery, AI Lab, about, contact, 404.
- ZQ identity: SVG monogram, favicon, OG image, and a real-time 3D sculpture
  that changes with scroll (ZQ → design layers → code → AI nodes → film frames → ZQ).
- Content system: everything in `content/*.json`, seeded from the CV.
- Screenshot automation for all 13 live project sites (desktop, mobile,
  full page, inner pages, brand colours).
- Smooth scrolling (Lenis, desktop wheel only), CSS-driven reveals, magnetic
  buttons, contextual cursor, reduced-motion support.
- Contact form with validation and honest fallback (email app) until Resend is configured.
- SEO: per-page metadata, sitemap, robots, Person + CreativeWork JSON-LD.
- Video studio (Remotion): website-showcase template in 16:9 / 9:16 / 1:1,
  synthesized sound kit, render → optimise → register pipeline.
- Media importer, content validator, QA screenshot script.
- Project documentation in `docs/`.
- Performance: 3D measured at 48–61 fps on Intel UHD 620; renders only when visible.

## 2026-12-21 — Performance and accessibility pass

- Removed GSAP (unused weight); Lenis now loads only on mouse-wheel devices.
- 3D sculpture loads on first interaction (or after 6 s) and only on capable
  desktops; phones get an animated drawn-on SVG monogram.
- Hero headlines animate with pure CSS from first paint (no JS wait).
- Label colour lifted to #858A93 for AA contrast.
- Lighthouse (local production build, Lighthouse 12):
  desktop home 84 / work 94; mobile home 74 / work 80;
  accessibility 100, best practices 100, SEO 100 on all tested pages; CLS 0.
  Mobile performance is still below the 90 target (React hydration under the
  4× CPU throttle is the main cost).

## 2026-12-21 — Redesign v2 (Zain's feedback: "too plain, logo and font")

- New ZQ logo (Z over a gradient Q ring with coral tail) across site, favicon,
  3D sculpture and video studio.
- New type: Bricolage Grotesque + Instrument Serif italic + Manrope + JetBrains Mono.
- Colour system: blue / violet / coral gradient trio, cream paper section.
- Homepage: colour aurora, rotating "I …" line, gradient marquee band, live
  "Now playing" video strip, colour-coded capability cards, paper numbers section.
- Added projects: Momentum Logistics (dark concept, momentum-concept.vercel.app)
  and this portfolio itself.
- Live at https://zainqasim.vercel.app (Vercel, auto-deploys from GitHub `main`).
