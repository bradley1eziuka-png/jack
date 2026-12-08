# Corridor Customs — SEO notes

## Keyword map (relevance targets, not volume data)

| Page                             | Primary                       | Supporting (use naturally)                                                      |
| -------------------------------- | ----------------------------- | ------------------------------------------------------------------------------- |
| `/`                              | home remodeling Howell MI     | home renovations, remodeling contractor, residential remodeling Howell Michigan |
| `/services/kitchen-renovations`  | kitchen remodeling Howell MI  | kitchen renovations, kitchen remodeler                                          |
| `/services/bathroom-renovations` | bathroom remodeling Howell MI | bathroom renovations, bathroom remodeler                                        |
| `/services/basement-renovations` | basement remodeling Howell MI | basement renovations                                                            |
| `/services/handyman-services`    | handyman services Howell MI   | home repairs, local handyman, home maintenance                                  |
| `/our-work`                      | remodeling project gallery    | kitchen, bathroom, basement, home improvement projects                          |
| `/service-areas`                 | (navigational) areas served   | Brighton, South Lyon, Fenton, Holly, Ann Arbor, Plymouth, Dexter                |

"Basement finishing" is deliberately not targeted until the owner confirms that capability.

## Where things live

- Domain, indexing switch, Search Console token: `src/config/site.config.json` → `seo` (`siteUrl`, `allowIndexing`, `googleSiteVerification`).
- Per-page titles/descriptions: `src/lib/services-data.ts` (service pages), `src/lib/seo.ts` + `src/config/defaults.ts` (home), `src/routes/service-areas.tsx`, `src/routes/our-work.tsx`.
- Structured data: `src/lib/seo.ts` (`siteJsonLd`, `serviceJsonLd`, `breadcrumbJsonLd`).
- Verified Google Business Profile URL → `business.social.google` (it flows into `sameAs` automatically).
- Privacy / terms pages → create routes, then set `legal.privacyPath` / `legal.termsPath` to show footer links.

## Indexing policy (staging)

`allowIndexing: false` ⇒ `<meta name="robots" content="noindex, nofollow">` on every page **and** a Disallow-all `robots.txt`, no sitemap, no canonicals.
Caveat: a robots.txt Disallow stops crawlers from _seeing_ the noindex tag, and does not remove URLs that are already indexed. Because this site has never been public, Disallow-all is a safe default. If a staging URL is ever shared widely, protect it with access control (e.g. Vercel Deployment Protection / password) instead of relying on robots.txt. Vercel also marks non-production preview deployments noindex automatically.

## Go-live steps (after the permanent domain is connected)

1. In `site.config.json` set `seo.siteUrl` (no trailing slash) and `seo.allowIndexing: true`.
2. `npm run build` — the prebuild script writes an Allow `robots.txt` with a `Sitemap:` line and `public/sitemap.xml` (home, service-areas, 4 services). It refuses to run if indexing is on but `siteUrl` is empty.
3. Deploy to production only (not previews). Confirm: no `noindex` meta, canonical is self-referencing, `/robots.txt` and `/sitemap.xml` load, JSON-LD shows `@id`/`url` on the new domain.
4. Add the domain to Google Search Console (HTML-tag method: put the token in `seo.googleSiteVerification`, rebuild, verify). Submit `/sitemap.xml`.
5. URL-inspect `/`, `/service-areas` and the four service pages; request indexing. (Submitting a sitemap or requesting indexing does not guarantee indexing or rankings.)
6. Verify canonicals, watch Pages/Indexing and Performance reports; check the Rich Results Test on one service page.
7. Connect the lead form first. Only then add analytics (GA4 etc.) with the right account and a privacy policy; nothing is wired today.
8. Verify real lead conversions end to end.

## Google Business Profile readiness

Name/phone/hours on the site match the facts below. Candidate primary categories to verify against Google's current list and the owner's real activities: _Remodeler_/_Home improvement contractor_, _Kitchen remodeler_, _Bathroom remodeler_, _Handyman_. Do not add a GBP/Maps/review link until verified. Because the street address is not public, the profile should likely be a service-area business (hide address) — owner to decide.

## Structured data limits

Eligibility for some Google local features depends on a public address; none is published, so the business entity has city/state only, no coordinates. No ratings, reviews, price range, licensing, awards or founding date are emitted. No FAQ schema (rich result not generally available for this type of business).

## Needed from Jack

Confirmed public phone; verified Google Business Profile URL and social links; real customer reviews (with permission); a finished-basement photo set and more kitchen/bathroom photos; owner/team photo; licensing & insurance details if he wants to state them; whether the street address may be public; whether "basement finishing" and other specific tasks are offered; privacy/SMS consent practices.

## Future local SEO priorities

1. Google Business Profile + steady genuine reviews.
2. More authentic project photos with captions.
3. Individual city pages only when there is real, city-specific evidence (e.g. a documented project, a customer quote with permission, local specifics). Brighton and South Lyon are reasonable first candidates, but that is a judgment, not data. Do not publish near-identical city pages.
4. A project/case-study page per completed job (what the homeowner wanted, what was done, photos).
5. Citations (consistent NAP) on a few relevant directories once the profile exists.

## Project photography (image SEO)

- File names describe the work (`bathroom-remodel-soaking-tub-tile-surround.webp`); alt text describes what is visible. No city names are attached to individual projects because project locations are unconfirmed.
- `/our-work` ("Remodeling Project Gallery | Corridor Customs") is in the sitemap when indexing is enabled. There are deliberately no per-project pages: there is not enough verified project detail to avoid thin pages.
- Cover photos and project summaries are in the server-rendered HTML; extra photos load only when a project is opened.
