# SEO migration audit: corridorcustomsllc.com (legacy site → new Vercel site)

Audit date: 2026-12-29. Audit and planning only. **Nothing was changed**: no DNS, no domain or indexing configuration, no redirects, no business information, no code.

**Update 2026-12-30 (owner responses).** The owner confirmed the phone number **(248) 765-6740**, business hours **Monday to Friday, 8:00 AM to 5:00 PM**, and that Corridor Customs wants to offer **custom carpentry** and **tile installation** within an overall remodeling and home improvement focus. Howell, MI stays the primary location. As a result:

- The new site now has two dedicated pages, `/services/custom-carpentry` and `/services/tile-installation` (section 2). The new-site sitemap lists 14 URLs.
- The legacy Tile Installation page now has a direct replacement (redirect row 6, section 5).
- The phone and hours rows in section 4 are resolved, and the "provisional" label was removed from the project documentation.
- The legacy phone number **(248) 985-8381** is **not** carried over. Whether that number should forward, stay listed anywhere, or be retired is an open question (section 4).
- **Still pending owner disposition:** Custom Home Building, Commercial Construction (and its gallery) and the truncated "Gener" page. Custom home building is **not** treated as equivalent to custom carpentry. Basement Finishing and Remodeling Services also remain open (section 3).
- _(Superseded by the 2026-12-30 migration update below: redirects are now implemented locally. DNS, indexing and business information are still unchanged.)_

**Update 2026-12-30 (legacy redirects implemented locally; not deployed).** The permanent redirect mapping in section 5 is now implemented in code (`src/config/legacy-redirects.json`, `src/lib/legacy-redirects.ts`, hooked into `src/server.ts`) and verified locally. Nothing is committed or deployed, and DNS, the production domain and indexing are unchanged. Removed legacy pages return a genuine 404. See "Implemented redirect mapping" in section 5, including what still needs testing on a real Vercel deployment.

How to read this document:

- **VERIFIED** = observed directly (HTTP requests, DNS queries, WHOIS, the repository, or local builds).
- **ASSUMPTION** = a reasonable inference that was not confirmed.
- **OWNER** = needs a decision or confirmation from the owner before it is implemented.
- **APPROVAL** = needs approval before any implementation work.

Preserved legacy data lives in [`docs/legacy-site/`](legacy-site/): the verbatim sitemap and robots.txt, a full crawl record (`crawl.json`), one Markdown file per page with title, description, headings, links, structured data and text (`pages/`), gzipped raw HTML of every page (`html/`), a DNS and redirect snapshot, and the crawler script.

---

## 1. Legacy site inventory (VERIFIED)

**Platform.** The legacy site is an Astro v5.18.2 static site on nginx, built with a Topline Pro landing-page builder (the privacy and terms links and the SMS consent text point to Topline Pro / ProPhone). It sends HSTS. Images come from `landing-page-app-hero-images.s3.amazonaws.com` and `d3p2r6ofnvoe67.cloudfront.net`. A Google Tag Manager container (`GTM-WV8JG5KQ`) is installed. There is **no** `google-site-verification` meta tag on any page.

**robots.txt** (verbatim): `User-agent: *`, empty `Disallow:`, and `Sitemap: https://corridorcustomsllc.com/sitemap.xml`. Everything is crawlable. No page carries a robots meta tag.

**sitemap.xml**: 13 URLs, all `lastmod 2026-11-02`, `changefreq weekly`, `priority 1.0`. The full file is saved. The link crawl (navigation, footer, body and probes for common paths) found **no internal page outside the sitemap**, and every sitemap URL returns 200.

| #   | Legacy URL                                    | Status | Title                                                               | Meta description (start)                                                                                                          | H1                                                | Canonical |
| --- | --------------------------------------------- | ------ | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | --------- |
| 1   | `/`                                           | 200    | Construction & Remodeling \| Royal Oak, MI \| Corridor Customs, LLC | We at Corridor Customs, LLC provide quality construction and remodeling in Royal Oak, MI and nearby communities.                  | Corridor Customs, LLC                             | self      |
| 2   | `/services/custom-home-building/`             | 200    | Custom Home Building \| Royal Oak, MI \| Corridor Customs, LLC      | experience the home of your dreams with our Custom Home Building service.                                                         | Custom Home Building in Royal Oak, MI             | self      |
| 3   | `/services/commercial-construction/`          | 200    | Commercial Construction \| Royal Oak, MI \| …                       | Our Commercial Construction service specializes in transforming spaces for businesses…                                            | Commercial Construction in Royal Oak, MI          | self      |
| 4   | `/services/remodeling-services/`              | 200    | Remodeling Services \| Royal Oak, MI \| …                           | Transform your home with our expert Remodeling Services…                                                                          | Remodeling Services in Royal Oak, MI              | self      |
| 5   | `/services/kitchen-and-bathroom-renovations/` | 200    | Kitchen and Bathroom Renovations \| Royal Oak, MI \| …              | Transform your home with our expert kitchen and bathroom renovations…                                                             | Kitchen and Bathroom Renovations in Royal Oak, MI | self      |
| 6   | `/services/basement-renovation/`              | 200    | Basement Renovation \| Royal Oak, MI \| …                           | Transform your basement into a functional living space…                                                                           | Basement Renovation in Royal Oak, MI              | self      |
| 7   | `/services/basement-finishing/`               | 200    | Basement Finishing \| Royal Oak, MI \| …                            | Transform your basement into a functional, beautiful space with our expert finishing services.                                    | Basement Finishing in Royal Oak, MI               | self      |
| 8   | `/services/tile-installation/`                | 200    | Tile Installation \| Royal Oak, MI \| …                             | Enhance your home's beauty and functionality with our expert tile installation service…                                           | Tile Installation in Royal Oak, MI                | self      |
| 9   | `/services/gener/`                            | 200    | Gener \| Royal Oak, MI \| Corridor Customs, LLC                     | Gener by Corridor Customs, LLC. Contact us today.                                                                                 | Gener in Royal Oak, MI                            | self      |
| 10  | `/galleries/commercial-builds/`               | 200    | Commercial Builds photos \| Royal Oak, MI \| …                      | A collection of commercial builds photos to showcase our best work…                                                               | Commercial Builds photos in Royal Oak, MI         | self      |
| 11  | `/galleries/kitchen-and-bath/`                | 200    | Kitchen and Bath photos \| Royal Oak, MI \| …                       | A collection of kitchen and bath photos…                                                                                          | Kitchen and Bath photos in Royal Oak, MI          | self      |
| 12  | `/galleries/residential-projects/`            | 200    | Residential Projects photos \| Royal Oak, MI \| …                   | A collection of residential projects photos…                                                                                      | Residential Projects photos in Royal Oak, MI      | self      |
| 13  | `/reviews/`                                   | 200    | Corridor Customs, LLC Reviews                                       | Read reviews from our customers to see why Corridor Customs, LLC is the best Construction & Remodeling Company in **None, None**! | Corridor Customs, LLC customer reviews            | self      |

