// ───────────────────────────────────────────────────────────────────────────
// Dedicated service-area pages (/service-areas/<slug>).
//
// Copy lives in src/config/service-area-pages.json so the sitemap script can
// read the same slugs. Corridor Customs is based in Howell, MI; these pages
// describe where it WORKS, never an office, and make no claims about projects,
// customers, years, licensing, pricing or timelines in a given city.
// ───────────────────────────────────────────────────────────────────────────
import data from "@/config/service-area-pages.json";
import type { ServiceKey } from "@/config";
import { BUSINESS_NAME } from "./site-config";
import { PROJECTS, type Project } from "./projects";

export type AreaFocus = { title: string; text: string };

export type AreaPage = {
  slug: string;
  /** City name without state, e.g. "Royal Oak". */
  name: string;
  /** "Royal Oak, MI". */
  label: string;
  path: string;
  title: string;
  h1: string;
  metaDescription: string;
  lead: string;
  intro: string[];
  focusTitle: string;
  focus: AreaFocus[];
  checklistTitle: string;
  checklist: string[];
  services: Record<ServiceKey, string>;
  projects: Project[];
  faqs: { q: string; a: string }[];
  /** City names; linked when they have their own page. */
  nearby: string[];
};

type RawArea = Omit<AreaPage, "label" | "path" | "title" | "h1" | "projects"> & {
  projects: string[];
};

export const AREA_PAGES: AreaPage[] = (data.pages as RawArea[]).map((a) => ({
  ...a,
  label: `${a.name}, MI`,
  path: `/service-areas/${a.slug}`,
  title: `Home Remodeling in ${a.name}, MI | ${BUSINESS_NAME}`,
  h1: `Home Remodeling in ${a.name}, MI`,
  projects: a.projects
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p)),
}));

export function areaPageBySlug(slug: string): AreaPage | undefined {
  return AREA_PAGES.find((a) => a.slug === slug);
}

/** Dedicated page for a city name ("Royal Oak" or "Royal Oak, MI"), if one exists. */
export function areaPageForName(name: string): AreaPage | undefined {
  const bare = name.replace(/, [A-Z]{2}$/, "");
  return AREA_PAGES.find((a) => a.name === bare);
}
