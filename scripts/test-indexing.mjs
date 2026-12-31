// Host-aware indexing test. Usage:
//   node scripts/test-indexing.mjs <connectUrl> [--all-noindex]
// Connects to <connectUrl> (a local server running the built app, e.g. the Vercel
// function harness) but sends different Host / X-Forwarded-Host headers, and checks
// the robots meta, X-Robots-Tag, canonical, robots.txt and sitemap.xml for each.
//   --all-noindex  expect EVERY host (even the production one) to be noindex, for
//                  runs started with VERCEL_ENV=preview or allowIndexing=false.
// Against a real *.vercel.app URL only the deployment's own host is meaningful:
//   node scripts/test-indexing.mjs https://x.vercel.app --own-host-only
import http from "node:http";
import https from "node:https";
import { readFileSync } from "node:fs";

const cfg = JSON.parse(readFileSync(new URL("../src/config/site.config.json", import.meta.url)));
const PROD = new URL(cfg.seo.siteUrl).hostname;
const [, , connect = "http://localhost:4173", ...flags] = process.argv;
const allNoindex = flags.includes("--all-noindex");
const ownHostOnly = flags.includes("--own-host-only");
const target = new URL(connect);

function get(path, headers = {}, method = "GET") {
  return new Promise((resolve, reject) => {
    const lib = target.protocol === "https:" ? https : http;
    const req = lib.request(
      {
        host: target.hostname,
        port: target.port,
        path,
        method,
        headers: { ...headers },
        servername: target.hostname,
      },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
      },
    );
    req.on("error", reject);
    req.end();
  });
}

const rows = [];
let failed = 0;
function check(name, ok, detail = "") {
  if (!ok) failed++;
  rows.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  " + detail : ""}`);
}

const robotsMeta = (b) =>
  [...b.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]);
