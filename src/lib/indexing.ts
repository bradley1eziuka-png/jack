// ───────────────────────────────────────────────────────────────────────────
// Host-aware indexing protection.
//
// Search engines may index a request ONLY when ALL of these hold:
//   1. seo.allowIndexing is true and seo.siteUrl is a valid https origin;
//   2. every hostname the request carries (the parsed URL, the Host header and
//      X-Forwarded-Host) equals the production hostname exactly;
//   3. the runtime is not a Vercel preview/development deployment (VERCEL_ENV).
// Anything else (*.vercel.app, previews, localhost, www, look-alike hosts,
// missing or malformed hosts) is treated as non-production and stays noindex.
// NODE_ENV is deliberately not used: Vercel previews run production builds.
//
// The decision is made per request in src/server.ts, where the real hostname is
// known; build-time config cannot know which host will serve a page.
// ───────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config";

const { seo } = siteConfig;

export const PRODUCTION_ORIGIN = seo.siteUrl.replace(/\/+$/, "");

function hostnameOf(origin: string): string {
  try {
    const u = new URL(origin);
    return u.protocol === "https:" && !u.port && u.pathname === "/" ? u.hostname.toLowerCase() : "";
  } catch {
    return "";
  }
}

export const PRODUCTION_HOST = hostnameOf(PRODUCTION_ORIGIN);
const WWW_HOST =
  PRODUCTION_HOST && !PRODUCTION_HOST.startsWith("www.") ? `www.${PRODUCTION_HOST}` : "";

/** Master switch: indexing is possible at all for this build. */
export const INDEXING_CONFIGURED = seo.allowIndexing === true && PRODUCTION_HOST !== "";

/** Lower-cases, takes the first entry of a list, strips the port and one trailing dot. */
export function normalizeHost(raw: string | null | undefined): string {
  if (!raw) return "";
  const first = raw.split(",")[0]?.trim().toLowerCase() ?? "";
  const host = first.replace(/:\d+$/, "").replace(/\.$/, "");
  return /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/.test(host) ? host : "";
}

function vercelEnvAllowsIndexing(): boolean {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env?.["VERCEL_ENV"];
  return !env || env === "production";
}

export type RequestHost = {
  /** The hostname the request was addressed to ("" if it could not be determined). */
  host: string;
  /** True only for the production hostname on a production deployment. */
  isProduction: boolean;
  /** True for www.<production host>, which is redirected to the apex. */
  isWww: boolean;
};

export function classifyHost(url: URL, headers: Headers): RequestHost {
  const candidates = [
    normalizeHost(url.hostname),
    normalizeHost(headers.get("host")),
    normalizeHost(headers.get("x-forwarded-host")),
  ];
  const present = candidates.filter(Boolean);
  const hasMalformed =
    (headers.get("host") && !candidates[1]) || (headers.get("x-forwarded-host") && !candidates[2]);
  const host = candidates[0] ?? "";
  const allEqual = (target: string) =>
    target !== "" && present.length > 0 && !hasMalformed && present.every((h) => h === target);
  return {
    host,
    isProduction: INDEXING_CONFIGURED && allEqual(PRODUCTION_HOST) && vercelEnvAllowsIndexing(),
    isWww: allEqual(WWW_HOST),
  };
}
