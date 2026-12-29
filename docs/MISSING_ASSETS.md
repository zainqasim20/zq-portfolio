# Missing assets

What would make the portfolio stronger, and what's blocked without it.
Drop files into `assets/incoming/` and run `node scripts/import-assets.mjs`.

## High impact

| Need | Why | Status |
|---|---|---|
| Existing client videos: Taskerz, Safer Driver, Safe Driver UAE ads; Hadir 247 explainers + 3D campaign; Danyal Editx series; TikTok edits | The Motion page and showreel need real work. Zain made more videos for clients (never state how many) | **Missing** |
| Behance project links or exports | Behance blocks automated access, so its projects couldn't be read | **Missing** |
| Figma files, wireframes, user flows for any project | Case studies currently only show final screens + what the CV says | **Missing** |
| Which projects Zain can show publicly (any NDAs?) | All 13 live sites are shown | **Needs confirmation** |
| Confirmation of project wording | All project files are `draft-needs-review` | **Needs review** |

## Nice to have

| Need | Fallback in place |
|---|---|
| Professional portrait | Typographic ZQ card on About |
| Project years | Years are hidden |
| Verified outcomes / metrics per project | Outcomes section hidden |
| Licensed music | Synthesized royalty-free sound bed |
| Resend API key (contact form email delivery) | Form opens the visitor's email app |
| Custom domain | Vercel subdomain |
| Client logos (SVG) | Project names in type |

## Known asset issues

- Some live sites show cookie/WhatsApp widgets; the capture script hides them
  with CSS, but check screenshots after recapturing.
- Live sites may have changed since Zain worked on them; case studies say so.