Full titles, descriptions, heading outlines, links and text are in `docs/legacy-site/pages/*.md`.

**Probes of URLs that are not in the sitemap** (VERIFIED): `/privacy-policy/`, `/privacy/`, `/terms/`, `/terms-of-service/`, `/about/`, `/about-us/`, `/services/`, `/galleries/`, `/gallery/`, `/contact-us/`, `/blog/`, `/thank-you/`, `/quote/`, `/estimate/` and `/favicon.ico` all return **404**. `/contact/` returns 301 to `/#contact`. `/reviews` returns 301 to `/reviews/`. `/sitemap` returns 301 to `/sitemap.xml`. `/index.html` returns **200** (a duplicate of `/`, with a canonical pointing to `/`).

**Observations about the legacy pages:**

- All pages share the same navigation and footer (Home, Reviews, 7 services plus "Gener", 3 galleries, Facebook, Topline Pro privacy and terms). Service pages are about 500 words of generic copy. Gallery pages have only an image grid (about 4 to 9 photos) with mostly empty or generic alt text (the kitchen-and-bath gallery has 5 images with alt text "Kitchen and Bath"; the residential gallery has none). The reviews page says **"No review links configured."** The homepage review widget says "No reviews to display".
- The "Gener" page has only a heading and two buttons (about 20 words of unique content). The service name is truncated and appears in the nav, the contact form dropdown and the structured data.
- Structured data: the homepage has `HomeAndConstructionBusiness` (phone, email, 14 `areaServed` cities, 8 offers including "Gener", Mon to Fri 09:00 to 17:00, an `Insured` credential, `sameAs` for a Google Maps CID and a Facebook page ID) plus `FAQPage` (3 generic questions). Every other page has `BreadcrumbList` only.
- Internal URLs use a trailing slash. The non-slash form returns 404 (no redirect), and URLs are case sensitive.
- Legacy hostnames: `http://www` → `http://apex` (301) → `https://apex` (308) is a two-hop chain. `https://www` → `https://apex` is 301. The apex is canonical everywhere, and the new site should keep the apex as canonical.
- Query strings are ignored (200). Tracking parameters do not create new URLs because the canonical is self-referencing.

**Indexing status: NOT VERIFIED.** I have no Search Console access, and sitemap inclusion is not evidence of indexing. The legacy site is fully crawlable (no noindex, open robots), so it is _probably_ indexed, but that is an assumption. WHOIS lists the domain's creation date as 2026-10-29 and the sitemap `lastmod` is 2026-11-02, which hints that the site is young and accrued equity may be small. That is also an inference. Real numbers must come from Search Console (see section 9).

## 2. New site routes (VERIFIED from the repository and a local build)

