// `npm run check` — pre-send checklist for a client site.
// Flags placeholders still in site.config.json and any text that looks like
// another business's details leaked into the source.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const problems = [];
const notes = [];
const warnings = [];

if (cfg.business.name === "Your Painting Company")
  problems.push("business.name is still the placeholder");
if (cfg.business.phone === "(555) 555-0100")
  problems.push("business.phone is still the placeholder");
if (cfg.form.provider === "demo")
  notes.push("form.provider is 'demo' — fine for a Loom preview, but leads are NOT delivered");
if (cfg.form.provider === "formspree" && !cfg.form.formspreeId)
  problems.push("form.provider is formspree but formspreeId is empty");
if (cfg.form.provider === "ghl-webhook" && !cfg.form.webhookUrl)
  problems.push("form.provider is ghl-webhook but webhookUrl is empty");
// Production domain + host-aware indexing (src/lib/indexing.ts, src/server.ts).
{
  const url = cfg.seo.siteUrl;
  if (cfg.seo.allowIndexing && !url)
    problems.push("seo.allowIndexing is true but seo.siteUrl is empty");
  if (url) {
    if (!/^https:\/\/[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/.test(url))
      problems.push(
        `seo.siteUrl must be an https origin with no path or trailing slash (got "${url}")`,
      );
    if (/^https:\/\/www\./.test(url))
      problems.push("seo.siteUrl must be the non-www (apex) domain");
    if (/vercel\.app|localhost|example\.|\.test$|\.invalid$/.test(url))
      problems.push(`seo.siteUrl looks like a placeholder or preview domain: ${url}`);
  }
  for (const f of ["public/robots.txt", "public/sitemap.xml"])
    if (existsSync(join(root, f)))
      problems.push(
        `${f} exists and would shadow the host-aware response served by src/server.ts — delete it`,
      );
  if (cfg.seo.allowIndexing)
    notes.push(
      `indexing: production host ${new URL(url).hostname} only; every other host is noindex (src/lib/indexing.ts)`,
    );
  else notes.push("seo.allowIndexing is false — every host is noindex (staging-safe)");
}
if (cfg.business.address.street)
  problems.push("business.address.street is set — the street address must not be published");
if (!cfg.business.address.city)
  notes.push("business.address.city is empty — titles and hero pill aren't localized");
if (!cfg.business.email) notes.push("business.email is empty — email is omitted from the footer");
if (!cfg.branding.logo.src) notes.push("no logo set");
if (cfg.content.testimonials.length === 0)
  notes.push(
    "no testimonials — the reviews section is hidden (correct unless you have real reviews)",
  );

if (
  cfg.legal.privacyPath &&
  !existsSync(join(root, "src/routes", cfg.legal.privacyPath.slice(1) + ".tsx"))
)
  problems.push(`legal.privacyPath ${cfg.legal.privacyPath} has no route file`);

// Legacy URL migration (src/config/legacy-redirects.json): every destination must be a
// real route, every #anchor must exist in the source, and there must be no chains or loops.
{
  const legacy = JSON.parse(readFileSync(join(root, "src/config/legacy-redirects.json"), "utf8"));
  const routeFiles = readdirSync(join(root, "src/routes")).filter(
    (f) => f.endsWith(".tsx") && !f.startsWith("__root"),
  );
  const routes = new Set(
    routeFiles.map((f) => {
      const name = f.replace(/\.tsx$/, "").replace(/_\.\$.*$/, "");
      return name === "index" ? "/" : "/" + name.replace(/\./g, "/");
    }),
  );
  const strip = (p) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);
  const sources = new Set(legacy.redirects.map((r) => strip(r.from)));
  const removed = new Set(legacy.removed.map((r) => strip(r.path)));
  const sourceText = readdirSync(join(root, "src/components/painting"))
    .map((f) => readFileSync(join(root, "src/components/painting", f), "utf8"))
    .join("\n");
  for (const r of legacy.redirects) {
    const u = new URL(r.to, "http://x");
    if (!routes.has(u.pathname))
      problems.push(`legacy redirect ${r.from} → ${r.to}: destination is not a route`);
    if (u.hash && !sourceText.includes(`id="${u.hash.slice(1)}"`))
      problems.push(`legacy redirect ${r.from} → ${r.to}: anchor ${u.hash} not found`);
    if (strip(u.pathname) === strip(r.from) && !r.from.endsWith("/"))
      problems.push(`legacy redirect ${r.from} would redirect to itself`);
    if (sources.has(u.pathname) && u.pathname !== strip(r.from))
      problems.push(
        `legacy redirect ${r.from} → ${r.to}: destination is itself a redirect source (chain)`,
      );
    if (removed.has(u.pathname)) problems.push(`legacy redirect ${r.from} targets a removed page`);
  }
  for (const r of legacy.removed) {
    if (sources.has(strip(r.path))) problems.push(`${r.path} is both removed and redirected`);
    if (routes.has(strip(r.path))) problems.push(`${r.path} is marked removed but is a live route`);
  }
  notes.push(
    `legacy redirects: ${legacy.redirects.length} permanent redirects, ${legacy.removed.length} intentional 404s (config verified)`,
  );
}

