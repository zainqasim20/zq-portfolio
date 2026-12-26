# Project database

One JSON file per project in `content/projects/<slug>.json`. The website reads
these at build time.

## Fields

| Field | Meaning |
|---|---|
| `slug` | URL id, must match the file name |
| `name`, `url` | Display name, live site (or `null`) |
| `industry`, `region`, `type` | Short descriptors. `region` is `null` when the CV doesn't say |
| `order`, `featured` | Sort order; `featured: true` shows it on the homepage (exactly 4, chosen by Zain) |
| `stage` | Colour behind the mockups; bright, never grey, blue or orange |
| `embed` | `true` if the site allows framing: mockups then load it live. Check `X-Frame-Options` / `frame-ancestors` first |
| `accent` | Brand colour for this project's visuals |
| `categories` | Any of: Product Design, UI/UX Design, Websites, Development, Mobile Applications, E-Commerce, AI Automation, Motion Graphics, 3D Animation, Video Editing |
| `role`, `services`, `summary`, `contribution[]` | What Zain did, from the CV. Never pad this |
| `year` | Only if known |
| `cover` | Main image. Auto-set to the desktop homepage screenshot |
| `screenshots.desktop/mobile/full` | Filled by `scripts/capture-website.mjs` |
| `videos[]` | Filled by the video studio or the importer |
| `outcomes[]` | Only verified results (numbers Zain can back up). Empty by default |
| `status` | `draft-needs-review` until Zain confirms the text, then `published` |

## Current projects (from the CV)

| # | Project | Type | Featured | Evidence |
|---|---|---|---|---|
| 1 | Perfect Food Industries | Corporate website (WordPress) | ✓ | CV: designed and developed end to end, manages SEO |
| 2 | The Florist | Luxury e-commerce, UAE | ✓ | CV: end-to-end design, occasion IA, subscriptions |
| 3 | Taskerz | Service marketplace | ✓ | CV: IA, search-to-booking, 3D/2D ads |
| 4 | Safer Driver | Chauffeur booking, Dubai | ✓ | CV: mobile-first booking, 12–14 s ads |
| 5 | Safe Driver UAE | Chauffeur booking | | CV: booking flow, ads |
| 6 | Hadir 247 | Video campaign, Saudi | ✓ | CV: explainers, 3D campaign |
| 7 | Danyal Editx | Video series | | CV: explainer series, kinetic type |
| 8 | GoZowo | Heavy-vehicle booking | ✓ | CV: requester/operator journeys |
| 9 | Korric | Riding gear e-commerce | | CV: discovery, merchandising tests |
| 10 | BikeBox | Riding gear e-commerce | | CV (with Korric) |
| 11 | Apex Skyline | Corporate website, UAE | | CV: page architecture, enquiry flows |
| 12 | SwiftMEP | Corporate website, UAE | | CV (with Apex Skyline) |
| 13 | NOW Mobile | Responsive web UI, UK | ✓ | CV: NOW Software role |
| 14 | Personal Brand Content | TikTok editing | | CV |
| 15 | AI Agents & Automation | AI workflow system | ✓ | CV |

All are `draft-needs-review` until Zain confirms the wording.
