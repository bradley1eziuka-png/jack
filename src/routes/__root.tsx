import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { captureAttribution } from "../lib/form-submit";

import appCss from "../styles.css?url";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "../lib/site-config";
import { SERVICE_LIST } from "../lib/services-data";
import { siteConfig } from "../config";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  ROBOTS_META,
  VERIFICATION_META,
  siteJsonLd,
} from "../lib/seo";

function NotFoundComponent() {
  const links = [
    { href: "/", label: "Home" },
    ...SERVICE_LIST.map((svc) => ({ href: svc.path, label: svc.title })),
    { href: "/our-work", label: "Our Work" },
    { href: "/service-areas", label: "Areas We Serve" },
  ];
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="max-w-xl text-center">
        <p aria-hidden="true" className="font-display text-7xl font-bold text-foreground">
          404
        </p>
        <h1 className="mt-4 text-xl font-semibold text-foreground">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved. Try one of these instead.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
          <a
            href="/#estimate"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Request an estimate
          </a>
          <a href={BUSINESS_PHONE_TEL} className="font-semibold text-primary hover:underline">
            Call {BUSINESS_PHONE}
          </a>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const NOT_FOUND_TITLE = `Page Not Found | ${BUSINESS_NAME}`;
const NOT_FOUND_DESCRIPTION = `The page you were looking for could not be found. Browse ${BUSINESS_NAME} services, areas we serve and our work, or request an estimate.`;

const HEAD_LINKS = [
  { rel: "icon", href: siteConfig.branding.favicon, sizes: "any" },
  { rel: "icon", type: "image/png", sizes: "32x32", href: "/brand/favicon-32.png" },
  { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
  {
    rel: "preload",
    href: "/fonts/manrope-latin.woff2",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous" as const,
  },
  {
    rel: "stylesheet",
    href: appCss,
  },
];

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    // A request that matched no page route has only the root match. Give it its own
    // title and description, always noindex, with no canonical, Open Graph or
    // business structured data (the HTTP status is already 404).
    if (matches.length <= 1) {
      return {
        meta: [
          { charSet: "utf-8" },
          { name: "viewport", content: "width=device-width, initial-scale=1" },
          { title: NOT_FOUND_TITLE },
          { name: "description", content: NOT_FOUND_DESCRIPTION },
          { name: "robots", content: "noindex, nofollow" },
          { name: "theme-color", content: "#30392c" },
        ],
        links: HEAD_LINKS,
      };
    }
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: HOME_TITLE },
        { name: "description", content: HOME_DESCRIPTION },
        { name: "author", content: BUSINESS_NAME },
        { name: "theme-color", content: "#30392c" },
        ...ROBOTS_META,
        ...VERIFICATION_META,
      ],
      links: HEAD_LINKS,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(siteJsonLd()) }],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useEffect(() => captureAttribution(), []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
