// Page-by-page SEO audit. Usage:
//   node scripts/audit-seo.mjs <connectUrl> [--host <hostname>]
// Fetches /sitemap.xml and every page it lists (plus /privacy-policy and a 404),
// sending `Host: <hostname>` (default: the production host from site.config.json)
// so a local build can be audited as production. Exit code 1 on any failure.
import http from "node:http";
import https from "node:https";
import { readFileSync } from "node:fs";

const cfg = JSON.parse(readFileSync(new URL("../src/config/site.config.json", import.meta.url)));
const ORIGIN = cfg.seo.siteUrl.replace(/\/+$/, "");
const args = process.argv.slice(2);
const connect = new URL(args[0] ?? "http://localhost:4173");
const hostFlag = args.indexOf("--host");
const host = hostFlag >= 0 ? args[hostFlag + 1] : new URL(ORIGIN).hostname;

function get(path) {
  return new Promise((resolve, reject) => {
    const lib = connect.protocol === "https:" ? https : http;
    lib
      .request({ host: connect.hostname, port: connect.port, path, headers: { host } }, (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
      })
      .on("error", reject)
      .end();
  });
}

let failed = 0;
const out = [];
const ok = (name, cond, detail = "") => {
  if (!cond) failed++;
  out.push(`${cond ? "PASS" : "FAIL"}  ${name}${detail ? "  " + detail : ""}`);
};
const attr = (re, html) => [...html.matchAll(re)].map((m) => m[1]);
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const sm = await get("/sitemap.xml");
ok(
  "sitemap.xml 200 application/xml",
  sm.status === 200 && /^application\/xml/.test(sm.headers["content-type"] ?? ""),
);
const locs = attr(/<loc>([^<]*)<\/loc>/g, sm.body);
ok(
  "sitemap lists 14 URLs, all canonical https production URLs, no trailing slash",
  locs.length === 14 &&
    locs.every((u) => u === ORIGIN || (u.startsWith(ORIGIN + "/") && !u.endsWith("/"))),
  `n=${locs.length}`,
);
ok("sitemap has no duplicate URLs", new Set(locs).size === locs.length);

const pages = locs.map((u) => ({ url: u, path: u === ORIGIN ? "/" : u.slice(ORIGIN.length) }));
const titles = new Map(),
  descs = new Map(),
  internal = new Set();
const FORBIDDEN_LD =
  /aggregateRating|"review"|streetAddress|priceRange|"geo"|founder|"award"|warranty|licen[sc]e|insured/i;
const BAD_HOST =
  /vercel\.app|localhost|(?<!@)example\.(com|test|org)|example-corridor|\.invalid\b|127\.0\.0\.1/i;

