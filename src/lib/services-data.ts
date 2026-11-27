// ───────────────────────────────────────────────────────────────────────────
// Service content for Corridor Customs.
//
// Every service page is generated from this single source so all four pages
// share one voice, layout, and visual system. Copy sticks to what the owner
// has stated: kitchen, bathroom, and basement renovations plus handyman work.
// No specialty trades (plumbing, electrical, structural, design) are claimed.
//
// To hide a service, remove its key from site.config.json → services.enabled.
// Its page then returns 404 and it disappears from nav, footer, homepage,
// and the form dropdown.
// ───────────────────────────────────────────────────────────────────────────

import { siteConfig, type ServiceKey } from "@/config";
import { PHOTOS, type Photo } from "./photos";

export type ServiceStep = { number: string; title: string; description: string };
export type ServiceBenefit = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };

export interface ServiceConfig {
  slug: string;
  path: string;
  /** Short name used in navigation, cards, and the form. */
  title: string;
  /** Page H1 (carries the primary local keyword). */
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Singular label used in the estimate form dropdown. */
  formLabel: string;
  eyebrow: string;
  shortDescription: string;
  explanation: { title: string; body: string };
  /** Homeowner planning guidance shown under the explanation. */
  planning: { title: string; points: string[] };
  benefits: ServiceBenefit[];
  process: ServiceStep[];
  gallery: Photo[];
  faqs: ServiceFaq[];
  heroImage: Photo;
  /** Photo for the explanation block (defaults to hero). */
  featureImage: Photo;
  /** Whether the gallery shows work in progress rather than finished rooms. */
  galleryNote: string;
}

const SHARED_PROCESS: ServiceStep[] = [
  {
    number: "01",
    title: "Tell Us About Your Project",
    description: "Share what you'd like to change and the result you have in mind.",
  },
  {
    number: "02",
    title: "Discuss the Details",
    description: "We'll talk through your space, your goals, and your questions.",
  },
  {
    number: "03",
    title: "Bring It to Life",
    description: "With a clear plan in place, the work moves forward with careful craftsmanship.",
  },
];

