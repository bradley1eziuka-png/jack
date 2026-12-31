import { ArrowRight, Check, ChevronRight, MapPin, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { areaPageForName, type AreaPage as AreaPageData } from "@/lib/service-areas";
import { SERVICE_LIST } from "@/lib/services-data";
import { ctaButton } from "./buttons";
import { FaqList } from "./faq-list";
import { ProjectGrid } from "./project-gallery";
import { Process } from "./process";
import { SectionHeading } from "./section-heading";
import { WhyChooseUs } from "./why-choose-us";

// One service-area landing page. Layout and styling reuse the site's existing
// sections (hero treatment from the areas overview, service/benefit cards from the
// service pages, plus the shared WhyChooseUs and Process sections); the copy comes
// from src/config/service-area-pages.json and is unique per city.
export function AreaPage({ area }: { area: AreaPageData }) {
  // The first three services are the main cards; the rest are shown as compact cards.
  const main = SERVICE_LIST.slice(0, 3);
  const also = SERVICE_LIST.slice(3);
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section id="top" className="relative isolate overflow-hidden bg-primary">
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-32 text-center sm:pb-24 sm:pt-36">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-white/80">
              <li>
                <a href="/" className="underline-offset-4 hover:text-white hover:underline">
                  Home
                </a>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-4" />
              </li>
              <li>
                <a
                  href="/service-areas"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  Areas We Serve
                </a>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {area.label}
              </li>
            </ol>
          </nav>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            {area.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            {area.lead}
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

      {/* ── Introduction ─────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow={`Remodeling in ${area.name}`}
              title={`Your ${area.name} Remodeling Contractor`}
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {area.intro.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <MapPin className="size-4 text-brand" aria-hidden />
              Based in Howell, MI
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Serving homeowners in {area.label}.
            </p>
            <ul className="mt-5 space-y-2 text-[0.95rem]">
              {SERVICE_LIST.map((s) => (
                <li key={s.slug}>
                  <a
                    href={s.path}
                    className="inline-flex items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    {s.title}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <a href="/#estimate" className={ctaButton({ variant: "solid", size: "md" })}>
                Request an Estimate
                <ArrowRight className="size-4" />
              </a>
              <a
                href={BUSINESS_PHONE_TEL}
                className={ctaButton({ variant: "outline", size: "md" })}
              >
                <Phone className="size-4" />
                Call {BUSINESS_PHONE}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="What We Do"
            title={`Remodeling Services for ${area.name} Homeowners`}
            description="Kitchen, bathroom and basement renovations are our main focus, with custom carpentry, tile installation and handyman services for built-ins, floors and smaller projects."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3 lg:gap-8">
            {main.map((service) => (
              <a
                key={service.slug}
                href={service.path}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {area.services[service.key]}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all group-hover:gap-2.5">
                  Learn about {service.title.toLowerCase()}
                  <ArrowRight className="size-4" />
                </span>
              </a>
            ))}
          </div>
          {also.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-3 lg:gap-8">
              {also.map((service) => (
                <a
                  key={service.slug}
                  href={service.path}
                  className="group flex flex-col rounded-2xl border border-border bg-card/70 p-6 transition-colors hover:border-brand/40"
                >
                  <h3 className="font-display text-lg font-semibold tracking-tight text-primary">
                    Also available: {service.title}
                  </h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {area.services[service.key]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Learn about {service.title.toLowerCase()}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Local considerations ─────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Planning Your Project" title={area.focusTitle} />
          <div className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
            {area.focus.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm">
                  <Check className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What to have ready ───────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading eyebrow="Getting Started" title={area.checklistTitle} />
          <ul className="mt-10 space-y-4">
            {area.checklist.map((item) => (
              <li
                key={item}
                className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
              >
                <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Projects ─────────────────────────────────────────────────── */}
      {area.projects.length > 0 && (
        <section className="section-pad bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Our Work"
              title="Photos From Our Projects"
              description="Photographs from Corridor Customs projects. Project locations are not listed. Tap a project to see more photos."
            />
            <div className="mt-14">
              <ProjectGrid projects={area.projects} />
            </div>
            <div className="mt-12 text-center">
              <a href="/our-work" className={ctaButton({ variant: "outline", size: "md" })}>
                View All Projects
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      <WhyChooseUs />
      <Process />

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`Remodeling in ${area.name}: FAQ`}
            description="Straightforward answers to help you feel ready to start your project."
          />
          <FaqList faqs={area.faqs} />
        </div>
      </section>

      {/* ── Nearby areas ─────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-primary">
            Also Serving Nearby Communities
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Corridor Customs works with homeowners near {area.name}, including{" "}
            {area.nearby.map((name, i) => {
              const page = areaPageForName(name);
              const sep = i === 0 ? "" : i === area.nearby.length - 1 ? ", and " : ", ";
              return (
                <span key={name}>
                  {sep}
                  {page ? (
                    <a
                      href={page.path}
                      className="font-semibold text-brand underline underline-offset-4"
                    >
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </span>
              );
            })}
            . See{" "}
            <a
              href="/service-areas"
              className="font-semibold text-brand underline underline-offset-4"
            >
              all the areas we serve
            </a>
            .
          </p>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section className="bg-primary">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Request an Estimate for Your {area.name} Home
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
