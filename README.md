# Corridor Customs website

Residential remodeling site for Corridor Customs LLC (Howell, MI). TanStack Start + React + Tailwind v4, deployable to Vercel.

```bash
npm install
npm run dev        # preview
npm run build      # production build (prebuild writes robots.txt / sitemap)
npm run typecheck && npm run lint
npm run check      # pre-launch checklist
```

All business facts live in `src/config/site.config.json`; default copy in `src/config/defaults.ts`; services in `src/lib/services-data.ts`; photos in `src/lib/photos.ts`.

## Before launch (see also LAUNCH-NOTES.md)

- **Form is not connected.** Set `form.provider` + `formspreeId` or `webhookUrl` in site.config.json. Until then it shows "Form Not Connected Yet" and never reports success.
- **Domain / indexing.** The site is `noindex` and robots.txt is Disallow-all. When the domain is ready set `seo.siteUrl` (no trailing slash) and `seo.allowIndexing: true`, then rebuild. This enables canonical/og:url, sitemap.xml, and removes noindex.
- Confirm the phone number, (248) 765-6740, which was provided for lead alerts.