const BASE_SERVICES = {
  kitchen: {
    slug: "kitchen-renovations",
    path: "/services/kitchen-renovations",
    title: "Kitchen Renovations",
    h1: "Kitchen Remodeling in Howell, MI",
    metaTitle: "Kitchen Remodeling in Howell, MI | Corridor Customs",
    metaDescription:
      "Improve your kitchen with Corridor Customs. We provide kitchen remodeling services in Howell, MI, and surrounding communities. Tell us about your project.",
    formLabel: "Kitchen Renovation",
    eyebrow: "Kitchen Renovations",
    shortDescription:
      "Kitchens that work harder for how you live, with practical layouts, quality workmanship, and details you'll notice every day.",
    explanation: {
      title: "A Kitchen Designed Around Everyday Living",
      body: "The kitchen is where a home gets used the most, so even small improvements make a big difference. Corridor Customs helps homeowners in Howell and the surrounding communities remodel kitchens that look better, work better, and are easier to live with every day.\n\nEvery kitchen is different. The right plan depends on how you cook, how much storage you need, and the look you want when the work is finished. We start by listening to what you want, then focus on careful installation and clean finishing details.",
    },
    planning: {
      title: "What to Think About Before Remodeling a Kitchen",
      points: [
        "How you use the space: cooking, gathering, homework, entertaining.",
        "Storage: whether your cabinets and counter space keep up with your daily routine.",
        "Layout: whether the way you move through the room feels natural, and what small changes could improve it.",
        "Finishes: cabinet style, countertops, and details that suit your home.",
        "Your priorities: what matters most to you, so decisions stay focused.",
      ],
    },
    benefits: [
      {
        title: "Practical Layouts",
        description:
          "Improvements planned around how you cook, gather, and move through the space.",
      },
      {
        title: "Quality Workmanship",
        description: "Careful installation and clean finishing work you'll notice every day.",
      },
      {
        title: "Respect for Your Home",
        description: "A tidy, considerate approach while the work is underway.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [PHOTOS.kitchen, PHOTOS.cabinetryBench],
    faqs: [
      {
        q: "How do I get started with a kitchen renovation?",
        a: "Use the estimate form on our home page or call (248) 765-6740. Tell us about your kitchen, what isn't working, and what you'd like to change, and we'll be in touch to discuss the next steps.",
      },
      {
        q: "What should I consider before remodeling my kitchen?",
        a: "Think about how you use the room day to day, how much storage you need, and which finishes you like. It also helps to decide what matters most to you. You don't need all the answers before reaching out.",
      },
      {
        q: "Can I renovate just part of my kitchen?",
        a: "Yes. Some homeowners want a full renovation and others want a few focused updates. Tell us what you have in mind and we'll talk through the options.",
      },
    ],
    heroImage: PHOTOS.kitchen,
    featureImage: PHOTOS.kitchen,
    galleryNote:
      "Photographs from Corridor Customs projects. The cabinetry shot was taken during installation.",
  },

  bathroom: {
    slug: "bathroom-renovations",
    path: "/services/bathroom-renovations",
    title: "Bathroom Renovations",
    h1: "Bathroom Remodeling in Howell, MI",
    metaTitle: "Bathroom Remodeling in Howell, MI | Corridor Customs",
    metaDescription:
      "Transform your bathroom with Corridor Customs. Explore bathroom remodeling services in Howell, MI, and surrounding areas and request an estimate.",
    formLabel: "Bathroom Renovation",
    eyebrow: "Bathroom Renovations",
    shortDescription:
      "Turn an outdated bathroom into a comfortable, functional space with careful tile work and quality finishes.",
    explanation: {
      title: "From Outdated to Comfortable",
      body: "A bathroom is used every day, so an outdated layout or worn finishes show up quickly. Corridor Customs helps homeowners in Howell and nearby communities update bathrooms so they're more comfortable, more practical, and nicer to use.\n\nTile work is a good example of where the details matter: straight lines, tidy edges, and finishes installed with care. The shower photos on this page show the kind of workmanship we aim for on every project.",
    },
    planning: {
      title: "Planning a Bathroom Renovation",
      points: [
        "What's outdated or impractical: the things about your current bathroom that bother you most.",
        "The shower: how you use it, the tile style you like, and the fixtures that suit it.",
        "Storage and organization: where everyday items live and whether there's enough room for them.",
        "Finishes: tile, fixtures, and colors that fit your home.",
        "Comfort: how the room feels to use each morning and evening.",
      ],
    },
    benefits: [
      {
        title: "Attention to Detail",
        description: "Straight tile lines, tidy edges, and finishes that are installed with care.",
      },
      {
        title: "Practical Improvements",
        description: "Updates that make the space easier to use, not just better looking.",
      },
      {
        title: "Quality Finishes",
        description: "Materials and fixtures chosen to fit your style and hold up over time.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [PHOTOS.showerWhite, PHOTOS.showerGray],
    faqs: [
      {
        q: "How do I get started with a bathroom renovation?",
        a: "Use the estimate form on our home page or call (248) 765-6740. Share what you'd like to update and we'll be in touch.",
      },
      {
        q: "What information should I provide about my bathroom project?",
        a: "Describe the bathroom, what you'd like to change, and any styles or finishes you like. Photos of the current space and a rough sense of your timing are helpful, and you can add details when we follow up.",
      },
      {
        q: "Do you work on showers?",
        a: "Tiled showers are part of the work shown in our photos. Tell us about your bathroom and what you'd like to change, and we'll talk through what's possible.",
      },
    ],
    heroImage: PHOTOS.showerWhite,
    featureImage: PHOTOS.showerGray,
    galleryNote: "Photographs from Corridor Customs projects.",
  },

  basement: {
    slug: "basement-renovations",
    path: "/services/basement-renovations",
    title: "Basement Renovations",
    h1: "Basement Remodeling in Howell, MI",
    metaTitle: "Basement Remodeling in Howell, MI | Corridor Customs",
    metaDescription:
      "Make better use of your basement with Corridor Customs. We provide basement renovation services in Howell, MI, and nearby communities.",
    formLabel: "Basement Renovation",
    eyebrow: "Basement Renovations",
    shortDescription:
      "Make better use of your basement with renovations that improve how the space works, feels, and gets used.",
    explanation: {
      title: "More Usable Space Under Your Home",
      body: "Many basements go underused. Corridor Customs helps homeowners in Howell and the surrounding communities make better use of that space by improving how it works, how it feels, and how it gets used.\n\nBasement projects usually start with a simple question: what do you want this space to do? The answer shapes the plan, from the layout to the finishing details. The photos on this page come from a basement project in progress, so you can see the work as it comes together.",
    },
    planning: {
      title: "Planning a Basement Renovation",
      points: [
        "What the space is for: a family room, play area, home office, guest space, or extra storage.",
        "Storage and organization: how much you need and where it makes sense to put it.",
        "Comfort: how the space should feel when you spend time there.",
        "Layout: how rooms or zones fit together to make the space more usable.",
        "Current condition: anything you already know about the space that you'd like to talk through.",
      ],
    },
    benefits: [
      {
        title: "Better Use of Space",
        description: "Plans built around what you want the room to do for your household.",
      },
      {
        title: "Comfort and Function",
        description: "Improvements that make a basement a space you'll want to spend time in.",
      },
      {
        title: "Clear Communication",
        description: "You'll know what to expect as the project moves from start to finish.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [PHOTOS.basementWalls, PHOTOS.basementFraming],
    faqs: [
      {
        q: "What should I consider when planning a basement renovation?",
        a: "Start with what you want the space to do, then think about storage, comfort, and layout. It also helps to note anything about the basement's current condition that you'd like to discuss.",
      },
      {
        q: "Can I discuss different ways to improve my basement space?",
        a: "Yes. If you're not sure how to use your basement, tell us what you're hoping for and we'll talk through the options together.",
      },
      {
        q: "How do I request a basement estimate?",
        a: "Use the form on our home page or call (248) 765-6740. A few details about the space and your goals is all you need to begin.",
      },
    ],
    heroImage: PHOTOS.basementWalls,
    featureImage: PHOTOS.basementFraming,
    galleryNote:
      "Photographs from a Corridor Customs basement project, taken while work was in progress.",
  },

  handyman: {
    slug: "handyman-services",
    path: "/services/handyman-services",
    title: "Handyman Services",
    h1: "Handyman Services in Howell, MI",
    metaTitle: "Handyman Services in Howell, MI | Corridor Customs",
    metaDescription:
      "Need help with home repairs or smaller improvement projects? Corridor Customs offers handyman services in Howell, MI, and surrounding communities.",
    formLabel: "Handyman Services",
    eyebrow: "Handyman Services",
    shortDescription:
      "Dependable help with home repairs, maintenance, and smaller improvement projects that call for careful workmanship.",
    explanation: {
      title: "Repairs and Projects, Done Right",
      body: "Not every project is a full renovation. Corridor Customs also helps homeowners in Howell and the surrounding communities with home repairs, maintenance, and smaller improvement projects around the house.\n\nSmall jobs deserve the same care as big ones: careful workmanship, honest communication, and a result that holds up. If you're not sure whether your project is a good fit, just ask.",
    },
    planning: {
      title: "Helping Us Understand Your Project",
      points: [
        "What needs attention: what's broken, worn, or not working the way you want, and where it is in your home.",
        "Photos: if you can share a few, they make it easier to understand the job.",
        'The result you want: what "done" looks like for you.',
        "Timing: whether the work is urgent or can fit a flexible schedule.",
        "Anything else on your list: if there's more than one job, mention them all.",
      ],
    },
    benefits: [
      {
        title: "Dependable Service",
        description: "Honest, reliable help when you need something taken care of.",
      },
      {
        title: "Careful Workmanship",
        description: "Small jobs get the same attention as large ones.",
      },
      {
        title: "Straightforward Process",
        description: "Clear communication from the first call to the finished job.",
      },
    ],
    process: SHARED_PROCESS,
    gallery: [PHOTOS.laundryDone, PHOTOS.closet, PHOTOS.cabinetryBench],
    faqs: [
      {
        q: "Can I request help with a smaller home improvement project?",
        a: "Yes. Home repairs, maintenance, and smaller improvement projects are part of what we do. Use the form on our home page or call (248) 765-6740 and tell us what you need.",
      },
      {
        q: "How do I describe the repairs or improvements I need?",
        a: "Say what needs attention and where, what result you want, and when you'd like it done. Photos help if you have them. You can always add details when we follow up.",
      },
      {
        q: "What kinds of jobs count as handyman work?",
        a: "Home repairs, maintenance, and smaller home improvement projects. If you're not sure whether your project fits, just ask.",
      },
    ],
    heroImage: PHOTOS.laundryDone,
    featureImage: PHOTOS.closet,
    galleryNote:
      "Home improvement photographs from Corridor Customs projects. The cabinetry shot was taken during installation.",
  },
} satisfies Record<ServiceKey, ServiceConfig>;

// Apply title/description overrides from site.config.json.
export const SERVICES = Object.fromEntries(
  Object.entries(BASE_SERVICES).map(([key, base]) => {
    const o = siteConfig.services.overrides[key as ServiceKey] ?? {};
    return [
      key,
      {
        ...base,
        ...(o.title ? { title: o.title } : {}),
        ...(o.shortDescription ? { shortDescription: o.shortDescription } : {}),
      },
    ];
  }),
) as Record<ServiceKey, ServiceConfig>;

export function isServiceEnabled(key: ServiceKey) {
  return siteConfig.services.enabled.includes(key);
}

// Ordered list for the header dropdown, footer links, and the home services grid.
export const SERVICE_LIST: ServiceConfig[] = siteConfig.services.enabled.map((k) => SERVICES[k]);
