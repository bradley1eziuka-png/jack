import { ArrowRight, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, COPY } from "@/lib/site-config";
import { HERO_IMAGE } from "@/lib/photos";
import { ctaButton } from "./buttons";
import { EstimateFormCard } from "./estimate-form";

// Two-column hero: headline + description + CTAs on the left,
// estimate form card on the right. Stacks vertically on mobile in
// the order: headline/description → CTAs → form.
export function Hero() {
  return (
    <section id="top" className="relative isolate flex items-center overflow-hidden lg:min-h-svh">
      <div className="absolute inset-0 -z-10">
        {/* Portrait kitchen photo on narrow screens, dedicated wide crop from 1024px up. */}
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={HERO_IMAGE.wide.src}
            width={HERO_IMAGE.wide.width}
            height={HERO_IMAGE.wide.height}
          />
          <img
            src={HERO_IMAGE.portrait.src}
            width={HERO_IMAGE.portrait.width}
            height={HERO_IMAGE.portrait.height}
            alt=""
            className="h-full w-full object-cover object-[50%_50%]"
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-linear-to-b from-primary/70 via-primary/55 to-primary/50" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/75 via-primary/40 to-primary/10" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-28 sm:pt-32 lg:pb-6 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-16">
          {/* Left column ~55% */}
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex lg:mb-4 items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {COPY.hero.eyebrow}
            </p>

            <h1 className="font-display text-balance text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[3.1rem] lg:leading-[1.06] xl:text-[3.5rem]">
              {COPY.hero.headline}
            </h1>

            {COPY.hero.tagline && (
              <p className="mt-4 font-display text-xl font-semibold tracking-tight text-accent sm:text-2xl lg:mt-3 lg:text-[1.35rem]">
                {COPY.hero.tagline}
              </p>
            )}

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85 lg:mt-4 lg:text-[1.05rem] xl:text-lg">
              {COPY.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 lg:mt-6 sm:flex-row sm:items-center">
              <a href="#estimate" className={ctaButton({ variant: "white", size: "lg" })}>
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

          {/* Right column ~40% — premium estimate form card */}
          <div className="lg:pl-4">
            <EstimateFormCard id="estimate" />
          </div>
        </div>
      </div>
    </section>
  );
}
