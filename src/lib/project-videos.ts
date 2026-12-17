// ───────────────────────────────────────────────────────────────────────────
// Project videos, processed by scripts/process-videos.sh into /public/videos
// (H.264 MP4, 720px wide, audio removed, plus a WebP poster frame). Videos are
// click-to-play and never preload: the browser downloads only the poster until
// a visitor presses play. Descriptions state only what the footage shows.
// ───────────────────────────────────────────────────────────────────────────

export type ProjectVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Length in seconds (shown in the UI). */
  duration: number;
  /** Short caption. */
  label: string;
  /** Plain-text description of what the footage shows (also the accessible name). */
  description: string;
};

export const VIDEOS = {
  showerWalkthrough: {
    src: "/videos/bathroom-shower-walkthrough.mp4",
    poster: "/videos/bathroom-shower-walkthrough-poster.webp",
    width: 720,
    height: 1280,
    duration: 20,
    label: "Shower Walkthrough",
    description:
      "A walkthrough of the tiled shower with a glass door: brick-pattern wall tile with a recessed niche, large marble-look wall and ceiling tile, a pebble-tile floor, a rain shower head, and a black-framed glass door.",
  },
  vanityTubInProgress: {
    src: "/videos/bathroom-vanity-tub-in-progress.mp4",
    poster: "/videos/bathroom-vanity-tub-in-progress-poster.webp",
    width: 720,
    height: 1280,
    duration: 14,
    label: "Renovation Progress Walkthrough: Vanity and Tub Deck",
    description:
      "A progress walkthrough taken while the work was underway, not a finished-room video: the wood vanity set in place with tape still on the handles, the corner tub deck not yet tiled, and leveling clips holding large shower wall tile.",
  },
} as const satisfies Record<string, ProjectVideo>;