for (const { url, path } of pages) {
  const t = `[${path}]`;
  const r = await get(path);
  const h = r.body;
  ok(`${t} 200, no redirect`, r.status === 200 && !r.headers.location, String(r.status));
  ok(
    `${t} indexable: no robots noindex meta, no X-Robots-Tag`,
    !/name="robots"/.test(h) && !r.headers["x-robots-tag"],
  );
  const canon = attr(/<link rel="canonical" href="([^"]*)"/g, h);
  ok(
    `${t} exactly one self-referencing absolute canonical`,
    canon.length === 1 && canon[0] === url,
    canon.join(),
  );
  const title = decode(h.match(/<title>([^<]*)/)?.[1] ?? "");
  const desc = decode(h.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  ok(
    `${t} title present (≤ 70 chars)`,
    title.length > 0 && title.length <= 70,
    `${title.length}: ${title}`,
  );
  ok(
    `${t} description present (50–200 chars)`,
    desc.length >= 50 && desc.length <= 200,
    String(desc.length),
  );
  titles.set(title, [...(titles.get(title) ?? []), path]);
  descs.set(desc, [...(descs.get(desc) ?? []), path]);
  const h1 = attr(/<h1[^>]*>([\s\S]*?)<\/h1>/g, h).map((x) =>
    decode(x.replace(/<[^>]+>/g, "")).trim(),
  );
  ok(`${t} exactly one non-empty H1`, h1.length === 1 && h1[0].length > 3, h1.join(" | "));
  ok(
    `${t} og:url = canonical, og:title/description/image/type/site_name present`,
    attr(/property="og:url" content="([^"]*)"/g, h)[0] === url &&
      /property="og:title"/.test(h) &&
      /property="og:description"/.test(h) &&
      /property="og:type"/.test(h) &&
      /property="og:site_name"/.test(h) &&
      (attr(/property="og:image" content="([^"]*)"/g, h)[0] ?? "").startsWith(ORIGIN + "/"),
  );
  ok(
    `${t} twitter card tags present`,
    /name="twitter:card"/.test(h) &&
      /name="twitter:title"/.test(h) &&
      /name="twitter:image"/.test(h),
  );
  ok(
    `${t} no placeholder / vercel / localhost URLs anywhere in the HTML`,
    !BAD_HOST.test(h),
    (h.match(BAD_HOST) ?? [])[0],
  );

  // structured data
  const lds = attr(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, h).map((s) => {
    try {
      return JSON.parse(decode(s));
    } catch {
      return null;
    }
  });
  ok(`${t} all JSON-LD blocks parse`, lds.length > 0 && lds.every(Boolean), `n=${lds.length}`);
  const flat = lds.filter(Boolean).flatMap((x) => (x["@graph"] ? x["@graph"] : [x]));
  const biz = flat.find((x) => x["@type"] === "HomeAndConstructionBusiness");
  ok(
    `${t} business entity: name, phone, hours Mon–Fri 08:00–17:00, Howell MI`,
    biz?.legalName === "Corridor Customs LLC" &&
      biz.name === "Corridor Customs" &&
      biz.telephone === "(248) 765-6740" &&
      biz.url === ORIGIN &&
      biz["@id"] === `${ORIGIN}/#business` &&
      JSON.stringify(biz.openingHoursSpecification) ===
        JSON.stringify([
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:00",
          },
        ]) &&
      biz.address?.addressLocality === "Howell" &&
      biz.address?.addressRegion === "MI" &&
      !biz.address?.streetAddress,
  );
  ok(
    `${t} no fabricated ratings/reviews/street/geo/price/founder/licence/warranty claims`,
    !FORBIDDEN_LD.test(JSON.stringify(flat)),
  );
  if (path.startsWith("/services/") || path.startsWith("/service-areas/")) {
    const svc = flat.find((x) => x["@type"] === "Service");
    ok(
      `${t} Service JSON-LD with provider and production URL`,
      svc?.provider?.["@id"] === `${ORIGIN}/#business` && svc.url === url,
      svc?.url,
    );
  }
  const bc = flat.find((x) => x["@type"] === "BreadcrumbList");
  if (path === "/") ok(`${t} home has no breadcrumb`, !bc);
  else
    ok(
      `${t} breadcrumb: Home → page, absolute production URLs`,
      bc?.itemListElement?.at(-1)?.item === url && bc.itemListElement[0].item === ORIGIN,
      bc?.itemListElement?.map((i) => i.item).join(" > "),
    );

  for (const href of attr(/<a [^>]*href="(\/[^"#?]*)/g, h)) internal.add(href);
}

for (const [map, label] of [
  [titles, "title"],
  [descs, "description"],
]) {
  const dupes = [...map].filter(([, ps]) => ps.length > 1);
  ok(
    `all ${label}s unique across ${pages.length} pages`,
    dupes.length === 0,
    dupes.map(([k, ps]) => ps.join("+")).join("; "),
  );
}

// internal links: direct (no slash, no redirect), all 200
const files = /\.(png|jpe?g|webp|svg|ico|mp4|webm|woff2?|css|js|txt|xml)$/i;
const links = [...internal].filter((l) => !files.test(l));
let badLinks = [];
for (const l of links) {
  if (l.length > 1 && l.endsWith("/")) badLinks.push(`${l} (trailing slash)`);
  const r = await get(l);
  if (r.status !== 200) badLinks.push(`${l} → ${r.status}`);
}
ok(
  `internal links (${links.length} unique): direct, canonical form, all 200`,
  badLinks.length === 0,
  badLinks.join("; "),
);
ok(
  "legacy URLs are not linked internally",
  ![...internal].some((l) =>
    /basement-renovation$|basement-finishing|kitchen-and-bathroom|remodeling-services|galleries|index\.html|\/contact$|\/reviews/.test(
      l,
    ),
  ),
);

// privacy policy: public, indexable, noindex-free, but intentionally not in the sitemap
const pp = await get("/privacy-policy");
ok(
  "/privacy-policy 200, indexable, self canonical, one H1, in footer link",
  pp.status === 200 &&
    !/name="robots"/.test(pp.body) &&
    attr(/rel="canonical" href="([^"]*)"/g, pp.body)[0] === `${ORIGIN}/privacy-policy` &&
    (pp.body.match(/<h1/g) ?? []).length === 1,
);
ok("/privacy-policy is not in the sitemap (by design)", !locs.some((u) => u.includes("privacy")));
const home = await get("/");
ok(
  "footer and estimate form link to /privacy-policy",
  (home.body.match(/href="\/privacy-policy"/g) ?? []).length >= 2,
  String((home.body.match(/href="\/privacy-policy"/g) ?? []).length),
);

console.log(out.join("\n"));
console.log(`\n${out.length - failed}/${out.length} passed${failed ? `, ${failed} FAILED` : ""}`);
process.exit(failed ? 1 : 0);
