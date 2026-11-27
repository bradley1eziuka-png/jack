import { ArrowRight } from "lucide-react";

import { SERVICE_LIST } from "@/lib/services-data";
import { PhotoImg } from "./photo";
import { SectionHeading } from "./section-heading";

// Homepage services: the first three enabled services (kitchen, bathroom,
// basement) are the featured cards. Anything after them (handyman) appears as a
// slimmer secondary row so it stays available without competing for attention.
const FEATURED = SERVICE_LIST.slice(0, 3);
const SECONDARY = SERVICE_LIST.slice(3);

export function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What We Do"
          title="Kitchen, Bathroom & Basement Renovations"
          description="Remodeling planned around how you live and finished with care, plus handyman help for repairs and smaller projects."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FEATURED.map((service, i) => (
            <article
              key={service.title}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.3)] ${
                i === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <PhotoImg
                  photo={service.heroImage}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {service.shortDescription}
                </p>
                <a
                  href={service.path}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all hover:gap-2.5"
                >
                  Learn about {service.title.toLowerCase()}
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {SECONDARY.map((service) => (
          <a
            key={service.title}
            href={service.path}
            className="group mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-secondary/50 p-6 transition-colors hover:border-brand/40 hover:bg-secondary sm:flex-row sm:items-center sm:justify-between sm:p-7 lg:mt-8"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                Also Available
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-primary">
                {service.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                {service.shortDescription}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition-all group-hover:gap-2.5">
              Learn about {service.title.toLowerCase()}
              <ArrowRight className="size-4" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
