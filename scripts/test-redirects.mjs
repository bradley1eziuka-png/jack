// HTTP-level test of the legacy URL migration. Usage:
//   node scripts/test-redirects.mjs [baseUrl]      (default http://localhost:4173)
// Works against `vite preview`, a Vercel preview URL, or production. Reads
// src/config/legacy-redirects.json, follows redirects manually and reports status,
// hops, destination and final status. Exit code 1 on any failure.
import { readFileSync } from "node:fs";

const base = (process.argv[2] ?? "http://localhost:4173").replace(/\/$/, "");
const cfg = JSON.parse(
  readFileSync(new URL("../src/config/legacy-redirects.json", import.meta.url)),
);
const rows = [];
let failed = 0;

async function trace(path) {
  let url = base + path;
  const hops = [];
  for (let i = 0; i < 6; i++) {
    const res = await fetch(url, {
      redirect: "manual",
      headers: { "user-agent": "redirect-test" },
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location") ?? "";
      hops.push({ status: res.status, location: loc });
      url = new URL(loc, url).toString();
    } else return { hops, final: res.status, finalUrl: url };
  }
  return { hops, final: "LOOP", finalUrl: url };
}

function record(name, path, exp, got, ok) {
  if (!ok) failed++;
  rows.push([
    ok ? "PASS" : "FAIL",
    path,
    got.hops.map((h) => h.status).join(">") || "-",
    got.hops[0]?.location ?? "-",
    got.final,
    got.hops.length,
    name,
  ]);
  if (!ok) console.log("  expected:", JSON.stringify(exp), "got:", JSON.stringify(got));
}

const dest = (to, search = "") => {
  const u = new URL(to, "http://x");
  return `${u.pathname}${search}${u.hash}`;
};

for (const r of cfg.redirects) {
  const bare = r.from.replace(/\/$/, "");
  for (const [label, path, search] of [
    ["slash", r.from, ""],
    ["slash+query", r.from + "?utm_source=t&x=1", "?utm_source=t&x=1"],
    ["no-slash", bare, ""],
  ]) {
    if (label === "no-slash" && bare === dest(r.to).split("#")[0]) continue; // canonical itself
    if (label === "no-slash" && r.from === "/index.html") continue; // has no slash form
    const got = await trace(path + (label === "no-slash" ? "" : ""));
    const same = bare === dest(r.to).split("#")[0];
    const want = dest(r.to, search);
    const first = got.hops[0];
    const ok =
      same && label !== "slash+query" && label !== "slash"
        ? true
        : first?.status === 301 &&
          first.location === want &&
          got.hops.length === 1 &&
          got.final === 200;
    record(label, path, want, got, ok);
  }
  // non-slash variant of a legacy page that is NOT the canonical destination:
  // the old site returned 404 for these, so any answer except a loop is acceptable;
  // we require a single-hop or a clean 404, never a chain.
}
for (const r of cfg.removed) {
  const bare = r.path.replace(/\/$/, "");
  for (const [label, path] of [
    ["slash", r.path],
    ["slash+query", r.path + "?utm_source=t"],
    ["no-slash", bare],
  ]) {
    const got = await trace(path);
    record(
      label + " (removed)",
      path,
      "404, 0 hops",
      got,
      got.final === 404 && got.hops.length === 0,
    );
  }
}
// canonical + normalization + safety
for (const p of [
  "/",
  "/services/tile-installation",
  "/services/kitchen-renovations",
  "/services/bathroom-renovations",
  "/services/basement-renovations",
  "/services/custom-carpentry",
  "/services/handyman-services",
  "/our-work",
  "/service-areas",
  "/service-areas/royal-oak-mi",
]) {
  const got = await trace(p);
  record("canonical 200", p, "200, 0 hops", got, got.final === 200 && got.hops.length === 0);
}
for (const p of ["/our-work/", "/services/kitchen-renovations/", "/service-areas/canton-mi/"]) {
  const got = await trace(p + "?a=1");
  const want = p.slice(0, -1) + "?a=1";
  record(
    "slash normalization",
    p + "?a=1",
    want,
    got,
    got.hops.length === 1 &&
      got.hops[0].status === 301 &&
      got.hops[0].location === want &&
      got.final === 200,
  );
}
for (const p of [
  "//evil.example/",
  "/\\evil.example/",
  "/%2F%2Fevil.example/",
  "/this-page-does-not-exist/",
]) {
  const got = await trace(p);
  const leaked = got.hops.some(
    (h) => /^(https?:)?\/\/(?!localhost)/.test(h.location) && !h.location.startsWith(base),
  );
  record("unsafe/unknown path", p, "no off-site redirect", got, !leaked && got.final !== "LOOP");
}
// Non-GET requests must never get a 301 (which would turn a POST into a GET).
const post = await fetch(base + "/our-work/", { method: "POST", redirect: "manual" });
const postOk = post.status !== 301;
if (!postOk) failed++;
rows.push([
  postOk ? "PASS" : "FAIL",
  "POST /our-work/",
  "-",
  "-",
  post.status,
  0,
  "POST never given a 301",
]);
for (const p of ["/robots.txt", "/images/projects/hero-basement-renovation-wide.webp"]) {
  const res = await fetch(base + p, { redirect: "manual" });
  const ok = res.status === 200;
  if (!ok) failed++;
  rows.push([ok ? "PASS" : "FAIL", p, "-", "-", res.status, 0, "asset untouched"]);
}

console.log("RESULT  PATH  STATUSES  LOCATION  FINAL  HOPS  CASE");
for (const r of rows) console.log(r.join("  "));
console.log(`\n${rows.length - failed}/${rows.length} passed${failed ? `, ${failed} FAILED` : ""}`);
process.exit(failed ? 1 : 0);
