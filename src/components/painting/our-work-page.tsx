import { useState } from "react";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { ACTIVE_CATEGORIES, CATEGORY_LABELS, PROJECTS, type ProjectCategory } from "@/lib/projects";
import { SERVICE_LIST, isServiceEnabled } from "@/lib/services-data";
import { cn } from "@/lib/utils";
import { ctaButton } from "./buttons";
import { ProgressStrip } from "./progress-strip";
import { ProjectGrid } from "./project-gallery";
import { ProjectVideos } from "./project-videos";
import { SectionHeading } from "./section-heading";

// Category filters plus two service filters: custom carpentry and tile installation
// cut across the room-based categories (a tiled shower is a bathroom AND tile work).
type Filter = "all" | ProjectCategory | "carpentry" | "tile";
const SERVICE_FILTERS = [
  { key: "carpentry", label: "Custom Carpentry" },
  { key: "tile", label: "Tile Installation" },
] as const;

// Dedicated portfolio page: one card per project, filterable by category, with
// every project's extra photos available in the viewer, then the projects that
// have documented progress stages.
export function OurWorkPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown =
    filter === "all"
      ? PROJECTS
      : filter === "carpentry" || filter === "tile"
        ? PROJECTS.filter((p) => p.services.includes(filter))
        : PROJECTS.filter((p) => p.category === filter);
  const withStages = shown.filter((p) => (p.stages?.length ?? 0) > 1);
  const withVideos = shown.filter((p) => (p.videos?.length ?? 0) > 0);
  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All Projects" },
    ...ACTIVE_CATEGORIES.map((c) => ({ key: c, label: CATEGORY_LABELS[c] })),
    ...SERVICE_FILTERS.filter((f) => isServiceEnabled(f.key)),
  ];

  return (
    <>
      <section id="top" className="relative isolate overflow-hidden bg-primary">
        <div className="mx-auto max-w-4xl px-6 pb-16 pt-32 text-center sm:pb-20 sm:pt-36">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center justify-center gap-1.5 text-sm text-white/80">
              <li>
                <a href="/" className="underline-offset-4 hover:text-white hover:underline">
                  Home
                </a>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                Our Work
              </li>
            </ol>
          </nav>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Explore Our Remodeling Projects
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Photographs of kitchen, bathroom, basement, carpentry, tile, and home improvement work
            by Corridor Customs. Each project groups its photos together, and projects photographed
            mid-work are labeled In Progress.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#estimate" className={ctaButton({ variant: "white", size: "lg" })}>
              Request an Estimate
              <ArrowRight className="size-4" />
            </a>
            <a
              href={BUSINESS_PHONE_TEL}
              className={ctaButton({ variant: "outlineLight", size: "lg" })}
            >
              <Phone className="size-4" />
              Call {BUSINESS_PHONE}
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="sr-only">Projects</h2>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap justify-center gap-2.5"
          >
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "h-11 rounded-full border px-5 text-sm font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  filter === f.key
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-card text-primary hover:border-brand/50",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
          </p>

          <div className="mt-12">
            <ProjectGrid projects={shown} priority />
          </div>
        </div>
      </section>

      {withStages.length > 0 && (
        <section className="section-pad bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Progress Photos"
              title="The Work, Stage by Stage"
              description="Projects documented at several stages. Each photo shows the same space as the work moved forward."
            />
            <div className="mx-auto mt-12 max-w-5xl space-y-8">
              {withStages.map((p) => (
                <ProgressStrip key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {withVideos.length > 0 && (
        <section className="section-pad bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Project Videos"
              title="See the Work in Motion"
              description="Two short clips from the bathroom project above: a shower walkthrough and a progress walkthrough taken while work was underway. Press play to watch; nothing downloads until you do."
            />
            <div className="mt-12">
              <ProjectVideos projects={withVideos} />
            </div>
          </div>
        </section>
      )}

      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading
            eyebrow="Our Services"
            title="Have a Project in Mind?"
            description="Tell us about your space and what you'd like to change, and we'll be in touch to discuss the next steps."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {SERVICE_LIST.map((s) => (
              <a
                key={s.slug}
                href={s.path}
                className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-brand/50"
              >
                {s.title}
              </a>
            ))}
          </div>
          <div className="mt-9">
            <a href="/#estimate" className={ctaButton({ variant: "solid", size: "lg" })}>
              Request an Estimate
              <ArrowRight className="size-4" />
            </a>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Corridor Customs is based in Howell, Michigan.{" "}
            <a
              href="/service-areas"
              className="font-semibold text-brand underline underline-offset-4"
            >
              See the communities we serve
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
