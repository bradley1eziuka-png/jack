# Launch notes

1. Confirm public phone number (provisional: (248) 765-6740) and email.
2. Connect the estimate form (Formspree ID or GoHighLevel inbound-webhook URL) in `src/config/site.config.json` → `form`. Test with a real Corridor Customs inbox.
3. Add a privacy policy / terms page if SMS or marketing follow-up is planned; the form only says "you agree to be contacted about your project".
4. Buy/connect domain; set `seo.siteUrl` and `seo.allowIndexing: true`; rebuild; submit sitemap. Regenerate `public/brand/og-image.jpg` is already branded; og:image becomes absolute once siteUrl is set.
5. The business street address is intentionally NOT in the site or structured data. Add to `business.address.street` only if the owner confirms it's public.
6. Add social URLs to `business.social` only when verified.
7. Owner to confirm photo pairs/labels (see report) and approve use of all photos.
8. The `@leadconnector/*` packages are build tooling in package.json/vite.config.ts, not customer-facing; swap for plain TanStack Start config if desired.

See `SEO-NOTES.md` for the keyword map, indexing policy, and the go-live / Search Console checklist.
