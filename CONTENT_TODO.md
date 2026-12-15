# CONTENT_TODO: facts to confirm before launch

Every `TODO(CONFIRM)` on the site, by page. In dev and preview builds each shows as a dashed amber box; builds with `HIDE_TODOS=true` remove them (set that in Vercel only at cutover). Hiding a box doesn't fill the gap. Confirm or cut each item before DNS cutover. `npm run check:content` fails if a source file with a TODO isn't listed here.

## Sitewide (src/components/Footer.astro, Logo.astro, layouts/Base.astro, public/)
- [ ] **Public mailing address.** Current Wix site lists N County Hwy 393, Santa Rosa Beach, FL 32459. Keep it public? (Footer.astro)
- [ ] **Legal entity** for the copyright line "© 2026 TownOracle.ai. A Good Combinator venture." (Footer.astro)
- [ ] **Logo.** Keep the existing Wix logo, or adopt the new map-pin/tree-ring mark + Fraunces wordmark? Swap the SVG in `src/components/Logo.astro` and `public/favicon.svg`. (Logo.astro)
- [ ] **Good Combinator badge.** `public/gc_icon_badge.svg` is a PLACEHOLDER ("GC" square). Drop in the supplied `gc_icon_badge.svg`.
- [ ] **Organization JSON-LD `parentOrganization`.** Currently "Good Combinator", https://goodcombinator.ai. Confirm legal name. (layouts/Base.astro)

## Home `/` (src/pages/index.astro)
- [ ] Save Our Bay launch status (launched, in testing, or planned) and date.

## How it works `/how-it-works` (src/pages/how-it-works.astro)
- [ ] Traffic counts: integrated today or planned?
- [ ] Utility and stormwater assets: integrated today or planned?
- [ ] Rainfall: integrated today or planned?
- [ ] Tide and surge: integrated today or planned?
- [ ] Permits: integrated today or planned?
- [ ] TownOracle GPT (https://chatgpt.com/g/g-fsp7GQUFz-townoracle-ai-gpt) is live and public. Automated check was inconclusive (ChatGPT serves bots an empty page); click-test while signed out.

## Solutions: government `/solutions/government` (src/pages/solutions/government.astro)
- [ ] Chapter 119, F.S. public-records wording, reviewed by counsel.
- [ ] 90-day pilot scope: deliverables, number of focus areas, data sources included, staff time required.
- [ ] Pilot price.

## Projects `/projects` (src/pages/projects/index.astro)
- [ ] Any confirmed upcoming pilots (community, focus area, start date), or leave the note as is.

## Save Our Bay `/projects/save-our-bay` (src/pages/projects/save-our-bay.astro)
- [ ] **Scope of the case study.** saveourbay.net (checked 2026-12-15) is a Good Samaritan Institute site with PFAS test results from catfish at a Santa Rosa Beach stormwater outfall. It doesn't describe the reporting app or mention TownOracle. Is the case study about the app, the PFAS testing, or both? Link saveourbay.net or not?
- [ ] Launch date.
- [ ] Results: users, reports, outcomes, each with date and source.

## About `/about` (src/pages/about.astro)
- [ ] Approve or edit the **draft bio** now shown in the TODO box (drafted from your GBA member profile and your own description; nothing published until you approve).

## Contact `/contact` (src/pages/contact.astro)
- [ ] Reply-time promise (draft says "within two business days").
- [ ] Turnstile keys: set `PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in Vercel (box disappears once the site key is set). Also set `CONTACT_WEBHOOK_URL`; until then the form answers "Form not connected yet."

## Privacy `/privacy` (src/pages/privacy.astro), page is labeled "Draft, pending legal review"
- [ ] Effective date.
- [ ] Legal entity that operates TownOracle.
- [ ] Location generalization radius or method on public maps.
- [ ] Moderation process: reviewed before or after publication, and by whom.
- [ ] Retention periods: contact messages, reports, photos, precise locations.
- [ ] Contact-form webhook destination (service name).
- [ ] Public-records wording (Chapter 119, F.S.), reviewed by counsel.
- [ ] Privacy contact method and response time.

## Responsible AI `/responsible-ai` (src/pages/responsible-ai.astro)
- [ ] Counsel and board review of the page.
- [ ] Forecast validation method: metrics, cadence, where results are published.

## Verified 2026-12-15 (no action needed)
- YouTube `Z8FW8J27lAg` exists: "Building Intelligence, One Block at a Time | Good Combinator", channel Good Combinator.
- https://goodcombinator.ai/videos/building-intelligence-one-block-at-a-time loads, 2:40, English captions, voice-clone note matches.
- https://goodcombinator.ai/govtech loads and already lists TownOracle in its GovTech cluster.
- No Good Combinator icon/badge file is published on goodcombinator.ai, so the badge stays a placeholder until you send `gc_icon_badge.svg`.
- DNS for townoracle.ai is at Wix; MX forwards email via Namecheap. See `docs/CUTOVER_RUNBOOK.md`.

## Wording added by the builder (not TODOs, but please approve)
- About: "Every season brings more visitors, more building, and more pressure on roads, stormwater systems, and water quality."
- Save Our Bay, Results: "We will publish results here once we can back them with numbers and sources."
- Privacy: "People review reports" and "may remove or blur" faces, plates, abusive content.
- Responsible AI: a person reviews any output before it guides spending, scheduling, or public messages; "we aim to flag thin coverage alongside the forecast"; "when a forecast keeps missing, we change the model or stop using it."

## Not on the new site (your steps, from the plan)
- Remove the pilot-cities sentence from the live Wix "Power of the Crowd" post now.
- Archived posts (static blueprints, ongoing adaptation, up-to-the-minute updates, Green Currency, Change for Change) are not migrated; their URLs 301 to `/learn`.