| Route                                                                                         | Notes                                                                                                       |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`                                                                                           | Home Remodeling in Howell, MI                                                                               |
| `/services/kitchen-renovations`                                                               |                                                                                                             |
| `/services/bathroom-renovations`                                                              |                                                                                                             |
| `/services/basement-renovations`                                                              | The page deliberately does not target "basement finishing" until the owner confirms it (see `SEO-NOTES.md`) |
| `/services/custom-carpentry`                                                                  | New 2026-12-30. Built-ins, shelving, benches, cabinetry. No legacy source page                              |
| `/services/tile-installation`                                                                 | New 2026-12-30. Direct replacement for the legacy tile page                                                 |
| `/services/handyman-services`                                                                 |                                                                                                             |
| `/service-areas`                                                                              | Overview                                                                                                    |
| `/service-areas/royal-oak-mi`, `madison-heights-mi`, `oak-park-mi`, `canton-mi`, `milford-mi` |                                                                                                             |
| `/our-work`                                                                                   | Portfolio with category filters (filters are not separate URLs)                                             |
| `/sitemap.xml`                                                                                | Only generated when indexing is enabled (14 URLs when generated)                                            |
| `/robots.txt`                                                                                 | Currently Disallow-all                                                                                      |

Everything else returns a real 404. There is **no** privacy, terms, reviews, about or contact page (the estimate form is the contact section of `/`).

## 3. Old vs new: service and content comparison

| Legacy service                                                                                     | New site equivalent                                                   | Assessment                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kitchen and Bathroom Renovations                                                                   | Kitchen Renovations and Bathroom Renovations (two pages)              | Direct replacement, split into two                                                                                                                                            |
| Basement Renovation                                                                                | Basement Renovations                                                  | Direct replacement                                                                                                                                                            |
| Basement Finishing                                                                                 | Basement Renovations (no "finishing" wording by design)               | Consolidated. **OWNER**: is finishing offered?                                                                                                                                |
| Remodeling Services                                                                                | None dedicated; the home page is a whole-home remodeling overview     | Consolidated or gone. **OWNER**                                                                                                                                               |
| Tile Installation                                                                                  | **Tile Installation** (`/services/tile-installation`, new 2026-12-30) | Direct replacement. Owner confirmed it is offered.                                                                                                                            |
| Custom carpentry (the legacy FAQ and JSON-LD mention "custom cabinetry" but no legacy page exists) | **Custom Carpentry** (`/services/custom-carpentry`, new 2026-12-30)   | New page, no legacy URL to redirect. Not equivalent to Custom Home Building.                                                                                                  |
| Custom Home Building                                                                               | **None** (not the same as Custom Carpentry)                           | Missing. **OWNER**: still offered? Pending final disposition.                                                                                                                 |
| Commercial Construction                                                                            | **None** (commercial projects are reserved and unpublished)           | Missing. Pending final disposition. **OWNER**                                                                                                                                 |
| "Gener"                                                                                            | **None**                                                              | Pending final disposition. Incomplete or truncated on the legacy site. **OWNER**: what was it? (This is only a guess, but "General Contracting"/"General Construction" fits.) |
| Galleries (3)                                                                                      | `/our-work`                                                           | Replaced by one portfolio                                                                                                                                                     |
| Reviews page                                                                                       | None (reviews hidden; no real testimonials are configured)            | The legacy page is empty, so nothing is lost. A Google review link and a Facebook reviews link exist on the legacy home page.                                                 |
| —                                                                                                  | Handyman Services                                                     | New service, not on the legacy site                                                                                                                                           |
| —                                                                                                  | Five city pages and a service-area overview                           | New                                                                                                                                                                           |

**Content and keywords that would be lost** (ASSUMPTION about ranking value, VERIFIED about presence): "construction", "custom home building", "commercial construction", "basement finishing", "remodeling services", "free quote/estimate", "insured", "locally owned", and the "Royal Oak, MI" title and H1 pattern on every legacy page (the new primary geography is Howell; Royal Oak survives as a city page). The legacy FAQ and JSON-LD also claim home additions, custom cabinetry, decks and patios, and energy-efficient building, and free estimates. None of these are claimed on the new site. All need owner confirmation before reuse. "Tile installation" is no longer lost: it now has its own page.

## 4. Business information audit

| Item                  | Legacy site (VERIFIED)                                                            | New site (VERIFIED, `src/config/site.config.json`)                                                        | Status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Name                  | Corridor Customs, LLC                                                             | Corridor Customs / Corridor Customs LLC (no comma)                                                        | Minor wording difference; pick one legal-name form                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Phone                 | **(248) 985-8381** (`+12489858381`)                                               | **(248) 765-6740**                                                                                        | **RESOLVED 2026-12-30: the owner confirmed (248) 765-6740.** It is consistent in the config, header, footer, telephone links, structured data, estimate form fallback message and every page checked. **Still open (OWNER):** what happens to the legacy number (248) 985-8381, which is on the legacy site, in its structured data and possibly on the Google Business Profile and other listings. ASSUMPTION: it may be tied to the Topline Pro builder or its texting service. Update the profile and listings to the confirmed number. |
| Email                 | jackcorridor23@gmail.com                                                          | jackcorridor23@gmail.com                                                                                  | Match                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Location              | Royal Oak, MI                                                                     | Howell, MI (no street address on either site)                                                             | **DECIDED: Howell, MI stays the primary location** (owner onboarding information). Royal Oak remains a service area with its own page. The legacy site's Royal Oak title pattern and the Google Business Profile should be reconciled. NAP (name, address, phone) consistency with the Google Business Profile matters. I could not inspect the profile.                                                                                                                                                                                   |
| Hours                 | Mon to Fri 9:00 AM to 5:00 PM (Saturday and Sunday listed with no hours)          | Mon to Fri 8:00 AM to 5:00 PM                                                                             | **RESOLVED 2026-12-30: the owner confirmed Mon to Fri 8 AM to 5 PM.** Matches the footer and structured data. Update the Google Business Profile to match.                                                                                                                                                                                                                                                                                                                                                                                 |
| "Insured"             | Shown on the home page and in structured data                                     | Not claimed                                                                                               | OWNER confirmation required before adding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| "Local Owned"         | Shown                                                                             | Not claimed                                                                                               | OWNER                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Free quote / estimate | Claimed in buttons and FAQ                                                        | Not claimed                                                                                               | OWNER                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Social                | Facebook (page id 651739611353238); Google Maps CID `ChIJJz_YYiisKKoRWDeAaFDwmkI` | None configured; the structured data `sameAs` is empty                                                    | OWNER to supply the verified URLs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Legal pages           | Privacy and terms are hosted by Topline Pro (external)                            | None; `legal.*Path` is empty                                                                              | **Gap**, especially if SMS follow-up is planned                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Lead capture          | Topline Pro "text us" form and click-to-call, with SMS consent text               | Estimate form connected to Formspree (acceptance verified; email delivery to the owner not yet confirmed) | **Partly resolved**: confirm notification email delivery (section 8)                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Analytics             | GTM container GTM-WV8JG5KQ                                                        | None                                                                                                      | OWNER decision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

### Service areas

| Community                                                              | Legacy (14)   | New (12)                                               |
| ---------------------------------------------------------------------- | ------------- | ------------------------------------------------------ |
| Royal Oak                                                              | ✓ (home base) | ✓ with its own page                                    |
| Canton                                                                 | ✓             | ✓ with its own page                                    |
| Howell                                                                 | ✓             | Home base (primary location)                           |
| South Lyon, Brighton, Fenton                                           | ✓             | ✓                                                      |
| Detroit                                                                | ✓             | **Missing**                                            |
| Warren                                                                 | ✓             | **Missing**                                            |
| Sterling Heights                                                       | ✓             | **Missing**                                            |
| Charter Township of Clinton                                            | ✓             | **Missing**                                            |
| Dearborn                                                               | ✓             | **Missing**                                            |
| Livonia                                                                | ✓             | **Missing**                                            |
| Troy                                                                   | ✓             | **Missing**                                            |
| Pinckney                                                               | ✓             | **Missing**                                            |
| Holly, Ann Arbor, Plymouth, Dexter, Madison Heights, Oak Park, Milford | not listed    | ✓ (Madison Heights, Oak Park, Milford also have pages) |

Eight legacy communities, mostly in the metro-Detroit side, are absent from the new site. They have **not** been added. **OWNER**: confirm which are real service areas. The legacy list appears to be a template-style list, and the two sites imply different service territories (Royal Oak-based and metro Detroit versus Howell-based and Livingston/Oakland/Washtenaw/Wayne).

## 5. Permanent redirects (IMPLEMENTED locally; not deployed)

### Implemented redirect mapping

**How it works.** `src/server.ts` is the server entry used by both the local preview and the Vercel (Nitro) build. Before the app handles a request it calls `resolveLegacy()` (`src/lib/legacy-redirects.ts`), which reads `src/config/legacy-redirects.json`:

1. A legacy URL in the `redirects` list gets a **301** to its destination in **one hop**. The query string is preserved; a `#anchor` in the destination is appended after it. Both the trailing-slash form and the non-slash form are matched.
2. A legacy URL in the `removed` list is answered by the app's normal **404** page at the same URL (no redirect, no thin replacement page, no soft 404).
3. Any other public path ending in `/` gets a **301** to the non-slash canonical, replacing the framework's temporary **307**. Only `GET` and `HEAD` are touched. Asset-like paths (a `.` in the last segment), `/_...` and `/api/...` are never rewritten, so form posts, server functions and assets are unaffected.
4. Safety: paths containing `//` or `\` are left alone so a crafted URL cannot become a protocol-relative (open) redirect. `/services/tile-installation` (the canonical URL) is never redirected to itself.

No `vercel.json` is needed or present, there is no client-side redirect and no meta refresh. `npm run check` validates the mapping (destinations are real routes, `#anchors` exist, no chains or loops, nothing both redirected and removed). `node scripts/test-redirects.mjs <baseUrl>` replays every legacy URL (slash, no-slash and query variants) plus canonical pages, normalization, unsafe paths, POST and asset checks against any running site, including a Vercel preview.

