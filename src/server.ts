import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { noindexHtmlStream } from "./lib/head-rewrite";
import { PRODUCTION_ORIGIN, classifyHost, type RequestHost } from "./lib/indexing";
import { resolveLegacy } from "./lib/legacy-redirects";
import { robotsTxt, sitemapXml } from "./lib/seo-files";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

const NOINDEX = "noindex, nofollow";

function permanentRedirect(location: string, method: string) {
  // 301 for page requests; 308 keeps the method and body for anything else.
  return new Response(null, {
    status: method === "GET" || method === "HEAD" ? 301 : 308,
    headers: { location },
  });
}

async function route(request: Request, env: unknown, ctx: unknown, host: RequestHost) {
  const url = new URL(request.url);
  const legacy = resolveLegacy(url, request.method);

  // www → apex in ONE hop: the legacy/slash redirect (if any) is folded into it.
  if (host.isWww) {
    const dest = legacy?.kind === "redirect" ? legacy.location : `${url.pathname}${url.search}`;
    return permanentRedirect(`${PRODUCTION_ORIGIN}${dest}`, request.method);
  }

  // robots.txt and sitemap.xml depend on the host, so they are served here, not from public/.
  if (request.method === "GET" || request.method === "HEAD") {
    if (url.pathname === "/robots.txt") {
      return new Response(request.method === "HEAD" ? null : robotsTxt(host.isProduction), {
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      });
    }
    if (url.pathname === "/sitemap.xml" && host.isProduction) {
      return new Response(request.method === "HEAD" ? null : sitemapXml(), {
        headers: {
          "content-type": "application/xml; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      });
    }
  }

  // Legacy URL migration and trailing-slash normalization (permanent, server-side).
  if (legacy?.kind === "redirect") return permanentRedirect(legacy.location, request.method);
  if (legacy?.kind === "not-found") {
    // Let the app answer its normal 404 for the non-slash path (no redirect hop).
    url.pathname = legacy.pathname;
    request = new Request(url, request);
  }
  const handler = await getServerEntry();
  const response = await handler.fetch(request, env, ctx);
  return await normalizeCatastrophicSsrResponse(response);
}

/** Indexing headers and (for non-production hosts) the HTML head rewrite. */
function finalize(response: Response, host: RequestHost): Response {
  const needsNoindex = !host.isProduction || response.status === 404;
  if (!needsNoindex) return response;

  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", NOINDEX);

  let body: BodyInit | null = response.body;
  const isHtml = (headers.get("content-type") ?? "").includes("text/html");
  const encoded = headers.get("content-encoding");
  if (!host.isProduction && response.body && isHtml && (!encoded || encoded === "identity")) {
    body = noindexHtmlStream(response.body);
    headers.delete("content-length");
  }
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const host = classifyHost(new URL(request.url), request.headers);
    let response: Response;
    try {
      response = await route(request, env, ctx, host);
    } catch (error) {
      console.error(error);
      response = new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    return finalize(response, host);
  },
};