const canon = (b) => [...b.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
const ogUrl = (b) => [...b.matchAll(/<meta property="og:url" content="([^"]*)"/g)].map((m) => m[1]);
const title = (b) => b.match(/<title>([^<]*)/)?.[1];

// [label, headers, expectIndexable]
const prod = PROD;
const matrix = ownHostOnly
  ? [["own host", {}, false]]
  : [
      [`${prod}`, { host: prod }, true],
      [`${prod.toUpperCase()} (case)`, { host: prod.toUpperCase() }, true],
      [`${prod}:443 (port)`, { host: `${prod}:443` }, true],
      [`${prod}. (trailing dot)`, { host: `${prod}.` }, true],
      [`${prod} + X-Forwarded-Host ${prod}`, { host: prod, "x-forwarded-host": prod }, true],
      [`${prod}.evil.example`, { host: `${prod}.evil.example` }, false],
      [`evil${prod}`, { host: `evil${prod}` }, false],
      [`sub.${prod}`, { host: `sub.${prod}` }, false],
      ["jack-olive.vercel.app", { host: "jack-olive.vercel.app" }, false],
      [
        "jack-git-branch-team.vercel.app (preview)",
        { host: "jack-git-branch-team.vercel.app" },
        false,
      ],
      ["localhost:3000", { host: "localhost:3000" }, false],
      ["127.0.0.1", { host: "127.0.0.1" }, false],
      [
        `Host ${prod} but X-Forwarded-Host evil`,
        { host: prod, "x-forwarded-host": "evil.example" },
        false,
      ],
      [
        `Host vercel.app but X-Forwarded-Host ${prod}`,
        { host: "jack-olive.vercel.app", "x-forwarded-host": prod },
        false,
      ],
      [
        `Host ${prod} but malformed X-Forwarded-Host`,
        { host: prod, "x-forwarded-host": "bad host!" },
        false,
      ],
    ];

for (const [label, headers, wantIndexable] of matrix) {
  const indexable = wantIndexable && !allNoindex;
  const t = `[${label}]`;
  const home = await get("/services/tile-installation", headers);
  const xr = home.headers["x-robots-tag"];
  if (!indexable) {
    check(`${t} page: X-Robots-Tag noindex`, /noindex/i.test(xr ?? ""), xr);
    check(
      `${t} page: robots meta noindex`,
      robotsMeta(home.body).some((c) => /noindex/.test(c)),
      robotsMeta(home.body).join("|"),
    );
    check(
      `${t} page: no canonical / og:url`,
      canon(home.body).length === 0 && ogUrl(home.body).length === 0,
    );
  } else {
    check(`${t} page: no X-Robots-Tag`, !xr, xr);
    check(
      `${t} page: no noindex meta`,
      robotsMeta(home.body).length === 0,
      robotsMeta(home.body).join("|"),
    );
    check(
      `${t} page: self canonical + og:url on production host`,
      canon(home.body).join() === `https://${prod}/services/tile-installation` &&
        ogUrl(home.body).join() === `https://${prod}/services/tile-installation`,
      canon(home.body).join(),
    );
  }
  check(`${t} page: 200`, home.status === 200, String(home.status));
  const robots = await get("/robots.txt", headers);
  check(
    `${t} robots.txt: 200 text/plain`,
    robots.status === 200 && /^text\/plain/.test(robots.headers["content-type"] ?? ""),
  );
  check(`${t} robots.txt: never Disallow: /`, !/^\s*Disallow:\s*\/\s*$/m.test(robots.body));
  check(
    `${t} robots.txt: Sitemap line only on production`,
    indexable
      ? robots.body.includes(`Sitemap: https://${prod}/sitemap.xml`)
      : !/Sitemap:/i.test(robots.body),
  );
  const sm = await get("/sitemap.xml", headers);
  if (indexable) {
    const locs = [...sm.body.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
    check(
      `${t} sitemap.xml: 200 application/xml, 14 canonical https URLs`,
      sm.status === 200 &&
        /^application\/xml/.test(sm.headers["content-type"] ?? "") &&
        locs.length === 14 &&
        locs.every(
          (u) => (u.startsWith(`https://${prod}`) && !u.endsWith("/")) || u === `https://${prod}`,
        ),
      `${sm.status} n=${locs.length}`,
    );
    check(
      `${t} sitemap.xml: no lastmod, no legacy/privacy/404 URLs`,
      !/lastmod/.test(sm.body) &&
        !/privacy|contact|index\.html|gener|reviews|commercial|custom-home|galleries/.test(sm.body),
    );
  } else {
    check(`${t} sitemap.xml: 404 off-production`, sm.status === 404, String(sm.status));
  }
  const nf = await get("/definitely-not-a-page", headers);
  check(
    `${t} 404 page: status 404 + noindex header/meta + title, no canonical`,
    nf.status === 404 &&
      /noindex/.test(nf.headers["x-robots-tag"] ?? "") &&
      robotsMeta(nf.body).some((c) => /noindex/.test(c)) &&
      /^Page Not Found \|/.test(title(nf.body) ?? "") &&
      canon(nf.body).length === 0,
    `${nf.status} ${title(nf.body)}`,
  );
}

if (!ownHostOnly) {
  // www → apex: exactly one hop, carrying any legacy/slash redirect with it
  for (const [path, want] of [
    ["/", `https://${prod}/`],
    ["/our-work", `https://${prod}/our-work`],
    ["/our-work/?a=1", `https://${prod}/our-work?a=1`],
    ["/services/tile-installation/", `https://${prod}/services/tile-installation`],
    [
      "/services/basement-finishing/?utm_source=t",
      `https://${prod}/services/basement-renovations?utm_source=t`,
    ],
    ["/contact/", `https://${prod}/#estimate`],
  ]) {
    const r = await get(path, { host: `www.${prod}` });
    check(
      `[www.${prod}] ${path} → single 301 to apex`,
      r.status === 301 && r.headers.location === want,
      `${r.status} ${r.headers.location}`,
    );
  }
  const post = await get("/our-work", { host: `www.${prod}` }, "POST");
  check("[www] POST gets 308 (method preserved)", post.status === 308, String(post.status));
  // production host never redirects its own canonical pages (no loops)
  for (const p of [
    "/",
    "/our-work",
    "/services/tile-installation",
    "/privacy-policy",
    "/service-areas/canton-mi",
  ]) {
    const r = await get(p, { host: prod });
    check(
      `[${prod}] ${p} → 200, no redirect`,
      r.status === 200 && !r.headers.location,
      String(r.status),
    );
  }
  // robots.txt/sitemap.xml HEAD
  const head = await get("/sitemap.xml", { host: prod }, "HEAD");
  check(
    `[${prod}] HEAD /sitemap.xml → ${allNoindex ? "404" : "200 application/xml"}`,
    allNoindex
      ? head.status === 404
      : head.status === 200 && /^application\/xml/.test(head.headers["content-type"] ?? ""),
  );
}

console.log(rows.join("\n"));
console.log(`\n${rows.length - failed}/${rows.length} passed${failed ? `, ${failed} FAILED` : ""}`);
process.exit(failed ? 1 : 0);
