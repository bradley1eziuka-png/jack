// SEO helpers: per-page head tags (title, description, canonical, Open Graph,
// Twitter), indexing control, and JSON-LD structured data. Everything is driven
// by site.config.json so the domain and indexing switch live in one place.
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";
import {
  BUSINESS_LEGAL_NAME,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  LOCATION_LABEL,
  SITE_URL,
} from "./site-config";
import { OG_IMAGE, type Photo } from "./photos";
import { SERVICE_LIST, type ServiceConfig } from "./services-data";

const { business, seo } = siteConfig;

function absolute(pathOrUrl: string) {
  if (!pathOrUrl) return "";
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return SITE_URL ? `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}` : pathOrUrl;
}

export const HOME_TITLE =
  seo.title || `Home Remodeling${LOCATION_LABEL ? ` in ${LOCATION_LABEL}` : ""} | ${BUSINESS_NAME}`;
export const HOME_DESCRIPTION = seo.description || DEFAULT_CONTENT.seo.description;

// While seo.allowIndexing is false (the default) every page asks crawlers not
// to index it. Flip it in site.config.json once the production domain is live.
export const ROBOTS_META = seo.allowIndexing
  ? []
  : [{ name: "robots", content: "noindex, nofollow" }];

// Search Console verification tag. Only emitted when a real token is configured.
export const VERIFICATION_META = seo.googleSiteVerification
  ? [{ name: "google-site-verification", content: seo.googleSiteVerification }]
  : [];

type JsonLd = Record<string, unknown>;

export function pageHead({
  title,
  description,
  path,
  image,
  jsonLd = [],
  preload,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd?: JsonLd[];
  /** Above-the-fold hero photo to preload (the LCP element). */
  preload?: Photo;
}) {
  const ogImage = absolute(seo.ogImage || image || OG_IMAGE);
  const url = SITE_URL ? `${SITE_URL}${path === "/" ? "" : path}` : "";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImage },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: seo.locale },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      ...(url ? [{ rel: "canonical", href: url }] : []),
      ...(preload
        ? [
            {
              rel: "preload",
              as: "image",
              href: preload.src,
              imageSrcSet: `${preload.srcSm} ${preload.widthSm}w, ${preload.src} ${preload.width}w`,
              imageSizes: "(min-width: 1024px) 100vw, 50vw",
              fetchPriority: "high" as const,
            },
          ]
        : []),
    ],
    scripts: jsonLd.map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
  };
}

// ── Structured data ─────────────────────────────────────────────────────────
// Only verified facts are emitted. The street address is never published, and
// there are no ratings, reviews, coordinates, price ranges, or social profiles
// unless they are added to site.config.json. Entity @ids use the production
// domain, so they only appear once seo.siteUrl is set.

const BUSINESS_ID = SITE_URL ? `${SITE_URL}/#business` : undefined;
const AREAS = [...(LOCATION_LABEL ? [LOCATION_LABEL] : []), ...business.serviceAreas];

function areaServed() {
  return AREAS.map((name) => ({ "@type": "City", name }));
}

function businessRef(): JsonLd {
  return BUSINESS_ID
    ? { "@id": BUSINESS_ID }
    : { "@type": "HomeAndConstructionBusiness", name: BUSINESS_NAME };
}

/** Site-wide: the business (and the WebSite entity once a domain exists). */
export function siteJsonLd() {
  const a = business.address;
  const sameAs = Object.values(business.social).filter(Boolean);
  const graph: JsonLd[] = [
    {
      "@type": "HomeAndConstructionBusiness",
      ...(BUSINESS_ID && { "@id": BUSINESS_ID }),
      name: BUSINESS_NAME,
      legalName: BUSINESS_LEGAL_NAME,
      description: HOME_DESCRIPTION,
      telephone: BUSINESS_PHONE,
      ...(business.email && { email: business.email }),
      ...(SITE_URL && { url: SITE_URL }),
      image: absolute(OG_IMAGE),
      logo: absolute("/brand/icon-512.png"),
      founder: { "@type": "Person", name: "Jack Corridor" },
      ...(a.city || a.state
        ? {
            address: {
              "@type": "PostalAddress",
              ...(a.city && { addressLocality: a.city }),
              ...(a.state && { addressRegion: a.state }),
              addressCountry: "US",
            },
          }
        : {}),
      ...(business.openingHours.length > 0 && {
        openingHoursSpecification: business.openingHours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
      }),
      areaServed: areaServed(),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${BUSINESS_NAME} services`,
        itemListElement: SERVICE_LIST.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title },
        })),
      },
      ...(sameAs.length > 0 && { sameAs }),
    },
    ...(SITE_URL
      ? [
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: BUSINESS_NAME,
            publisher: { "@id": BUSINESS_ID },
          },
        ]
      : []),
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

/** Service page: a Service provided by the business, matching the visible page. */
export function serviceJsonLd(service: ServiceConfig): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    serviceType: service.title,
    description: service.metaDescription,
    ...(SITE_URL && { url: `${SITE_URL}${service.path}` }),
    provider: businessRef(),
    areaServed: areaServed(),
  };
}

/**
 * Service-area page: the same Service the business provides, scoped to one city.
 * Deliberately NOT a LocalBusiness: Corridor Customs has no office in the city.
 */
export function areaServiceJsonLd(area: { name: string; label: string; path: string; h1: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.h1,
    serviceType: "Home remodeling",
    description: `Kitchen, bathroom and basement renovations, custom carpentry, tile installation and handyman services for homeowners in ${area.label}.`,
    ...(SITE_URL && { url: `${SITE_URL}${area.path}` }),
    provider: businessRef(),
    areaServed: { "@type": "City", name: area.label },
  } satisfies JsonLd;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(SITE_URL && { item: `${SITE_URL}${item.path === "/" ? "" : item.path}` }),
    })),
  };
}
