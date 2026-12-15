# DNS cutover runbook: townoracle.ai from Wix to Vercel

**Owner:** Doug (account steps) with Claude (checks). **Do not start until** every item in `CONTENT_TODO.md` is resolved or cut and Doug has approved the review site.

## Current state (checked 2026-12-15 via public DNS)

| Record | Value today | Notes |
| --- | --- | --- |
| Nameservers | `ns10.wixdns.net`, `ns11.wixdns.net` | DNS is hosted at Wix. Registrar appears to be Namecheap (inferred from the MX target; confirm in your accounts). |
| `townoracle.ai` A | 185.230.63.107, .171, .186 | Wix |
| `www.townoracle.ai` CNAME | `cdn3.wixdns.net` | Wix |
| `townoracle.ai` MX | `10 eforward3.registrar-servers.com` | **Email forwarding through Namecheap. Must survive the move.** |
| TXT | none | |

Review site: https://townoracle-site.vercel.app (Vercel project `townoracle-site`, team `team-good-sam`, deploys from `main` of `PerpetualRoyalty/townoracle-site`).

## Path A (recommended): keep DNS at Wix, change two records

Least disruption. Email (MX) stays exactly as it is.

### T minus 2 days
1. In Wix DNS, lower the TTL on the apex A records and the `www` CNAME to 300 seconds (if Wix allows), so the switch and any rollback propagate fast.
2. Export any Wix form submissions and contacts (Wix dashboard > Contacts / Forms > Export CSV). Save to project files.
3. Screenshot the full Wix DNS record list. That screenshot is the rollback plan.

### T minus 1 day: Vercel prep
4. Vercel > `townoracle-site` > Settings > Environment Variables (Production): set `CONTACT_WEBHOOK_URL`, `TURNSTILE_SECRET_KEY`, `PUBLIC_TURNSTILE_SITE_KEY`. In Cloudflare Turnstile, add `townoracle.ai` and `www.townoracle.ai` as allowed hostnames.
5. Set `HIDE_TODOS=true` (Production) only if every TODO is resolved. Redeploy.
6. Vercel > Analytics: enable Web Analytics.
7. Vercel > Settings > Domains: add `www.townoracle.ai` (primary) and `townoracle.ai`, with `townoracle.ai` set to **redirect to** `www.townoracle.ai` (308). Vercel then shows the exact records to add. **Use the values Vercel shows** (the A record IP and a project-specific CNAME target); don't copy values from a blog post.

### Cutover (about 15 minutes of work, best on a weekday morning)
8. In Wix DNS:
   - Delete the three Wix A records on `@`; add the A record Vercel showed.
   - Change the `www` CNAME from `cdn3.wixdns.net` to the CNAME target Vercel showed.
   - **Leave the MX record untouched.**
   - If Wix won't let you edit records for a domain connected to a live Wix site, first disconnect the domain from the Wix site (Wix > Domains > ... > Disconnect from site) without removing the domain from the Wix account, then edit the records.
9. Wait for Vercel's Domains page to show both domains as "Valid Configuration" and the TLS certificate issued (minutes to an hour).
10. In Wix, unpublish the old site. Keep it, don't delete it, for 30 days.

### Verify (Claude can run these once the domain resolves)
11. `https://www.townoracle.ai` loads the new site; `https://townoracle.ai` redirects to www.
12. Every old URL returns a 301/308 to the right page: `/company`, `/services`, `/blog`, `/media-center`, `/videos`, all nine `/post/...` URLs (list in `vercel.json`).
13. Contact form: submit a test, confirm it reaches the webhook.
14. Send a test email to an @townoracle.ai forwarding address and confirm it still arrives.
15. Google Search Console: add or verify the `townoracle.ai` domain property, submit `https://www.townoracle.ai/sitemap.xml`, request indexing of the home page.
16. Check the share card: paste the URL into LinkedIn Post Inspector.

### Rollback
Restore the Wix A records and `www` CNAME from the T-2 screenshot and re-publish the Wix site. With a 300-second TTL, most visitors see the old site again within minutes.

## Path B: move nameservers to Vercel

Cleaner long term (all DNS next to the site), but more moving parts: at the registrar, change nameservers to Vercel's, then **recreate the MX record (`10 eforward3.registrar-servers.com`) in Vercel DNS before switching** or email forwarding breaks. Only choose this if you want to leave Wix entirely, including DNS.

## After 30 days
- Delete the Wix site and cancel the Wix premium plan if nothing else uses it.
- Remove the vercel.app review link from anywhere it was shared.
