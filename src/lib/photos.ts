// ───────────────────────────────────────────────────────────────────────────
// Authentic Corridor Customs project photographs (from the client's Facebook
// page), optimized to WebP in /public/images/projects. EXIF/GPS metadata is
// stripped and orientation is baked in. Originals are kept untouched in the
// client's source folder.
//
// Each entry carries its intrinsic size so <img> can reserve space (no layout
// shift). `position` is the object-position used when the photo is cropped.
// ───────────────────────────────────────────────────────────────────────────

export type Photo = {
  src: string;
  /** Smaller rendition for cards / thumbnails. */
  srcSm: string;
  /** Intrinsic width of `src`. */
  width: number;
  /** Intrinsic height of `src`. */
  height: number;
  /** Intrinsic width of `srcSm`. */
  widthSm: number;
  alt: string;
  label: string;
  /** CSS object-position when cropped into a fixed-ratio frame. */
  position?: string | undefined;
};

const base = "/images/projects";

function photo(
  file: string,
  size: { w: number; h: number; wSm: number },
  alt: string,
  label: string,
  position?: string,
): Photo {
  return {
    src: `${base}/${file}.webp`,
    srcSm: `${base}/${file}-sm.webp`,
    width: size.w,
    height: size.h,
    widthSm: size.wSm,
    alt,
    label,
    position,
  };
}

const PORTRAIT = { w: 900, h: 1200, wSm: 480 };
const LANDSCAPE = { w: 1200, h: 900, wSm: 640 };

export const PHOTOS = {
  kitchen: photo(
    "kitchen-island-cabinetry",
    PORTRAIT,
    "Kitchen with white cabinetry, a window over the sink, and a large butcher-block island",
    "Kitchen",
    "50% 38%",
  ),
  showerWhite: photo(
    "shower-white-tile-brass-fixtures",
    PORTRAIT,
    "Shower with white vertical stacked tile, brass shower head and fixtures, and two brass shelves",
    "Tiled Shower",
    "50% 40%",
  ),
  showerGray: photo(
    "shower-gray-tile",
    PORTRAIT,
    "Shower walls finished in large-format gray marble-look tile",
    "Shower Tile",
    "50% 40%",
  ),
  closet: photo(
    "walk-in-closet-shelving",
    PORTRAIT,
    "Walk-in closet with floor-to-ceiling white built-in shelving, drawers, and crown molding",
    "Built-In Storage",
    "50% 45%",
  ),
  cabinetryBench: photo(
    "built-in-cabinetry-bench",
    LANDSCAPE,
    "Custom white cabinetry with paneled wall and a butcher-block bench seat taking shape during installation",
    "Custom Cabinetry",
    "50% 55%",
  ),
  laundryProgress: photo(
    "laundry-room-in-progress",
    PORTRAIT,
    "Laundry room mid-project with a paneled counter base and framing boards going in above the washer and dryer",
    "Laundry Room, In Progress",
  ),
  laundryDone: photo(
    "laundry-room-completed",
    PORTRAIT,
    "Finished laundry room with white shaker cabinets and a butcher-block counter over the washer and dryer",
    "Laundry Room, Finished",
    "50% 40%",
  ),
  basementFraming: photo(
    "basement-framing",
    PORTRAIT,
    "Basement with wall framing in place under a black coffered ceiling with recessed lights",
    "Basement, Framing",
    "50% 45%",
  ),
  basementWalls: photo(
    "basement-walls-painted",
    PORTRAIT,
    "Basement with finished gray walls, two doorway openings, and a black coffered ceiling",
    "Basement, Walls Up",
    "50% 40%",
  ),
} as const;

// Dedicated wide crop of the kitchen photo for the desktop hero (cropped from
// the original pixels, not upscaled). Mobile uses the portrait kitchen photo.
export const HERO_IMAGE = {
  wide: { src: "/images/projects/hero-kitchen-wide.webp", width: 1536, height: 960 },
  portrait: PHOTOS.kitchen,
  alt: "Kitchen renovation with white cabinetry and a butcher-block island, a Corridor Customs project",
};

export const OG_IMAGE = "/brand/og-image.jpg";

/** Pairs of photos from the same room, earlier and later in the project. */
export const PROGRESS_PAIRS = [
  {
    title: "Laundry Room Build-Out",
    before: { photo: PHOTOS.laundryProgress, label: "In Progress" },
    after: { photo: PHOTOS.laundryDone, label: "Finished" },
  },
  {
    title: "Basement Renovation",
    before: { photo: PHOTOS.basementFraming, label: "Framing" },
    after: { photo: PHOTOS.basementWalls, label: "Walls Up" },
  },
] as const;
