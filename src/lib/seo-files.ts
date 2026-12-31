// robots.txt and sitemap.xml, generated per request so they can depend on the
// host (see indexing.ts). Nothing is written to public/.
import { AREA_PAGES } from "./service-areas";
import { SERVICE_LIST } from "./services-data";
import { PRODUCTION_ORIGIN } from "./indexing";

/** Every canonical, indexable page. /privacy-policy is deliberately not listed. */
export function sitemapPaths(): string[] {
  const paths = [
    "/",
    "/service-areas",
    "/our-work",
    ...AREA_PAGES.map((a) => a.path),
    ...SERVICE_LIST.map((s) => s.path),
  ];
  return [...new Set(paths)];
}

export function sitemapXml(): string {
  // No <lastmod>: there is no reliable per-page modification date, and a
  // fabricated one is worse than none.
  const urls = sitemapPaths().map(
    (p) => `  <url><loc>${PRODUCTION_ORIGIN}${p === "/" ? "" : p}</loc></url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export function robotsTxt(isProduction: boolean): string {
  if (isProduction) {
    return `User-agent: *\nAllow: /\n\nSitemap: ${PRODUCTION_ORIGIN}/sitemap.xml\n`;
  }
  // Non-production hosts are NOT disallowed: crawlers must be able to fetch the
  // pages to see the noindex meta tag and X-Robots-Tag header. Indexing is
  // blocked there, not crawling.
  return "# Non-production host: pages are served with noindex (robots meta and X-Robots-Tag).\n# Crawling is allowed so crawlers can see those directives.\nUser-agent: *\nAllow: /\n";
}
