// ───────────────────────────────────────────────────────────────────────────
// Portfolio projects. One record per real renovation, with every photograph
// of that project grouped together. The homepage, the service pages and
// the /our-work page all read from this single list.
//
// To add a project: process its photos (scripts/process-photos.py), add a
// record here, set `featured` for homepage placement, and list the services
// it supports. Internal ids (KIT-01 …) match docs/photo-inventory.json.
//
// Rules: titles describe only what the photos show. No customer names,
// addresses, cities, dates, costs or scopes are stated. A project is marked
// "completed" only when the photos show finished work; otherwise
// "in-progress", which the UI labels clearly.
// ───────────────────────────────────────────────────────────────────────────

import type { ServiceKey } from "@/config";
import { PHOTOS, type Photo } from "./photos";
import { VIDEOS, type ProjectVideo } from "./project-videos";

export type ProjectCategory = "kitchen" | "bathroom" | "basement" | "home";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  kitchen: "Kitchens",
  bathroom: "Bathrooms",
  basement: "Basements",
  home: "Home Improvements",
};

export type ProjectStage = { label: string; photo: Photo };

export type Project = {
  /** Internal identifier (see docs/photo-inventory.json). */
  id: string;
  title: string;
  category: ProjectCategory;
  /**
   * "completed" only when the photographs show finished work AND the owner has
   * confirmed it. "unconfirmed" = the photos show improvements but completion
   * has not been confirmed (no badge, no "result" styling).
   */
  status: "completed" | "in-progress" | "unconfirmed";
  /** One factual sentence describing what the photos show. */
  summary: string;
  cover: Photo;
  /** Additional photographs, shown in the project gallery after the cover. */
  more: Photo[];
  /**
   * Same-space photographs in order of progress. Shown side by side (angles
   * differ, so no slider). Labels describe only what each photo shows.
   */
  stages?: ProjectStage[];
  /**
   * Optional full chronological photo order for the viewer (original conditions →
   * finished work). When absent, the viewer lists stages, then the cover, then `more`.
   */
  sequence?: Photo[];
  /** Click-to-play videos, listed in the viewer after the photographs. */
  videos?: ProjectVideo[];
  /** Show on the homepage. */
  featured: boolean;
  /** Sort order within lists (lower first). */
  order: number;
  /** Service pages that list this project. */
  services: ServiceKey[];
};

