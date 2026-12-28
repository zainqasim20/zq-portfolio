> Zain (2026-12-24): always push finished, verified changes straight to `main` — no need to ask.

# Deployment

**Host:** Vercel (free Hobby plan) connected to a GitHub repository.

- GitHub: `zainqasim20/zq-portfolio` (branch `main`). Created public; switch to
  private in GitHub → Settings → General → Danger zone if preferred (Vercel
  Hobby works with private repos).
- Vercel project: `zainqasim` in team `zain6400qasim-1615's projects` →
  expected URL `https://zainqasim.vercel.app` (set `NEXT_PUBLIC_SITE_URL` if the
  final URL differs).
Every push to `main` deploys automatically; other branches get preview URLs.

## First-time setup

1. Create a GitHub repository (private is fine) and push this folder:
   ```bash
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
2. In Vercel: **Add New → Project → Import** the repository. Framework is
   detected as Next.js. No build settings to change.
3. Environment variables (Vercel → Project → Settings → Environment Variables):
   | Name | Value | Needed? |
   |---|---|---|
   | `NEXT_PUBLIC_SITE_URL` | the final URL, e.g. `https://zainqasim.vercel.app` | Yes (SEO, sitemap) |
   | `RESEND_API_KEY` | from resend.com | Optional: contact form email |
   | `CONTACT_TO_EMAIL` | `zain6400qasim@gmail.com` | Optional (default) |
   | `CONTACT_FROM_EMAIL` | e.g. `Portfolio <hello@yourdomain.com>` | After verifying a domain in Resend |
4. Custom domain (optional): Vercel → Domains → add, then update DNS at the registrar.

## Day-to-day

```bash
npm run build                 # must pass before pushing
git add -A && git commit -m "..."
git push                      # Vercel builds and deploys
```

Only push when Zain says to publish. Previews: push to a branch and use the
preview URL Vercel posts.

## Google Search Console

Property `https://zainqasim.vercel.app/` in Zain's Google account (URL prefix,
2026-12-28). `public/google8521e7cf0a022f04.html` proves ownership: never delete
it. If the address changes, add the new one there and submit its sitemap.

## What gets deployed

The Next.js app and `public/` (including optimised videos). Not deployed:
`video-studio/` (ignored by Vercel via `.vercelignore`), `assets/originals`,
render masters, QA output.

## Rollback

Vercel → Deployments → pick a previous one → **Promote to Production**.
Or `git revert <commit>` and push.
