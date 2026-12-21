# Zain Qasim — Portfolio

Personal portfolio of Zain Qasim, AI Product Designer & Developer.
Next.js 16 · React 19 · TypeScript · Tailwind 4 · three.js / React Three Fiber · GSAP + Lenis · Remotion video studio.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm start          # serve the production build
```

Video studio (separate install):

```bash
cd video-studio
npm install
npm run studio                       # visual editor
node scripts/render.mjs the-florist  # render MP4s
```

## Folder map

| Path | What |
|---|---|
| `content/` | All site content as JSON: profile, experience, education, capabilities, `projects/`, `videos/` |
| `src/app/` | Routes: `/`, `/work`, `/work/[slug]`, `/motion`, `/ai-lab`, `/about`, `/contact`, `/api/contact` |
| `src/components/` | UI: `three/` (3D ZQ scene), `home/`, `work/`, `media/`, `ai/`, `motion/`, `layout/` |
| `public/media/` | Web-ready screenshots and videos |
| `assets/` | Working files: `incoming/` (drop new files here), `originals/`, `screenshots/` (+ brand metadata) |
| `scripts/` | `capture-website`, `import-assets`, `validate-content`, `qa-screens`, `seed-projects` |
| `video-studio/` | Remotion project: templates, configurations, renders |
| `docs/` | Project memory: context, design system, animation rules, workflows, deployment |

Start with [`CLAUDE.md`](CLAUDE.md) and [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md).

## Environment

Copy `.env.example` to `.env.local`. Every variable is optional for local work.
