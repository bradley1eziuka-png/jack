// Runs before `npm run build`. While seo.allowIndexing is false it writes a
// Disallow-all robots.txt. Once indexing is enabled (and seo.siteUrl is set) it
// writes public/sitemap.xml and an Allow robots.txt that points at it.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const siteUrl = (config.seo?.siteUrl ?? "").replace(/\/+$/, "");

const areaPages = JSON.parse(
  readFileSync(join(root, "src/config/service-area-pages.json"), "utf8"),
).pages;

const SERVICE_PATHS = {
  kitchen: "kitchen-renovations",
  bathroom: "bathroom-renovations",
  basement: "basement-renovations",
  carpentry: "custom-carpentry",
  tile: "tile-installation",
  handyman: "handyman-services",
};

const robotsPath = join(root, "public/robots.txt");
const allowIndexing = config.seo?.allowIndexing === true;

// Pre-launch / staging: block all crawlers, publish no sitemap.
if (!allowIndexing) {
  writeFileSync(
    robotsPath,
    "# Staging / pre-launch: do not index.\n# To go live, set seo.allowIndexing to true and seo.siteUrl in src/config/site.config.json.\nUser-agent: *\nDisallow: /\n",
  );
  console.log("[seo] seo.allowIndexing is false — robots.txt blocks all crawlers, no sitemap.");
  process.exit(0);
}

if (!siteUrl) {
  console.log(
    "[seo] seo.allowIndexing is true but seo.siteUrl is empty — set the production domain.",
  );
  process.exit(1);
}

const paths = [
  "/",
  "/service-areas",
  "/our-work",
  ...areaPages.map((a) => `/service-areas/${a.slug}`),
  ...config.services.enabled.map((k) => `/services/${SERVICE_PATHS[k]}`),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteUrl}${p === "/" ? "" : p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(root, "public/sitemap.xml"), xml);
writeFileSync(robotsPath, `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`[seo] wrote sitemap.xml (${paths.length} URLs) for ${siteUrl}`);