**Destination notes.** `/#services` is the homepage services section (`id="services"`). It lists Kitchen, Bathroom, Basement, Custom Carpentry, Tile Installation and Handyman together, so the combined kitchen-and-bathroom page and the generic remodeling page reach every service rather than favoring one. `/#estimate` is the estimate form in the hero. Search engines ignore the fragment, so for ranking purposes these resolve to `/`.

**`/contact/`** is a convenience redirect only. It was never in the legacy sitemap and the legacy site itself redirected it to `/#contact`; it does not preserve a verified indexed page.

**Owner confirmation still applies** to: Basement Finishing, Remodeling Services, Custom Home Building, Commercial Construction, Commercial Builds gallery, Reviews and Gener. The 404 dispositions are defaults, not permanent decisions; a 410 should be used only if the owner confirms permanent removal.

#### Results (locally verified, 2026-12-30)

Tested with `scripts/test-redirects.mjs` against (a) `vite preview` of the production build and (b) the actual Vercel-preset function output (`.vercel/output/functions/__server.func`) behind a small harness that emulates Vercel's static-first, then function routing. Both: 60/60 checks passed.

| Original legacy URL                           | HTTP response | Redirect destination             | Final status | Hops | Reason                                                                                                                                                                          | Local result |
| --------------------------------------------- | ------------- | -------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `/index.html`                                 | 301           | `/`                              | 200          | 1    | Duplicate of the homepage (its canonical already pointed at /).                                                                                                                 | PASS         |
| `/services/basement-renovation/`              | 301           | `/services/basement-renovations` | 200          | 1    | Same service; near-identical name.                                                                                                                                              | PASS         |
| `/services/basement-finishing/`               | 301           | `/services/basement-renovations` | 200          | 1    | Closest topical match. Pending owner confirmation that basement finishing is offered.                                                                                           | PASS         |
| `/services/tile-installation/`                | 301           | `/services/tile-installation`    | 200          | 1    | Direct replacement: the owner confirmed tile installation and it now has its own page.                                                                                          | PASS         |
| `/services/kitchen-and-bathroom-renovations/` | 301           | `/#services`                     | 200          | 1    | Combined kitchen and bathroom overview. The homepage services section lists the kitchen, bathroom and basement pages together, so neither service is favored.                   | PASS         |
| `/services/remodeling-services/`              | 301           | `/#services`                     | 200          | 1    | Generic remodeling overview. The homepage services section is the whole-service overview. Pending owner confirmation.                                                           | PASS         |
| `/galleries/kitchen-and-bath/`                | 301           | `/our-work`                      | 200          | 1    | The portfolio replaces the galleries.                                                                                                                                           | PASS         |
| `/galleries/residential-projects/`            | 301           | `/our-work`                      | 200          | 1    | The portfolio replaces the galleries.                                                                                                                                           | PASS         |
| `/contact/`                                   | 301           | `/#estimate`                     | 200          | 1    | Convenience redirect only. The legacy site redirected this to /#contact and it was never in the sitemap. The estimate form is at the top of the homepage. (not an indexed page) | PASS         |
| `/services/custom-home-building/`             | 404           | none (genuine 404)               | 404          | 0    | No equivalent. Not the same service as custom carpentry. Pending owner confirmation.                                                                                            | PASS         |
| `/services/commercial-construction/`          | 404           | none (genuine 404)               | 404          | 0    | No equivalent; commercial work is not published. Pending owner confirmation.                                                                                                    | PASS         |
| `/galleries/commercial-builds/`               | 404           | none (genuine 404)               | 404          | 0    | No equivalent. Pending owner confirmation.                                                                                                                                      | PASS         |
| `/reviews/`                                   | 404           | none (genuine 404)               | 404          | 0    | Empty legacy page and no reviews on the new site. Pending owner confirmation.                                                                                                   | PASS         |
| `/services/gener/`                            | 404           | none (genuine 404)               | 404          | 0    | Truncated, near-empty page of unknown meaning. Pending owner confirmation.                                                                                                      | PASS         |

