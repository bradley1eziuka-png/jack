import { ArrowRight } from "lucide-react";

import { FEATURED_PROJECTS, PROJECTS } from "@/lib/projects";
import { ctaButton } from "./buttons";
import { ProgressStrip } from "./progress-strip";
import { ProjectGrid } from "./project-gallery";
import { SectionHeading } from "./section-heading";

// Homepage "Our Work": a short, curated set of distinct projects (one cover per
// project, more photos in the viewer) plus two start-to-finish progressions.
// The full collection lives on /our-work.
const PROGRESSIONS = ["BATH-01", "BSMT-01"]
  .map((id) => PROJECTS.find((p) => p.id === id))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

export function ProjectsShowcase() {
  return (
    <section id="our-work" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Explore Our Recent Projects"
          description="Kitchens, bathrooms, a basement, and home improvement projects. Tap any project to see more photos."
        />

        <div className="mt-14">
          <ProjectGrid projects={FEATURED_PROJECTS} />
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Progress Photos"
            title="The Work, Stage by Stage"
            description="The same space at different stages of the work."
          />
          <div className="mx-auto mt-12 max-w-5xl space-y-8">
            {PROGRESSIONS.map((p) => (
              <ProgressStrip key={p.id} project={p} />
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <a href="/our-work" className={ctaButton({ variant: "outline", size: "md" })}>
            View All Projects
            <ArrowRight className="size-4" />
          </a>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Photos from Corridor Customs projects, some taken while work was underway
          </p>
        </div>
      </div>
    </section>
  );
}
