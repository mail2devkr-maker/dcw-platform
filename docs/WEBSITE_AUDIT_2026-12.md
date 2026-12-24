# dcw.co.in audit and redesign, December 2026

Checked on 24 December 2026 against the live site (commit `28858cb` line of `master`), at 1440, 1200 and 375 px.
Live pages, copy and structure were matched to `apps/dcw-web` before any change.

## Findings, most serious first

| # | Severity | Finding | Evidence | Result |
|---|---|---|---|---|
| 1 | Critical | LAM360 and ASHENGRID buttons lead nowhere | `lam360.dcw.co.in` and `ashengrid.dcw.co.in` have no DNS record; linked from `/`, `/products`, `/what-is-dcw` | Fixed: links go to `/products/lam360` and `/products/ashengrid` |
| 2 | Critical | Those two pages told Google their real address was the missing subdomain | `rel=canonical` and `og:url` on both pages | Fixed: canonical is the working dcw.co.in page |
| 3 | High | Desktop home page opened on an empty first screen | At 1440x900 the headline started about 690 px down, centred against a very tall product column | Fixed: new hero |
| 4 | High | No preview image when any page except home was shared | `og:image` absent on 12 of 13 pages, because page metadata replaced the root metadata | Fixed, with a test |
| 5 | High | No clear offer or service call to action; contact page said "Collaboration, not cold outreach theatre" and exposed configuration detail | Live copy | Fixed: services, "Start a project", new contact page |
| 6 | High | The contact form does not deliver | One live test on 24 December 2026 returned 503: neither `CONTACT_WEBHOOK_URL` nor `CONTACT_TO_EMAIL` is set | `CONTACT_TO_EMAIL` added to Vercel Production on 24 December 2026; takes effect with the next deploy. The visitor still has to send the prepared draft from their own email app |
| 7 | Medium | Home, Products and What is DCW were served as "Loading…" until JavaScript ran | Text present in the static HTML | Fixed: `loading.tsx` removed |
| 8 | Medium | Status pills had no padding | Tailwind did not scan `packages/ui` | Fixed: replaced |
| 9 | Medium | Descriptions of 327 characters were cut off in search; titles ended "DCW — DCW" | Home, What is DCW, LAM360, ASHENGRID, Swarnanjali | Fixed: under 160 characters, single suffix |
| 10 | Medium | `/favicon.ico` and `/apple-touch-icon.png` returned 404; icon did not match the header logo | HTTP status | Fixed: one mark, all sizes |
| 11 | Medium | Terms said IRISH source is published on GitHub, but the repository is private | Repository visibility | Fixed: sentence removed |
| 12 | Medium | Footer links were 20 px tall on phones; no current-page marker in the menu | Measured at 375 px | Fixed: 44 px, `aria-current` |
| 13 | Low | Jewellery store and game were described to search engines as `SoftwareApplication` | JSON-LD | Fixed: `WebSite`, `VideoGame` |
| 14 | Low | No `security.txt` | 404 | Added; renew before 1 December 2027 |
| 15 | Low | CSP allows inline scripts | Response header | Left: statically generated Next.js pages need it |

HTTPS, the `www` redirect, HSTS, framing and MIME headers, robots.txt, the sitemap and the 404 status were already correct.

## Not changed

DNS, hosting, `mcp.dcw.co.in`, `auth.dcw.co.in`, the IRISH public site, and all existing URLs.
Pull request #10 edits some of the same files and will need to be reconciled with this one.