Final status is the status of the redirect target after following it; "hops" counts redirect responses. A destination with a `#anchor` was additionally confirmed in Chromium and WebKit (desktop and mobile): the page lands on `/` with the query string intact and the target section on screen.

#### Non-slash and query-string variants

The legacy site answered non-slash URLs with 404, so these variants carry no historic equity; they are handled so that either form resolves cleanly.

| Legacy URL                                    | Without trailing slash                     | With query `?utm_source=t&x=1`                              |
| --------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------- |
| `/index.html`                                 | n/a (no slash form)                        | 301 → /?utm_source=t&x=1 → 200                              |
| `/services/basement-renovation/`              | 301 → /services/basement-renovations → 200 | 301 → /services/basement-renovations?utm_source=t&x=1 → 200 |
| `/services/basement-finishing/`               | 301 → /services/basement-renovations → 200 | 301 → /services/basement-renovations?utm_source=t&x=1 → 200 |
| `/services/tile-installation/`                | 200 (canonical, no redirect)               | 301 → /services/tile-installation?utm_source=t&x=1 → 200    |
| `/services/kitchen-and-bathroom-renovations/` | 301 → /#services → 200                     | 301 → /?utm_source=t&x=1#services → 200                     |
| `/services/remodeling-services/`              | 301 → /#services → 200                     | 301 → /?utm_source=t&x=1#services → 200                     |
| `/galleries/kitchen-and-bath/`                | 301 → /our-work → 200                      | 301 → /our-work?utm_source=t&x=1 → 200                      |
| `/galleries/residential-projects/`            | 301 → /our-work → 200                      | 301 → /our-work?utm_source=t&x=1 → 200                      |
| `/contact/`                                   | 301 → /#estimate → 200                     | 301 → /?utm_source=t&x=1#estimate → 200                     |
| `/services/custom-home-building/`             | 404                                        | 404                                                         |
| `/services/commercial-construction/`          | 404                                        | 404                                                         |
| `/galleries/commercial-builds/`               | 404                                        | 404                                                         |
| `/reviews/`                                   | 404                                        | 404                                                         |
| `/services/gener/`                            | 404                                        | 404                                                         |

Other normalization results: `/our-work/?a=1`, `/services/kitchen-renovations/?a=1` and `/service-areas/canton-mi/?a=1` each return one 301 to the non-slash URL with the query preserved, then 200. `/this-page-does-not-exist/` returns 301 then 404. A `POST` to a slash URL never receives a 301. `//evil.example/` and `/\evil.example/` never produce an off-site redirect.

#### Verified locally vs still requiring a real Vercel deployment

| Behavior                                                                                                                                                                                                                   | Status                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Redirect status, destination, hops, query preservation, 404s, canonical pages (`vite preview` and the Vercel-preset function output)                                                                                       | **Verified locally**                                                                                      |
| Sitemap in a simulated production build (placeholder domain): 14 URLs, no legacy URL, all 14 pages 200 with self-canonical and no robots meta                                                                              | **Verified locally** (scratch copy only; real config untouched)                                           |
| Anchors `/#services` and `/#estimate` scroll into view after redirect                                                                                                                                                      | **Verified locally** (Chromium and WebKit)                                                                |
| Real Vercel routing: that Vercel forwards slash and legacy paths to the function unchanged and does not add its own redirect, that 301 responses are not cached or rewritten by the edge, and that `HEAD` behaves the same | **Needs testing on a Vercel preview.** Run `node scripts/test-redirects.mjs https://<preview>.vercel.app` |
| `www` to apex and HTTP to HTTPS, and the exact `Location` host (rules emit relative `Location` values)                                                                                                                     | **Needs testing** once the production domain is attached (platform domain setting, not app code)          |
| Google's handling, recrawl and indexing                                                                                                                                                                                    | **Not verifiable until launch**                                                                           |