// Service-area landing pages. Hard failures are technical or factual problems
// (missing/duplicate fields, unknown projects, unverified claims). Content
// quality is only a WARNING: it needs a human read, not an arbitrary word count.
{
  const pages = JSON.parse(
    readFileSync(join(root, "src/config/service-area-pages.json"), "utf8"),
  ).pages;
  const projectIds = new Set(
    [
      ...readFileSync(join(root, "src/lib/projects.ts"), "utf8").matchAll(/id: "([A-Z]+-\d+)"/g),
    ].map((m) => m[1]),
  );
  const seen = { slug: new Set(), desc: new Set(), para: new Map() };
  const shingles = (text) => {
    const w = text
      .toLowerCase()
      .replace(/[^a-z\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    const out = new Set();
    for (let i = 0; i + 4 <= w.length; i++) out.add(w.slice(i, i + 4).join(" "));
    return out;
  };
  const bodies = [];
  for (const p of pages) {
    const where = `service-area-pages.json (${p.slug})`;
    if (!cfg.business.serviceAreas.includes(`${p.name}, MI`))
      problems.push(`${where}: "${p.name}, MI" is not in business.serviceAreas`);
    if (p.slug !== `${p.name.toLowerCase().replace(/\s+/g, "-")}-mi`)
      problems.push(`${where}: slug does not match the city name`);
    for (const key of ["metaDescription", "lead", "focusTitle", "checklistTitle"])
      if (!p[key]?.trim()) problems.push(`${where}: ${key} is empty`);
    for (const key of ["intro", "focus", "checklist", "faqs", "projects"])
      if (!Array.isArray(p[key]) || p[key].length === 0)
        problems.push(`${where}: ${key} is missing`);
    for (const key of ["kitchen", "bathroom", "basement", "carpentry", "tile", "handyman"])
      if (!p.services?.[key]?.trim()) problems.push(`${where}: services.${key} is empty`);
    for (const id of p.projects ?? [])
      if (!projectIds.has(id)) problems.push(`${where}: unknown project id ${id}`);
    if (new Set(p.projects).size !== (p.projects ?? []).length)
      problems.push(`${where}: a project is listed twice`);
    if (seen.slug.has(p.slug)) problems.push(`${where}: duplicate slug`);
    seen.slug.add(p.slug);
    if (seen.desc.has(p.metaDescription)) problems.push(`${where}: duplicate metaDescription`);
    seen.desc.add(p.metaDescription);
    if (p.metaDescription.length < 110 || p.metaDescription.length > 165)
      problems.push(`${where}: metaDescription is ${p.metaDescription.length} chars (110-165)`);
    if (!p.metaDescription.includes(p.name))
      problems.push(`${where}: metaDescription does not mention ${p.name}`);
    // The same paragraph / answer may not appear on two pages.
    for (const para of [...p.intro, ...p.focus.map((f) => f.text), ...p.faqs.map((f) => f.a)]) {
      const other = seen.para.get(para);
      if (other && other !== p.slug) problems.push(`${where}: text is identical to ${other}`);
      seen.para.set(para, p.slug);
    }
    // Unverified claims.
    const text = JSON.stringify([p.intro, p.focus, p.checklist, p.services, p.faqs, p.lead]);
    for (const bad of [
      /\byears\b/i,
      /licensed/i,
      /insured/i,
      /warrant/i,
      /\$\d/,
      /free estimate/i,
      /our office/i,
      /neighborhood/i,
      /customers? in/i,
      /reviews?\b/i,
    ])
      if (bad.test(text)) problems.push(`${where}: contains an unverified claim (${bad})`);
    // Soft content-quality signals.
    const words = text.split(/\s+/).length;
    if (words < 300)
      warnings.push(
        `${where}: ~${words} words of unique copy; read it and confirm it is genuinely useful`,
      );
    bodies.push([
      p.slug,
      shingles([...p.intro, ...p.focus.map((f) => f.text), ...p.faqs.map((f) => f.a)].join(" ")),
    ]);
  }
  let maxShared = 0;
  // Near-duplicate detection: share of 4-word phrases two pages have in common.
  for (let i = 0; i < bodies.length; i++)
    for (let j = i + 1; j < bodies.length; j++) {
      const [a, sa] = bodies[i];
      const [b, sb] = bodies[j];
      let shared = 0;
      for (const x of sa) if (sb.has(x)) shared++;
      const ratio = shared / Math.min(sa.size, sb.size);
      maxShared = Math.max(maxShared, ratio);
      if (ratio > 0.2)
        warnings.push(
          `service-area pages ${a} and ${b} share ${(ratio * 100).toFixed(0)}% of their phrasing; differentiate them`,
        );
    }
  notes.push(
    `${pages.length} service-area pages checked (fields, metadata, projects, claims; max phrase overlap between pages ${(maxShared * 100).toFixed(0)}%)`,
  );
}

// Strings that must never appear in the site source: leftovers from the
// painting template, the owner's unpublished street address, and other-client
// integration hosts.
const FORBIDDEN = [
  "Your Painting Company",
  "paintbrush",
  "gohighlevel",
  "leadconnectorhq.com",
  "filesafe.space",
];
function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (
      ["node_modules", "dist", ".output", ".vercel", ".tanstack", ".nitro", "scripts"].includes(f)
    )
      continue;
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}
for (const file of [...walk(join(root, "src")), ...walk(join(root, "public"))]) {
  if (/\.(png|jpe?g|webp|ico|gen\.ts)$/i.test(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const bad of FORBIDDEN)
    if (text.includes(bad)) problems.push(`${relative(root, file)} contains "${bad}"`);
}

for (const n of notes) console.log(`  note: ${n}`);
for (const w of warnings) console.log(`  warn: ${w}`);
if (problems.length) {
  console.log("");
  for (const p of problems) console.log(`  FIX:  ${p}`);
  console.log(`\n${problems.length} issue(s) to fix before sending.`);
  process.exit(1);
}
console.log("\nOK — no blocking issues.");
