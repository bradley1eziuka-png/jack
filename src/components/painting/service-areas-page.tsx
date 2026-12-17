import { ArrowRight, ChevronRight, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, LOCATION_LABEL } from "@/lib/site-config";
import { areaPageForName } from "@/lib/service-areas";
import { SERVICE_LIST } from "@/lib/services-data";
import { ctaButton } from "./buttons";
import { SectionHeading } from "./section-heading";

// Service area overview. One genuinely useful page rather than a set of
// near-identical city pages: it explains where Corridor Customs is based,
// which communities it serves, and what it does, and links to each service.
export function ServiceAreasPage() {
  const nearby = siteConfig.business.serviceAreas;
  const base = LOCATION_LABEL.replace(/, [A-Z]{2}$/, "");
  return (
    <>
      <section id="top" className="relative isolate overflow-hidden bg-primary">
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-32 text-center sm:pb-24 sm:pt-36">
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
                Areas We Serve
              </li>
            </ol>
          </nav>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Serving {base} and Surrounding Communities
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Corridor Customs is based in {LOCATION_LABEL.replace("MI", "Michigan")} and provides
            residential renovation and home improvement services to homeowners throughout the
            surrounding area.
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
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="Where We Work"
            title="Communities We Serve"
            description={`${base} is our home base. We also work with homeowners in these nearby communities.`}
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <li className="flex items-center gap-2 rounded-xl border border-brand/40 bg-brand/5 px-4 py-3 text-sm font-semibold text-primary">
              <MapPin className="size-4 shrink-0 text-brand" aria-hidden />
              {base}
              <span className="sr-only"> (home base)</span>
            </li>
            {nearby.map((area) => {
              const name = area.replace(/, [A-Z]{2}$/, "");
              const page = areaPageForName(area);
              const chip =
                "flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground/85";
              return (
                <li key={area}>
                  {page ? (
                    <a
                      href={page.path}
                      className={`${chip} h-full transition-colors hover:border-brand/50 hover:text-primary`}
                    >
                      <MapPin className="size-4 shrink-0 text-brand" aria-hidden />
                      {name}
                      <ArrowRight className="ml-auto size-3.5 shrink-0 text-brand" aria-hidden />
                    </a>
                  ) : (
                    <span className={`${chip} h-full`}>
                      <MapPin className="size-4 shrink-0 text-brand" aria-hidden />
                      {name}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
            Communities with an arrow have their own page with details on remodeling there. Not sure
            whether your home is in our service area? Tell us where your project is when you request
            an estimate and we'll let you know.
          </p>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="What We Do"
            title="Remodeling and Home Improvement Services"
            description="The same services are available throughout our service area."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {SERVICE_LIST.map((service) => (
              <a
                key={service.slug}
                href={service.path}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                <h2 className="font-display text-xl font-semibold tracking-tight text-primary">
                  {service.title}
                </h2>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {service.shortDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all group-hover:gap-2.5">
                  Learn about {service.title.toLowerCase()}
                  <ArrowRight className="size-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Request an Estimate for Your Home Renovation
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Whether it's a small repair or a full renovation, the first step is a conversation.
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
    </>
  );
}
