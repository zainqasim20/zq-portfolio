# Video production

The `video-studio/` folder is a separate Remotion project (React → MP4). It
never ships to website visitors.

## What can be made locally (free)

| Video type | How |
|---|---|
| Website showcase (intro → 3D-tilted homepage scroll → inner pages → desktop-to-phone → ZQ outro) | `WebsiteShowcase` template, from live-site screenshots |
| Vertical reels 9:16, square 1:1 | Same template, `--formats 9x16,1x1` |
| Kinetic typography, motion graphics, UI animation, AI workflow diagrams | New compositions in `src/compositions` (React + SVG) |
| Showreel from existing clips | Cut client videos with `<OffthreadVideo>` once they're imported |
| Sound | Royalty-free kit synthesized by `scripts/make-audio.mjs` (pad + whoosh) |

## What needs outside tools

- Photoreal AI video (Sora, Veo, Runway, Kling): paid, needs Zain's account and
  explicit permission before spending credits.
- AI images: Zain's ChatGPT Plus app on this PC can be used when he's at the
  desktop (it needs screen control).
- Licensed music: Zain to provide tracks; otherwise the synthesized bed is used.

## Render a project showcase

```bash
cd video-studio
node scripts/render.mjs <slug>                     # 16:9 + 9:16
node scripts/render.mjs <slug> --formats 1x1       # square
node scripts/render.mjs <slug> --stills            # 6 check frames only (fast)
node scripts/render.mjs --all                      # every project with screenshots
```

Per video it produces:

| File | Where | Spec |
|---|---|---|
| Master | `video-studio/renders/<id>.mp4` (not in git) | H.264 CRF 17, 1920×1080 or 1080×1920, 30 fps, AAC 192k |
| Website playback | `public/media/videos/<slug>/<id>.mp4` | H.264 CRF 24, 1280 wide (720 for vertical), faststart |
| Hover preview | `…/<id>-preview.mp4` | 6 s, muted, 640/360 wide |
| Poster | `…/<id>.jpg` | frame at 5.5 s |

It then writes `content/videos/<id>.json` (`kind: "portfolio-showcase"`) and adds
the video to the project JSON, so it appears on `/motion` and the case study.

Captions, colours and order live in `video-studio/configurations/<slug>.json`.
Edit that file and re-render; the script keeps your edits.

## Quality rules (from the Remotion skill)

No linear easing; entrances combine opacity + movement + scale; stagger;
exits faster than entrances; background mesh → content → grade → grain/vignette;
anything on screen > 2 s breathes. **Always check stills before a full render.**

## Labelling

Every studio-made video says "Portfolio showcase" in the intro and outro and is
stored as `portfolio-showcase`. Never present it as an original client ad.