#### Original proposal (2026-12-29) and what changed

The table below is the original proposal. Changes in the implementation: `/services/kitchen-and-bathroom-renovations/` and `/services/remodeling-services/` go to `/#services` (not the kitchen page and `/`); `/reviews/` is a genuine 404, not a redirect to `/`; the "410 or 404" rows are 404; `/sitemap` was **not** implemented because `sitemap.xml` does not exist on staging; the framework's temporary 307 trailing-slash redirect is replaced by a permanent 301.

### Principles (original proposal)

- Single-hop redirects only. Destinations are the **non-trailing-slash** forms the new site actually serves.
- **VERIFIED problem:** the new site answers trailing-slash URLs (for example `/our-work/`) with a **307 temporary** redirect to the non-slash path. Every legacy URL ends in a slash. A redirect that targets a slash URL, or relies on the app to normalize, creates a chain (301 then 307). Make each legacy rule point straight at the final non-slash URL. Also consider making the new site's slash normalization permanent (308) or relying on canonicals. That is a code change needing approval.
- Vercel `redirects` with `permanent: true` send **308**. Google treats 308 like 301, so "301" below means "permanent". Whether a rule written without a trailing slash also matches the slash form should be tested on a preview deployment (ASSUMPTION until tested).
- Do not redirect discontinued services with no relevant replacement to the homepage. Use 404 or **410 Gone**. A 410 needs a small server route or a Nitro route rule rather than a plain redirect, so 404 is the simpler default.
- Preserve query strings (UTM and similar); verify on a preview. Keep the homepage URL unchanged.
- Apex is canonical. `www` → apex and HTTP → HTTPS are done by the platform domain settings (single hop to `https://corridorcustomsllc.com/`).
- Redirect-loop check: no destination below appears as a source, and none ends in a slash.

### Mapping table

| #   | Legacy URL                                    | Proposed destination             | Status           | Reason                                                                                                                                                                     | Confidence  | Owner confirmation?                                                 |
| --- | --------------------------------------------- | -------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------- |
| 1   | `/`                                           | `/`                              | none (200)       | Homepage URL preserved                                                                                                                                                     | High        | No                                                                  |
| 2   | `/index.html`                                 | `/`                              | 301              | Duplicate of home                                                                                                                                                          | High        | No                                                                  |
| 3   | `/services/basement-renovation/`              | `/services/basement-renovations` | 301              | Same service, near-identical name                                                                                                                                          | High        | No                                                                  |
| 4   | `/services/kitchen-and-bathroom-renovations/` | `/services/kitchen-renovations`  | 301              | One legacy page split into two on the new site. Kitchen is first in the old name. (Bathroom is the alternative.)                                                           | Medium      | Optional (bathroom is the alternative)                              |
| 5   | `/services/basement-finishing/`               | `/services/basement-renovations` | 301              | Closest topical match; the new page does not claim "finishing"                                                                                                             | Medium      | **Yes** (is finishing offered?)                                     |
| 6   | `/services/tile-installation/`                | `/services/tile-installation`    | 301              | Direct replacement: same service, now with its own page (owner confirmed tile installation is offered). **Updated 2026-12-30** (was a partial match to the bathroom page). | High        | No                                                                  |
| 7   | `/services/remodeling-services/`              | `/`                              | 301              | Generic remodeling intent. The homepage is the whole-home remodeling overview and there is no better page.                                                                 | Medium–Low  | **Yes**                                                             |
| 8   | `/galleries/kitchen-and-bath/`                | `/our-work`                      | 301              | Portfolio replaces galleries                                                                                                                                               | Medium–High | No                                                                  |
| 9   | `/galleries/residential-projects/`            | `/our-work`                      | 301              | Same                                                                                                                                                                       | Medium–High | No                                                                  |
| 10  | `/contact/`                                   | `/` (optionally `/#estimate`)    | 301              | The legacy site already sent this to `/#contact`. The estimate form is on the home page.                                                                                   | Medium–High | No                                                                  |
| 11  | `/reviews/`                                   | `/`                              | 301              | Page is empty ("No review links configured"). It is a brand-navigational page and the home page is the closest.                                                            | Low         | **Yes** (alternatively return 410 until a real reviews page exists) |
| 12  | `/services/custom-home-building/`             | none                             | **410** (or 404) | No equivalent; do not redirect to an unrelated page                                                                                                                        | n/a         | **Yes** (is it still offered?)                                      |
| 13  | `/services/commercial-construction/`          | none                             | **410** (or 404) | No equivalent; commercial work is not published                                                                                                                            | n/a         | **Yes**                                                             |
| 14  | `/galleries/commercial-builds/`               | none                             | **410** (or 404) | No equivalent                                                                                                                                                              | n/a         | **Yes**                                                             |
| 15  | `/services/gener/`                            | none                             | **410** (or 404) | Truncated, near-empty page                                                                                                                                                 | n/a         | **Yes** (what was "Gener"?)                                         |
| 16  | `/sitemap`                                    | `/sitemap.xml`                   | 301              | Legacy convenience redirect (optional)                                                                                                                                     | High        | No                                                                  |
| 17  | Non-slash variants of 3 to 15                 | same as the slash rule           | same             | The legacy site returned 404 for these, so there is no equity. Handle them only if the platform matches both forms.                                                        | n/a         | No                                                                  |
| 18  | Any other path                                | default 404                      | 404              | Real 404 page already exists                                                                                                                                               | n/a         | No                                                                  |

### Updated recommendations after the 2026-12-30 owner responses

