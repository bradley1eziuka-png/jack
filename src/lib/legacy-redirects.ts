// ───────────────────────────────────────────────────────────────────────────
// Legacy URL migration + trailing-slash normalization, applied at the server
// entry (src/server.ts) so it behaves identically in the local preview and on
// Vercel, and never depends on client-side JavaScript.
//
//   1. Legacy URLs listed in legacy-redirects.json → 301 to the new page,
//      query string preserved.
//   2. Legacy URLs with no replacement → a genuine 404 from the app (no
//      redirect, no thin page, no soft 404).
//   3. Any other public path ending in "/" → 301 to the non-slash canonical.
//
// Only GET/HEAD are touched, so form posts and server functions are unaffected,
// and asset-like paths (a "." in the last segment), "/_…" and "/api/…" are
// never rewritten. The mapping and its rationale are in docs/SEO-MIGRATION.md.
// ───────────────────────────────────────────────────────────────────────────
import legacy from "@/config/legacy-redirects.json";

export type LegacyAction =
  { kind: "redirect"; status: 301; location: string } | { kind: "not-found"; pathname: string };

const stripSlash = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

const REDIRECTS = new Map(legacy.redirects.map((r) => [stripSlash(r.from), r.to]));
const REMOVED = new Set(legacy.removed.map((r) => stripSlash(r.path)));

// Same-origin, plain paths only. Anything with "//" or a backslash is left to
// the app so a crafted URL can never turn into a protocol-relative redirect.
const SAFE_PATH = /^\/[A-Za-z0-9._~%!$&'()*+,;=:@/-]*$/;

function isAssetOrInternal(pathname: string) {
  const last = pathname.split("/").filter(Boolean).pop() ?? "";
  return (
    last.includes(".") ||
    pathname.startsWith("/_") ||
    pathname === "/api" ||
    pathname.startsWith("/api/")
  );
}

export function resolveLegacy(url: URL, method: string): LegacyAction | null {
  if (method !== "GET" && method !== "HEAD") return null;
  const { pathname, search } = url;
  if (!SAFE_PATH.test(pathname) || pathname.includes("//")) return null;

  const key = stripSlash(pathname);

  const dest = REDIRECTS.get(key);
  // /index.html is a file-like path, so it is matched here before the asset guard.
  if (dest !== undefined) {
    const target = new URL(dest, "http://placeholder.invalid");
    // Loop guard: the canonical destination itself must never redirect to itself.
    if (target.pathname !== pathname || target.hash) {
      return {
        kind: "redirect",
        status: 301,
        location: `${target.pathname}${search}${target.hash}`,
      };
    }
  }

  if (REMOVED.has(key)) return { kind: "not-found", pathname: key };

  if (pathname.length > 1 && pathname.endsWith("/") && !isAssetOrInternal(pathname)) {
    return { kind: "redirect", status: 301, location: `${key}${search}` };
  }
  return null;
}
