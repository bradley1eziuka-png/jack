import { ArrowRight, Check, ChevronRight, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SERVICE_LIST, type ServiceConfig } from "@/lib/services-data";
import { PhotoImg } from "./photo";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// Generates a complete service page from a single ServiceConfig so all four
// service pages share one cohesive layout, voice, and visual system.
export function ServicePage({ service }: { service: ServiceConfig }) {
  // The feature photo already appears beside the intro, so don't repeat it in the gallery.
  const rest = service.gallery.filter((p) => p.src !== service.featureImage.src);
  const gallery = rest.length > 0 ? rest : service.gallery;
  return (
    <>
      {/* ── Service hero ─────────────────────────────────────────────── */}
      <section id="top" className="relative isolate flex min-h-[68vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <PhotoImg
            photo={service.heroImage}
            alt=""
            sizes="(min-width: 1024px) 100vw, 50vw"
            eager
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/80 via-primary/65 to-primary/55" />
          <div className="absolute inset-0 bg-linear-to-r from-primary/70 via-primary/40 to-primary/25" />
        </div>

        <div className="mx-auto w-full max-w-4xl px-6 py-32 text-center sm:py-36 lg:py-40">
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
                {service.title}
              </li>
            </ol>
          </nav>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {service.eyebrow}
          </p>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {service.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {service.shortDescription}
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

      {/* ── Explanation ──────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="The Service" title={service.explanation.title} />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.explanation.body.split(/\n\s*\n/).map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
            <div className="mt-8">
              <a href="/#estimate" className={ctaButton({ variant: "solid", size: "md" })}>
                Request an Estimate
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
            <PhotoImg
              photo={service.featureImage}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Planning guidance ────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading eyebrow="Before You Start" title={service.planning.title} />
          <ul className="mt-10 space-y-4">
            {service.planning.points.map((point) => {
              const [lead, ...rest] = point.split(": ");
              return (
                <li
                  key={point}
                  className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
                >
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                  <p className="text-[0.95rem] leading-relaxed text-muted-foreground">
                    {rest.length ? (
                      <>
                        <span className="font-semibold text-primary">{lead}:</span>{" "}
                        {rest.join(": ")}
                      </>
                    ) : (
                      point
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="What We Focus On"
            title={`What Matters in ${service.title}`}
            description="The details that make the difference between a project that's finished and one that's done right."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="How It Works"
            title="A Straightforward Path From Idea to Finished Space"
            description="Three simple steps from your first conversation to a project you can be proud of."
          />
          <div className="relative mt-16">
            <div
              className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block"
              aria-hidden
            />
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
              {service.process.map((step) => (
                <div
                  key={step.number}
                  className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
                >
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-brand bg-background font-display text-xl font-semibold text-brand shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Our Work"
            title="Photos From Our Projects"
            description="Photographs from Corridor Customs projects."
          />
          <div
            className={`mt-14 columns-1 gap-6 lg:gap-8 [&>*]:mb-6 lg:[&>*]:mb-8 ${gallery.length > 1 ? "sm:columns-2" : "mx-auto max-w-xl"}`}
          >
            {gallery.map((item) => (
              <figure
                key={item.src}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
              >
                <PhotoImg
                  photo={item}
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/70 via-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <span className="h-px w-6 bg-accent" />
                  <span className="text-sm font-semibold tracking-wide">{item.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {service.galleryNote}
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`${service.title} FAQ`}
            description="Straightforward answers to help you feel ready to start your project."
          />
          <Accordion type="single" collapsible className="mt-12 space-y-4">
            {service.faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-card px-6 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold tracking-tight text-primary hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── Related services + areas ─────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="More From Corridor Customs" title="Explore Our Other Services" />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {SERVICE_LIST.filter((s) => s.slug !== service.slug).map((other) => (
              <a
                key={other.slug}
                href={other.path}
                className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-5 font-display text-base font-semibold tracking-tight text-primary transition-colors hover:border-brand/40"
              >
                {other.title}
                <ArrowRight className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Corridor Customs is based in Howell, Michigan. See the{" "}
            <a
              href="/service-areas"
              className="font-semibold text-brand underline underline-offset-4"
            >
              communities we serve
            </a>{" "}
            or return to the{" "}
            <a href="/" className="font-semibold text-brand underline underline-offset-4">
              Corridor Customs home page
            </a>
            .
          </p>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section
        id="estimate-cta"
        className="relative isolate scroll-mt-24 overflow-hidden bg-primary"
      >
        <div className="absolute inset-0 -z-10">
          <img
            src={service.heroImage.src}
            width={service.heroImage.width}
            height={service.heroImage.height}
            alt=""
            aria-hidden
            loading="lazy"
            style={{ objectPosition: service.heroImage.position }}
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/90 to-primary/75" />
        </div>
        <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24 lg:py-28">
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Request an Estimate for Your Home Renovation
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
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
