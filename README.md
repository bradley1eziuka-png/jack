# Corridor Customs website

Residential remodeling site for Corridor Customs LLC (Howell, MI). TanStack Start + React + Tailwind v4, deployable to Vercel.

```bash
npm ci             # install exactly what package-lock.json pins
npm run dev        # local dev server (works with the patched TanStack versions)
npm run build      # production build (robots.txt / sitemap.xml are served per request, not built)
npm run typecheck && npm run lint
npm run check      # pre-launch checklist
```

**Package manager: npm.** `package-lock.json` is the only lockfile and is authoritative. Do not add `bun.lock`, `yarn.lock` or `pnpm-lock.yaml`: Vercel picks its installer from whichever lockfile it finds, and a second lockfile can install different (possibly vulnerable) versions. (`bunfig.toml` is only read by Bun and is ignored by npm and Vercel.)

## Dependencies and builds

- The TanStack packages (`@tanstack/react-start`, `react-router`, `router-plugin`) are pinned to the security-patched versions in `package.json`. Do not downgrade them.
- `@leadconnector/vite-tanstack-config` is 0.3.3. Version 0.3.2 threw on the patched TanStack code and broke `npm run dev`; 0.3.3 fixes that.
- Both builds pass: the normal build (`npm run build`) and the Vercel-preset build (`DEPLOY_TARGET=vercel npm run build`; Vercel sets `VERCEL` itself, so no setup is needed there).
- `vite` is pinned at 8.1.7. Vite 8.4.x currently needs a newer `rolldown` than the `overrides` entry in `package.json` (1.2.1), so upgrade both together and re-test the build.
- Run `npm audit` after dependency changes; see the notes in LAUNCH-NOTES.md for what is intentionally left open.

All business facts live in `src/config/site.config.json`; default copy in `src/config/defaults.ts`; services in `src/lib/services-data.ts`; photos in `src/lib/photos.ts`; portfolio projects in `src/lib/projects.ts`; service-area city pages in `src/config/service-area-pages.json` (see SEO-NOTES.md).

## Before launch (see also LAUNCH-NOTES.md)

- **Estimate form → Formspree.** Connected (`form.provider: formspree`, `formspreeId` in site.config.json). Success is shown only after Formspree answers 2xx with `ok:true`; any failure shows the honest error with the phone number and keeps the visitor's entries. Notification-email delivery still needs confirming in the Formspree dashboard (see LAUNCH-NOTES.md). Switching `provider` back to `demo` makes the form report "not connected" and never success.
- **Legacy redirects.** Old corridorcustomsllc.com URLs are mapped in `src/config/legacy-redirects.json` and applied server-side in `src/server.ts` (301s, plus real 404s for retired pages). Test with `node scripts/test-redirects.mjs <base URL>`. See docs/SEO-MIGRATION.md section 5.
- **Domain / indexing.** `seo.siteUrl` is `https://corridorcustomsllc.com` and `seo.allowIndexing` is true, but only requests for that exact host are indexable; every other host (Vercel URLs, previews, localhost) gets noindex via `X-Robots-Tag` and a robots meta tag (`src/lib/indexing.ts`, `src/server.ts`). `robots.txt` and `sitemap.xml` are generated per request. Tests: `node scripts/test-indexing.mjs`, `node scripts/audit-seo.mjs`.
- The phone number (248) 765-6740 and hours (Mon to Fri, 8 AM to 5 PM) are owner-confirmed. They live only in `site.config.json`.

## Photos and portfolio

Projects (`src/lib/projects.ts`) group every photo of a real renovation; the homepage "Our Work", the six service pages, and `/our-work` all read from that list. Photos are processed from the client's folder by `scripts/process-photos.py` using `content/published-photos.json`; see `docs/PHOTO-INVENTORY.md` for the full inventory, decisions, and the add-photos checklist. A project is marked `completed` only when its photos show finished work; otherwise it is labelled **In Progress**.

Project status is `completed`, `in-progress` (shown with an **In Progress** badge) or `unconfirmed` (photos show the work but completion has not been confirmed; no badge). Finished projects always sort ahead of in-progress ones.

### Image sizes

`scripts/process-photos.py` writes up to four renditions per photo: `-xs` (400px short edge, two-column phone cards), `-sm` (720px), `-md` (1080px, full-width phone cards) and the full size (1500px). The `srcset` is built from whatever exists (`photoSrcSet` in `src/lib/photos.ts`), and project cards scale `sizes` by how much of a landscape photo is cropped to fit the 4:5 card. Re-running the script is deterministic: unchanged photos produce identical files. Original photographs are only ever read, never modified.

**Videos:** `scripts/process-videos.sh` (needs ffmpeg + cwebp) converts client clips to H.264 MP4 (720px wide, audio removed) with a WebP poster in `public/videos/`; entries live in `src/lib/project-videos.ts` and are attached to a project via its `videos` field. Players are click-to-play with `preload="none"`, appear in the project viewer, and in a lazily mounted "Project Videos" section on `/our-work`. A project's optional `sequence` sets the chronological photo order in the viewer.