const RAW_PROJECTS: Project[] = [
  {
    id: "KIT-02",
    title: "Kitchen Cabinets and Counters",
    category: "kitchen",
    status: "completed",
    summary:
      "Dark brown shaker cabinets with brass pulls, a white quartz counter, and a white tile backsplash.",
    cover: PHOTOS.kitchenBrownRange,
    more: [PHOTOS.kitchenBrownWall],
    featured: true,
    order: 10,
    services: ["kitchen"],
  },
  {
    id: "KIT-01",
    title: "Kitchen Renovation",
    category: "kitchen",
    status: "completed",
    summary:
      "White shaker cabinets, dark stone counters, a patterned tile backsplash, a farmhouse sink, and an island.",
    cover: PHOTOS.kitchenSinkCooktop,
    more: [PHOTOS.kitchenWideIsland],
    featured: true,
    order: 9,
    services: ["kitchen"],
  },
  {
    // Standalone: not grouped with KIT-01 because the photos do not conclusively
    // show the same property. Make no claim about which house this is.
    id: "KIT-04",
    title: "Glass-Front Beverage Bar",
    category: "kitchen",
    status: "completed",
    summary:
      "White shaker cabinets with glass-front uppers, floating wood shelves, an arabesque tile backsplash, and an under-counter beverage cooler.",
    cover: PHOTOS.kitchenBar,
    more: [],
    featured: false,
    order: 13,
    services: ["kitchen"],
  },
  {
    id: "KIT-03",
    title: "Kitchen with Butcher-Block Island",
    category: "kitchen",
    status: "completed",
    summary: "Cream painted cabinets and a large island topped with dark butcher block.",
    cover: PHOTOS.kitchenWalnutIsland,
    more: [],
    featured: false,
    order: 12,
    services: ["kitchen"],
  },

  {
    id: "BATH-01",
    title: "Tiled Shower Renovation",
    category: "bathroom",
    status: "completed",
    summary:
      "A shower built from backer board to white vertical tile, brass fixtures, and a glass sliding door.",
    cover: PHOTOS.showerWhiteGlass,
    more: [PHOTOS.showerWhiteFixtures],
    stages: [
      { label: "Cement Board", photo: PHOTOS.showerCementBoard },
      { label: "Tile Going Up", photo: PHOTOS.showerWhiteTilingProgress },
      { label: "Tile and Fixtures", photo: PHOTOS.showerWhiteFixtures },
      { label: "Glass Door Installed", photo: PHOTOS.showerWhiteGlass },
    ],
    featured: true,
    order: 20,
    services: ["bathroom", "tile"],
  },
  {
    id: "BATH-04",
    title: "Powder Room Remodel",
    category: "bathroom",
    status: "completed",
    summary:
      "Floral wallpaper, white wainscoting and crown molding, and a black vanity with brass hardware.",
    cover: PHOTOS.powderRoom,
    more: [],
    featured: false,
    order: 21,
    services: ["bathroom"],
  },
  {
    id: "BATH-03",
    title: "Bathroom Remodel with Soaking Tub",
    category: "bathroom",
    status: "unconfirmed",
    summary:
      "A bathroom with a corner soaking tub, large marble-look floor tile, a wood vanity and a tiled shower, photographed at several stages of the work.",
    cover: PHOTOS.bathFinishedWide,
    more: [],
    stages: [
      { label: "Earlier Photo", photo: PHOTOS.bathBeforeShower },
      { label: "Tile Going Up", photo: PHOTOS.bathShowerTileUp },
      { label: "Tile Installed", photo: PHOTOS.bathShowerTileDone },
      { label: "With Glass Door", photo: PHOTOS.bathFinishedShower },
    ],
    sequence: [
      PHOTOS.bathBeforeVanity,
      PHOTOS.bathBeforeShower,
      PHOTOS.bathShowerTileUp,
      PHOTOS.bathFloorTile,
      PHOTOS.bathVanityTubDeck,
      PHOTOS.bathShowerWallTile,
      PHOTOS.bathShowerTileDone,
      PHOTOS.bathFinishedWide,
      PHOTOS.bathTub,
      PHOTOS.bathFinishedTub,
      PHOTOS.bathFinishedVanity,
      PHOTOS.bathFinishedShower,
      PHOTOS.bathFinishedShowerDetail,
      PHOTOS.bathFinishedToiletRoom,
    ],
    videos: [VIDEOS.showerWalkthrough, VIDEOS.vanityTubInProgress],
    featured: true,
    order: 19,
    services: ["bathroom", "tile"],
  },
  {
    id: "BATH-02",
    title: "Shower Tile Installation",
    category: "bathroom",
    status: "in-progress",
    summary:
      "A shower taken from pan and backer board through waterproofing to large-format gray tile.",
    cover: PHOTOS.showerGrayTiled,
    more: [],
    stages: [
      { label: "Pan and Backer Board", photo: PHOTOS.showerPanBacker },
      { label: "Waterproofing", photo: PHOTOS.showerWaterproofing },
      { label: "Tile Installation", photo: PHOTOS.showerGrayTiling },
      { label: "Tile Installed", photo: PHOTOS.showerGrayTiled },
    ],
    featured: false,
    order: 23,
    services: ["bathroom", "tile"],
  },

  {
    id: "BSMT-02",
    title: "Painted Basement Interior",
    category: "basement",
    status: "unconfirmed",
    summary:
      "A basement with painted white walls, black-painted ceiling joists, and a gray painted floor, shown with a laundry area and a bathroom vanity.",
    cover: PHOTOS.basementPaintedWide,
    more: [PHOTOS.basementPaintedMain, PHOTOS.basementLaundryArea, PHOTOS.basementVanity],
    featured: true,
    order: 30,
    services: ["basement"],
  },
  {
    id: "BSMT-01",
    title: "Basement Framing and Drywall",
    category: "basement",
    status: "in-progress",
    summary:
      "A basement with a black coffered ceiling, taken from wall framing through drywall. The floor is not yet finished.",
    cover: PHOTOS.basementDrywallUp,
    more: [],
    stages: [
      { label: "Framing", photo: PHOTOS.basementFramingWide },
      { label: "Drywall Up", photo: PHOTOS.basementDrywallUp },
      { label: "Latest Progress", photo: PHOTOS.basementWallsLatest },
    ],
    featured: false,
    order: 31,
    services: ["basement"],
  },

  {
    id: "HOME-04",
    title: "Custom Closet Storage",
    category: "home",
    status: "completed",
    summary:
      "Built-in white shelving, drawers, and hanging space in a walk-in closet with accent lighting at the floor.",
    cover: PHOTOS.closetDrawers,
    more: [PHOTOS.closetEntry],
    featured: true,
    order: 40,
    services: ["carpentry", "handyman"],
  },
  {
    id: "HOME-01",
    title: "Laundry Room Improvement",
    category: "home",
    status: "in-progress",
    summary:
      "A paneled counter base, white upper cabinets, a butcher-block counter, and open cubby shelving.",
    cover: PHOTOS.laundryFinished,
    more: [PHOTOS.laundryShelving],
    stages: [
      { label: "Counter Base", photo: PHOTOS.laundryProgress },
      { label: "Cabinets and Counter", photo: PHOTOS.laundryFinished },
    ],
    featured: false,
    order: 41,
    services: ["carpentry", "handyman"],
  },
  {
    id: "HOME-02",
    title: "Kitchen Nook Built-Ins",
    category: "home",
    status: "in-progress",
    summary:
      "White cabinets, paneled wall, and a built-in bench taking shape beside a round table.",
    cover: PHOTOS.cabinetryBench,
    more: [],
    stages: [
      { label: "Cabinets Hung", photo: PHOTOS.nookCabinetsHung },
      { label: "Bench and Paneling", photo: PHOTOS.cabinetryBench },
      { label: "Latest Progress", photo: PHOTOS.nookLatest },
    ],
    featured: false,
    order: 42,
    services: ["carpentry", "handyman"],
  },
  {
    id: "HOME-03",
    title: "Walk-In Closet Shelving",
    category: "home",
    status: "completed",
    summary:
      "Floor-to-ceiling white shelving and drawers with crown molding and a full-length mirror.",
    cover: PHOTOS.closetCrownMolding,
    more: [],
    featured: false,
    order: 43,
    services: ["carpentry", "handyman"],
  },
  {
    id: "HOME-05",
    title: "Pantry Shelving",
    category: "home",
    status: "completed",
    summary: "A corner pantry with white shelving and a butcher-block counter.",
    cover: PHOTOS.pantry,
    more: [],
    featured: false,
    order: 44,
    services: ["carpentry", "handyman"],
  },
  {
    id: "HOME-08",
    title: "Entry Bench and Cubbies",
    category: "home",
    status: "completed",
    summary:
      "A white built-in bench with a wood seat, coat hooks, and open cubbies at the front door.",
    cover: PHOTOS.entryBuiltIn,
    more: [],
    featured: false,
    order: 45,
    services: ["carpentry", "handyman"],
  },
  {
    id: "HOME-06",
    title: "Tile Flooring",
    category: "home",
    status: "completed",
    summary: "A checkerboard floor in large gray and white marble-look tile.",
    cover: PHOTOS.tileChecker,
    more: [PHOTOS.tileCheckerHall],
    featured: false,
    order: 46,
    services: ["tile", "handyman"],
  },
  {
    id: "HOME-07",
    title: "Herringbone Flooring",
    category: "home",
    status: "completed",
    summary: "Wood-look plank flooring laid in a herringbone pattern.",
    cover: PHOTOS.herringbone,
    more: [PHOTOS.herringboneRoom],
    featured: false,
    order: 47,
    services: ["handyman"],
  },
];

