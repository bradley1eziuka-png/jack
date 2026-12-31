# Corridor Customs — SEO notes

## Keyword map (relevance targets, not volume data)

| Page                                | Primary                            | Supporting (use naturally)                                                                                              |
| ----------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `/`                                 | home remodeling Howell MI          | home renovations, remodeling contractor, residential remodeling Howell Michigan                                         |
| `/services/kitchen-renovations`     | kitchen remodeling Howell MI       | kitchen renovations, kitchen remodeler                                                                                  |
| `/services/bathroom-renovations`    | bathroom remodeling Howell MI      | bathroom renovations, bathroom remodeler                                                                                |
| `/services/basement-renovations`    | basement remodeling Howell MI      | basement renovations                                                                                                    |
| `/services/custom-carpentry`        | custom carpentry Howell MI         | built-in shelving, closet storage, built-in bench, cabinetry (only work the photos support)                             |
| `/services/tile-installation`       | tile installation Howell MI        | shower tile, bathroom floor tile, tile flooring                                                                         |
| `/services/handyman-services`       | handyman services Howell MI        | home repairs, local handyman, home maintenance                                                                          |
| `/our-work`                         | remodeling project gallery         | kitchen, bathroom, basement, home improvement projects                                                                  |
| `/service-areas`                    | (navigational) areas served        | Brighton, South Lyon, Fenton, Holly, Ann Arbor, Plymouth, Dexter, Royal Oak, Madison Heights, Oak Park, Canton, Milford |
| `/service-areas/royal-oak-mi`       | home remodeling Royal Oak MI       | Royal Oak kitchen / bathroom / basement remodeling, remodeling contractor, handyman                                     |
| `/service-areas/madison-heights-mi` | home remodeling Madison Heights MI | basement renovation emphasis, kitchen and bathroom remodeling                                                           |
| `/service-areas/oak-park-mi`        | home remodeling Oak Park MI        | bathroom and shower remodeling emphasis, kitchen, basement, handyman                                                    |
| `/service-areas/canton-mi`          | home remodeling Canton MI          | kitchen, finished basement and built-in storage emphasis                                                                |
| `/service-areas/milford-mi`         | home remodeling Milford MI         | kitchen and bathroom updates, repairs / handyman, phased projects                                                       |

"Basement finishing" is deliberately not targeted until the owner confirms that capability.

## Service-area pages

Five city pages (`/service-areas/<city>-mi`) are rendered by one route (`src/routes/service-areas_.$area.tsx`) and one component (`src/components/painting/area-page.tsx`). All copy, FAQs, project picks and nearby links live in `src/config/service-area-pages.json`, which the sitemap script and `npm run check` also read. Rules for that copy: Corridor Customs is based in Howell and has no office in these cities; no projects, customers, reviews, years, licensing, insurance, warranties, pricing or timelines may be claimed for a city; every page keeps its own unique copy. `npm run check` fails (hard) on duplicate or missing metadata, missing or duplicated copy, unknown projects, or those claim words; it only warns (does not fail) on thin copy (<300 words) or heavy phrase overlap between city pages (>20%). Project photos on these pages are generic ("project locations are not listed"). Structured data is a city-scoped `Service` (never a second `LocalBusiness`) plus breadcrumbs. All FAQs (home, service pages, city pages) use the shared `src/components/painting/faq-list.tsx` (Radix accordion with `forceMount` and CSS collapse), so every answer is in the server-rendered HTML while keyboard behavior and accessibility stay the same. No FAQPage structured data is emitted; if added, it must mirror the visible FAQ text. The footer has a "Service Areas" column linking the five city pages and the overview. To add a city: add it to `business.serviceAreas`, add an entry to the JSON file, rebuild.

## Where things live

- Domain, indexing switch, Search Console token: `src/config/site.config.json` → `seo` (`siteUrl`, `allowIndexing`, `googleSiteVerification`).
- Per-page titles/descriptions: `src/lib/services-data.ts` (service pages), `src/lib/seo.ts` + `src/config/defaults.ts` (home), `src/routes/service-areas.tsx`, `src/routes/our-work.tsx`.
- Structured data: `src/lib/seo.ts` (`siteJsonLd`, `serviceJsonLd`, `areaServiceJsonLd`, `breadcrumbJsonLd`).
- Verified Google Business Profile URL → `business.social.google` (it flows into `sameAs` automatically).
- Privacy / terms pages → create routes, then set `legal.privacyPath` / `legal.termsPath` to show footer links.

## Indexing policy

Indexing is decided **per request by hostname** (`src/lib/indexing.ts`, applied in `src/server.ts`), not by a build flag alone.

- **Indexable:** only `https://corridorcustomsllc.com` (the host in `seo.siteUrl`), when `seo.allowIndexing` is true and the runtime is not a Vercel preview/development deployment (`VERCEL_ENV`). Pages have a self-referencing canonical and no robots meta; `/robots.txt` is `Allow: /` plus the Sitemap line; `/sitemap.xml` lists the 14 core pages.
- **Everything else** (`*.vercel.app`, preview URLs, localhost, `www`, look-alike hosts, mismatched `X-Forwarded-Host`): `X-Robots-Tag: noindex, nofollow`, a `<meta name="robots" content="noindex, nofollow">` injected as the first head tag, canonical and `og:url` removed, `sitemap.xml` returns 404. `robots.txt` there is **Allow: /** on purpose: a Disallow would stop crawlers from seeing the noindex directive.
- `www.corridorcustomsllc.com` gets a single 301 to the apex (also set the redirect in the Vercel domain settings).
- 404 pages are always noindex, have no canonical, and are never in the sitemap. `/privacy-policy` is indexable but intentionally not in the sitemap.
- No `lastmod` is emitted (no reliable per-page dates).

## Go-live steps (after the permanent domain is connected)

1. Attach `corridorcustomsllc.com` to the Vercel project, point DNS, and set `www` → apex in Vercel domain settings. (Config is already set: `seo.siteUrl`, `seo.allowIndexing`.)
2. Deploy to production. Confirm on the real domain: `node scripts/audit-seo.mjs https://corridorcustomsllc.com` and `node scripts/test-redirects.mjs https://corridorcustomsllc.com`; confirm the `*.vercel.app` URL still returns `X-Robots-Tag: noindex`.
3. Add the domain to Google Search Console (the legacy DNS TXT verification may already cover it; otherwise HTML tag via `seo.googleSiteVerification`). Submit `/sitemap.xml`.
4. URL-inspect `/`, `/service-areas`, the five city pages and the six service pages; request indexing. (Submitting a sitemap or requesting indexing does not guarantee indexing or rankings.)
5. Verify canonicals, watch Pages/Indexing and Performance reports; check the Rich Results Test on one service page.
6. Only add analytics (GA4 etc.) with the right account, and update the privacy policy (`docs/PRIVACY-REVIEW.md`) first.
7. Verify real lead conversions end to end (including that the Formspree notification reaches the owner).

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