| Legacy page                                                           | Recommendation                                                            | Change from the earlier proposal                                                                                                                    |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/services/tile-installation/`                                        | 301 to `/services/tile-installation`                                      | **Changed** from the bathroom page to a direct replacement                                                                                          |
| `/services/kitchen-and-bathroom-renovations/`                         | 301 to `/services/kitchen-renovations` (bathroom page is the alternative) | Unchanged. Tile and carpentry are not better matches                                                                                                |
| `/services/basement-renovation/`                                      | 301 to `/services/basement-renovations`                                   | Unchanged                                                                                                                                           |
| `/services/basement-finishing/`                                       | 301 to `/services/basement-renovations`, after owner confirmation         | Unchanged                                                                                                                                           |
| `/services/remodeling-services/`                                      | 301 to `/` after owner confirmation                                       | Unchanged                                                                                                                                           |
| `/galleries/kitchen-and-bath/`, `/galleries/residential-projects/`    | 301 to `/our-work`                                                        | Unchanged. The portfolio filters (Bathrooms, Custom Carpentry, Tile Installation) are not separate URLs, so do not redirect to a filter             |
| `/contact/`, `/index.html`, `/sitemap`                                | As in the table                                                           | Unchanged                                                                                                                                           |
| `/services/custom-home-building/`                                     | **Pending.** Default 410 or 404                                           | **Not** redirected to custom carpentry: building a home is a different service. Redirect only if the owner confirms it is offered and a page exists |
| `/services/commercial-construction/`, `/galleries/commercial-builds/` | **Pending.** Default 410 or 404                                           | Unchanged                                                                                                                                           |
| `/services/gener/`                                                    | **Pending.** Default 410 or 404                                           | Unchanged. If the owner says it meant "General Contracting", decide then whether to add a page or retire it                                         |
| `/reviews/`                                                           | 301 to `/` (low confidence) or 410                                        | Unchanged                                                                                                                                           |
| `/services/custom-carpentry`, `/services/handyman-services`           | No legacy source                                                          | New pages. Do not point unrelated legacy URLs at them                                                                                               |

If the owner confirms a service is still offered, a dedicated page can be created later and the rule re-pointed. **Do not** create thin pages only to receive redirects.

## 6. Production SEO readiness assessment

Findings come from the repository and a local simulation: a scratch copy built with a placeholder domain and indexing on. The real configuration was **not** touched.

**What changes at launch (exactly):**

1. `src/config/site.config.json` → `seo.siteUrl` = `https://corridorcustomsllc.com` (apex, no trailing slash, matching the legacy canonical host) and `seo.allowIndexing` = `true`. **APPROVAL.**
2. `googleSiteVerification`: leave empty if the existing DNS TXT verification is kept. The legacy pages carry no meta tag, so the DNS TXT record is the only verification method evident in the data.
3. Rebuild. The build then writes `public/sitemap.xml` (14 URLs) and an Allow robots.txt that points to it.

**VERIFIED in the simulation:**

- Every page has a self-referencing canonical on the production host, and `og:url` equals it.
- `og:image` is absolute.
- There is no robots meta tag.
- The robots.txt is `Allow: /` plus the Sitemap line, and the sitemap lists 14 URLs.
- `HomeAndConstructionBusiness` is emitted once, with absolute `url`, `image` and `logo`, and `WebSite` is also present. It is the same schema type as the legacy site, which is good for continuity.
- The service and city pages carry `Service` and `BreadcrumbList` with absolute URLs, and there is no duplicate `LocalBusiness`.
- With the current config (staging): `noindex, nofollow`, Disallow-all robots.txt, no sitemap, no canonicals.

**Issues and risks (VERIFIED unless marked):**

- **Staging protection is a config flag, not host-aware (VERIFIED in `src/lib/seo.ts`).** Once `allowIndexing` is true in the repository, every Vercel preview deployment and the production `*.vercel.app` alias would be built indexable. Canonicals to the production domain reduce the harm but do not prevent it. ASSUMPTION: Vercel adds `X-Robots-Tag: noindex` to preview deployments by default; confirm with `curl -I` on a preview before relying on it. Recommended fix (needs approval): make noindex depend on the deployment environment (for example, production only), or add an `X-Robots-Tag` header for non-production hosts.
- **Trailing-slash 307** (section 5).
- The business entity has no `sameAs` (no verified social URLs) and uses the phone format `(248) 765-6740` rather than E.164. The legacy entity used `+12489858381`. This is cosmetic; leave it unless the number changes.
- No `FAQPage` markup (intentional; the visible FAQ text matches no schema).
- No analytics or GTM on the new site (the legacy GTM container will stop firing).
- The new sitemap has no `lastmod`. Fine.
- The legacy `/index.html` and trailing-slash behaviors have no equivalent on the new site (handled in section 5).
- **Not verifiable here:** that Google has indexed any URL; ranking positions; Search Console data; Google Business Profile contents.

## 7. DNS and domain findings (VERIFIED)

- **The nameservers are Cloudflare** (`oswald.ns.cloudflare.com`, `margot.ns.cloudflare.com`), and public WHOIS lists **Registrar: Cloudflare, Inc.** (creation 2026-10-29, expiry 2027-10-29). The request said the domain was transferred to Namecheap. Public records did not show that at capture time (registry data can lag for days). **Confirm at the registrar where DNS is actually edited.** If the nameservers stay on Cloudflare, records must be changed in Cloudflare. If they move to Namecheap, copy every record first.
- Current records: apex `A 35.199.58.156` (the legacy host); `www` is a CNAME to the apex; `MX 1 aspmx.l.google.com.` (a single Google MX); `TXT google-site-verification=KVrjI68vJPH4fcNqPb0qjmjes7cS6BRbc1rpZkX6Lts`. No SPF (`v=spf1`), no `_dmarc` record, and no DKIM at common selectors were found. A DKIM selector I did not guess could still exist.
- ASSUMPTION: the email address is a `@gmail.com` address, so the domain MX may be unused or only forwarding. Do not delete it without asking.