// Finished work leads everywhere; in-progress projects always follow it.
const rank = (p: Project) => (p.status === "in-progress" ? 1 : 0);
export const PROJECTS: Project[] = [...RAW_PROJECTS].sort(
  (a, b) => rank(a) - rank(b) || a.order - b.order,
);

/**
 * Every photograph of a project without duplicates. Projects with stages are
 * listed in stage order (so the viewer steps through the work chronologically);
 * other photos follow.
 */
export function projectPhotos(project: Project): Photo[] {
  if (project.sequence) return project.sequence;
  const seen = new Set<string>();
  const out: Photo[] = [];
  const staged = (project.stages ?? []).map((s) => s.photo);
  for (const p of [...staged, project.cover, ...project.more]) {
    if (!seen.has(p.src)) {
      seen.add(p.src);
      out.push(p);
    }
  }
  return out;
}

export function projectsForService(key: ServiceKey): Project[] {
  return PROJECTS.filter((p) => p.services.includes(key));
}

export const FEATURED_PROJECTS: Project[] = PROJECTS.filter((p) => p.featured);

/** Categories that actually contain projects (drives the filter buttons). */
export const ACTIVE_CATEGORIES: ProjectCategory[] = (
  ["kitchen", "bathroom", "basement", "home"] as const
).filter((c) => PROJECTS.some((p) => p.category === c));
