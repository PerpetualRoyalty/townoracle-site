# townoracle-site

Marketing site for **TownOracle.ai**: civic intelligence for small towns and special districts. Astro 5 static site, plain CSS (Rooted Growth tokens), deployed on Vercel.

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # prebuild copies fonts + renders OG image, then astro build → dist/
npm run check:content  # acceptance checks on dist/ (banned phrases, one h1, unique meta, links, TODO coverage)
npm test             # build + checks
```

Node 20+.

## Structure

- `src/pages/` routes: `/`, `/how-it-works`, `/solutions/*`, `/projects`, `/projects/save-our-bay`, `/learn`, `/learn/<slug>`, `/learn/rss.xml`, `/about`, `/contact`, `/privacy`, `/responsible-ai`, `/sitemap.xml`, 404.
- `src/content/posts/` Insights posts (Markdown content collection; schema in `src/content.config.ts`).
- `src/components/` Header, Footer, Logo (swappable SVG), LoopDiagram, VideoFacade (click-to-load YouTube nocookie, captions on), PageHero (breadcrumbs + BreadcrumbList), Todo.
- `src/styles/global.css` design tokens and utilities.
- `api/contact.js` Vercel function for the contact form.
- `vercel.json` 301 redirects from the old Wix URLs, security headers (CSP, HSTS, Referrer-Policy).
- `public/llms.txt`, `public/robots.txt`.

## TODO(CONFIRM) placeholders

Unconfirmed facts are wrapped in `<Todo>`. They render as dashed boxes in dev and preview, and are removed only when the build env var `HIDE_TODOS=true` is set (do this at DNS cutover, after every item is resolved). Every one is listed in `CONTENT_TODO.md`; `npm run check:content` fails if a file with a TODO is missing from that list. Never replace a TODO with an unverified claim.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Scope | Purpose |
| --- | --- | --- |
| `CONTACT_WEBHOOK_URL` | server | Where contact submissions are POSTed as JSON. Unset → form replies "not connected yet". |
| `TURNSTILE_SECRET_KEY` | server | Cloudflare Turnstile verification. Required in production. |
| `PUBLIC_TURNSTILE_SITE_KEY` | build | Renders the Turnstile widget. |
| `HIDE_TODOS` | build | `true` hides TODO(CONFIRM) boxes. Leave unset until cutover. |

Also enable **Web Analytics** in the Vercel project (cookieless; script at `/_vercel/insights/script.js`).

## Deploy

- Preview: every push to a non-production branch (or `vercel` from the CLI) creates a preview URL.
- Production cutover (Doug approves first): add `www.townoracle.ai` and `townoracle.ai` to the Vercel project, apex redirects to www, point DNS away from Wix. Keep the Wix site unpublished for 30 days as rollback; export form submissions first. After cutover, submit `/sitemap.xml` in Google Search Console and spot-check every old URL for its 301.