## 8. Launch blockers and decisions

**Blockers (must be resolved before DNS cutover):**

1. **Lead delivery is connected to Formspree but not fully verified.** Formspree accepted a live test submission, but delivery of the notification email to the Corridor Customs inbox has not been confirmed. The legacy site's text-us and call buttons and its form go through Topline Pro. Switching DNS removes that channel. Confirm the Formspree notification reaches the owner before switching DNS. OWNER CHECK.
2. ~~Phone number~~ **Resolved:** (248) 765-6740 confirmed. Remaining: decide what happens to the legacy number (248) 985-8381 and update listings.
3. **NAP alignment.** Howell is the primary location. Align the Google Business Profile (name, service area, phone, hours) with the website.
4. **Service decisions** for Custom Home Building, Commercial Construction (and its gallery), the truncated "Gener" page, Remodeling Services and Basement Finishing, which decide rows 5, 7 and 11 to 15 of the redirect table (the Tile Installation question is resolved).
5. **DNS control.** Confirm the registrar and where DNS lives (Cloudflare vs Namecheap).
6. **Approve the production config change** and a **host-aware indexing guard** for previews.
7. **Redirects are implemented locally but not deployed or approved.** Test on a Vercel preview (`node scripts/test-redirects.mjs <preview URL>`) and get approval before launch. The 404 dispositions for the five pending legacy pages need owner confirmation.

**Should be decided (not blocking):** "insured / locally owned / free estimate" claims, service-area additions (8 missing communities), Facebook and Google profile URLs for `sameAs`, privacy and terms pages (needed if SMS follow-up is planned), analytics (GTM or other), a real reviews presence, whether to make the trailing-slash redirect permanent.

## 9. Migration launch checklist

**Before cutover**

- [ ] Export Search Console data for any existing property (Performance by page and query, Pages indexing report, Links). Do this _before_ anything changes. Also record Google Business Profile details (name, address, phone, website, hours, categories, services).
- [ ] Record all current DNS records (section 7 has them). Lower the TTL on apex and www to about 300 seconds a day or more in advance.
- [ ] Keep the legacy hosting subscription active for at least 30 days after launch (rollback and access to the old form data).
- [ ] Approve and apply the production config (`siteUrl`, `allowIndexing`), the redirects, the form connection and the preview-indexing guard on a **branch/preview first**.
- [ ] On a Vercel preview, test each row of the redirect table, including `?utm_source=x`, slash and non-slash forms, and that no redirect chains or loops exist. Test 404/410 pages. Confirm the preview sends `noindex`.
- [ ] Test the estimate form end to end with a real inbox. Confirm lead email delivery, the success state, and the failure state.
- [ ] Add the domains in Vercel (apex and `www`, with `www` redirecting to apex). Note the DNS values Vercel shows for this project (commonly an A record `76.76.21.21` and a CNAME `cname.vercel-dns.com`; use the dashboard's values, not these). If the DNS stays on Cloudflare, set these records to DNS-only (grey cloud) to avoid proxy interference with certificate issuance.

**Cutover**

- [ ] Change only the apex `A` and `www` records. **Do not touch** the MX, SPF, DKIM, DMARC or `google-site-verification` TXT records, or anything else.
- [ ] Wait for Vercel to show the domain as valid and for the certificate to be issued. Verify HTTPS on both hostnames.

**Immediately after**

- [ ] `curl -I` every legacy URL: expect the planned 301/308, 410 or 404 with one hop. Check `http://` and `www` variants.
- [ ] Check `/robots.txt` (Allow plus Sitemap), `/sitemap.xml` (14 URLs), canonicals, `og:url`, and that no page has `noindex`. Spot check structured data in Google's Rich Results Test.
- [ ] Verify `X-Robots-Tag`/noindex is **still** present on preview and `*.vercel.app` hosts.
- [ ] Submit `https://corridorcustomsllc.com/sitemap.xml` in Search Console (the DNS TXT should keep the domain property verified). Use URL Inspection on the home page and the main service pages.
- [ ] Place a test phone call and a test form submission. Confirm email still works (MX unchanged).

**First 2 to 8 weeks**

- [ ] Monitor Search Console Pages (indexed and excluded, 404s, redirect errors), Crawl stats and Performance by query and page. Compare with the exported baseline.
- [ ] Expect some fluctuation. Track the former service-page queries (basement, tile, remodeling) and the "Royal Oak" queries.
- [ ] Fix any legacy URLs that still receive traffic and show as 404.

**Rollback plan**

- Keep the old records written down: apex `A 35.199.58.156`, `www` CNAME to apex. To roll back, restore those records (with the low TTL it takes effect within minutes) and remove the domains from Vercel if needed. The legacy site stays up as long as its subscription is active. Redirects live in the new deployment, so a DNS rollback removes them automatically.

## 10. Files created by this audit

`docs/SEO-MIGRATION.md` (this file) and `docs/legacy-site/` (sitemap.xml, robots.txt, crawl.json, crawl.py, dns-and-redirect-snapshot.txt, pages/_.md, html/_.html.gz). The 2026-12-30 update changed only this file's text; the preserved legacy data is unchanged.
