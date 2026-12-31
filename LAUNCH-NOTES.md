# Launch notes

1. Public phone number (248) 765-6740 and hours Monday to Friday 8 AM to 5 PM are owner-confirmed (2026-12-30). Confirm the public email, and decide what happens to the legacy site's phone number, (248) 985-8381.
2. **Estimate form is connected to Formspree** (`form.provider: formspree`, endpoint `https://formspree.io/f/xvkryand`; the ID is a public endpoint, not a secret). One live test submission was accepted by Formspree (HTTP 200, `{"ok":true}`) on 2026-12-30, so **acceptance is verified**. **Email notification delivery is NOT yet verified**: confirm in the Formspree dashboard that the test submission is listed, that the notification email reaches the Corridor Customs inbox (check spam), and which recipient addresses are set on the form. GoHighLevel is not configured; the `ghl-webhook` provider still exists but is unused. Remove the synthetic "Arclo Integration Test" submission from the Formspree inbox, or ignore it.
3. Add a privacy policy / terms page if SMS or marketing follow-up is planned; the form only says "you agree to be contacted about your project".
4. Buy/connect domain; set `seo.siteUrl` and `seo.allowIndexing: true`; rebuild; submit sitemap. Regenerate `public/brand/og-image.jpg` is already branded; og:image becomes absolute once siteUrl is set.
5. The business street address is intentionally NOT in the site or structured data. Add to `business.address.street` only if the owner confirms it's public.
6. Add social URLs to `business.social` only when verified.
7. Owner to review `docs/PHOTO-INVENTORY.md`: confirm project groupings marked `?`, which projects are finished vs in progress, and whether any photos are of commercial or non-advertised work (reserved, not published).
8. The `@leadconnector/*` packages are build tooling in package.json/vite.config.ts, not customer-facing; swap for plain TanStack Start config if desired.
9. **Dependency audit.** `npm audit` reports one open finding: `zod` (direct dependency, 3.25.76), "memory exhaustion validating oversized constrained collections" (GHSA-mrhx-c7xc-m3w5, high). The only fix is zod 4, a breaking major upgrade (it also touches `@hookform/resolvers`), so it was left for an approved change. Practical risk is low: zod only validates the trusted `site.config.json` (`src/config/schema.ts`), never visitor input. Everything else flagged earlier was fixed with in-range updates.

See `SEO-NOTES.md` for the keyword map, indexing policy, and the go-live / Search Console checklist.
