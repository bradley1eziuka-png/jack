// ───────────────────────────────────────────────────────────────────────────
// Default site copy for Corridor Customs. Any field can be overridden in
// site.config.json → content.
//
// Use {phone} where the business phone belongs; src/lib/site-config.ts fills it in
// from site.config.json so there is a single source of truth.
//
// Rules for this file: no invented claims. No years in business, project
// counts, ratings, reviews, licensing/insurance, warranties, financing,
// "free" offers, timelines, or emergency availability unless the owner has
// confirmed them.
// ───────────────────────────────────────────────────────────────────────────

export const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "Howell, MI & Surrounding Communities",
    headline: "Home Remodeling & Renovations in Howell, MI",
    tagline: "Kitchen, Bathroom & Basement Remodeling",
    subheadline:
      "Corridor Customs helps homeowners transform their spaces with quality craftsmanship, dependable service, and attention to detail. From complete renovations to everyday home improvements, we serve Howell and the surrounding communities.",
  },
  about: {
    eyebrow: "About Corridor Customs",
    title: "Quality Craftsmanship for Your Home",
    body: "Corridor Customs was founded by Jack Corridor with a passion for working with his hands, solving problems, and taking pride in a job well done.\n\nWhat started as a passion for home improvement and construction grew into a business dedicated to helping homeowners bring their ideas to life. Built on honesty, dependability, and quality craftsmanship, Corridor Customs approaches every project with the same care and attention Jack would give his own home.\n\nFrom small repairs to larger renovations, the goal is simple: make the process straightforward and deliver results homeowners can be proud of.",
    attribution: "Jack Corridor, Owner, Corridor Customs LLC",
    badgeTitle: "Howell, MI",
    badgeText: "Locally based",
  },
  faqs: [
    {
      q: "What home remodeling services does Corridor Customs offer?",
      a: "Kitchen, bathroom, and basement renovations are our main focus. We also offer custom carpentry, tile installation, and handyman services for home repairs, maintenance, and smaller home improvement projects.",
    },
    {
      q: "What areas does Corridor Customs serve?",
      a: "We're based in Howell, Michigan, and work with homeowners in the surrounding communities, including Brighton, South Lyon, Fenton, Holly, Ann Arbor, Plymouth, Dexter, Royal Oak, Madison Heights, Oak Park, Canton, and Milford.",
    },
    {
      q: "How do I request a renovation estimate?",
      a: "Fill out the form at the top of this page or call {phone}. Share a few details about your project and we'll be in touch to talk through the next steps.",
    },
    {
      q: "Does Corridor Customs handle smaller home improvement projects?",
      a: "Yes. Whether it's a small repair or a larger renovation, the goal is the same: make the process easy and deliver quality work.",
    },
    {
      q: "What information should I provide when requesting an estimate?",
      a: "A short description of the space, what you'd like to change, and any ideas you have for the finished look. Your town and a rough sense of your timing are helpful too, and you can always add details when we follow up.",
    },
  ],
  footerBlurb:
    "Kitchen, bathroom, and basement remodeling, plus custom carpentry, tile installation, and dependable handyman services, for homeowners in Howell, Michigan, and the surrounding communities.",
  finalCta: {
    title: "Request an Estimate for Your Home Renovation",
    body: "Whether it's a small repair or a full renovation, the first step is a conversation.",
  },
  seo: {
    description:
      "Corridor Customs provides kitchen, bathroom, and basement remodeling, custom carpentry, tile installation, and handyman services in Howell, MI, and surrounding communities. Request an estimate.",
  },
} as const;
