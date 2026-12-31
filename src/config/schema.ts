// ───────────────────────────────────────────────────────────────────────────
// Site config schema. Every business-specific value lives in
// site.config.json and is validated against this schema at startup, so a typo
// fails loudly instead of shipping a broken page.
// ───────────────────────────────────────────────────────────────────────────
import { z } from "zod";

export const SERVICE_KEYS = [
  "kitchen",
  "bathroom",
  "basement",
  "carpentry",
  "tile",
  "handyman",
] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

const optionalText = z.string().default("");

const faq = z.object({ q: z.string().min(1), a: z.string().min(1) });
const hoursRow = z.object({ days: z.string().min(1), hours: z.string().min(1) });
// Machine-readable hours for structured data (24h "HH:MM"). Mirror `hours` above.
const hoursSpec = z.object({
  days: z.array(z.string().min(1)).min(1),
  opens: z.string().regex(/^\d{2}:\d{2}$/),
  closes: z.string().regex(/^\d{2}:\d{2}$/),
});

export const siteConfigSchema = z.object({
  business: z.object({
    name: z.string().min(1),
    // Registered entity name, e.g. "Corridor Customs LLC". Used in the footer and structured data.
    legalName: optionalText,
    shortName: optionalText,
    phone: z.string().min(7),
    email: optionalText,
    address: z
      .object({
        street: optionalText,
        city: optionalText,
        state: optionalText,
        zip: optionalText,
      })
      .default({}),
    // Only list areas the business confirmed. Empty = nothing is shown.
    serviceAreas: z.array(z.string()).default([]),
    hours: z.array(hoursRow).default([]),
    openingHours: z.array(hoursSpec).default([]),
    social: z
      .object({
        facebook: optionalText,
        instagram: optionalText,
        // Verified Google Business Profile URL goes here once it exists.
        google: optionalText,
        yelp: optionalText,
        nextdoor: optionalText,
        youtube: optionalText,
      })
      .default({}),
  }),

  branding: z
    .object({
      // `src` is the full-colour logo for light backgrounds, `onDark` the white
      // version for dark backgrounds. Both live in /public/brand.
      logo: z.object({ src: optionalText, onDark: optionalText, alt: optionalText }).default({}),
      favicon: z.string().default("/brand/favicon.ico"),
    })
    .default({}),

  services: z
    .object({
      // Order here = order in nav, footer, and homepage grid (first 3 are the featured cards; the rest appear as a secondary strip).
      enabled: z.array(z.enum(SERVICE_KEYS)).min(1),
      overrides: z
        .record(
          z.enum(SERVICE_KEYS),
          z.object({
            title: z.string().optional(),
            shortDescription: z.string().optional(),
          }),
        )
        .default({}),
    })
    .default({ enabled: [...SERVICE_KEYS], overrides: {} }),

  // Every field is optional; missing ones fall back to src/config/defaults.ts.
  content: z
    .object({
      hero: z
        .object({
          eyebrow: z.string().optional(),
          headline: z.string().optional(),
          tagline: z.string().optional(),
          subheadline: z.string().optional(),
        })
        .default({}),
      about: z
        .object({
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          body: z.string().optional(),
          attribution: z.string().optional(),
          badgeTitle: z.string().optional(),
          badgeText: z.string().optional(),
        })
        .default({}),
      faqs: z.array(faq).optional(),
      footerBlurb: z.string().optional(),
      finalCta: z.object({ title: z.string().optional(), body: z.string().optional() }).default({}),
      // Real customer reviews only. Empty array = the section is not rendered.
      testimonials: z
        .array(
          z.object({
            quote: z.string().min(1),
            author: z.string().min(1),
            detail: z.string().optional(),
          }),
        )
        .default([]),
    })
    .default({}),

  seo: z
    .object({
      // Production URL with no trailing slash, e.g. "https://example.com". Empty until a domain is connected.
      siteUrl: optionalText,
      title: optionalText,
      description: optionalText,
      ogImage: optionalText,
      locale: z.string().default("en_US"),
      // Master switch. false => every host is served with noindex (robots meta + X-Robots-Tag).
      // true => ONLY the host in siteUrl is indexable; previews, *.vercel.app, localhost and any
      // other host stay noindex (decided per request in src/server.ts, see src/lib/indexing.ts).
      allowIndexing: z.boolean().default(false),
      // Google Search Console "HTML tag" verification token (content value only). Empty = no tag.
      googleSiteVerification: optionalText,
    })
    .default({}),

  // Site paths (e.g. "/privacy") once the pages exist. Empty = no footer link.
  legal: z.object({ privacyPath: optionalText, termsPath: optionalText }).default({}),

  form: z
    .object({
      // demo = not connected (never reports success). See README → Estimate form.
      provider: z.enum(["demo", "formspree", "ghl-webhook"]).default("demo"),
      formspreeId: optionalText,
      webhookUrl: optionalText,
      showDemoNotice: z.boolean().default(true),
    })
    .default({}),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
