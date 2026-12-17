import { ArrowRight, Phone } from "lucide-react";

import { siteConfig } from "@/config";
import { areaPageForName } from "@/lib/service-areas";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, LOCATION_LABEL } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// The homepage "Contact" section — a call-to-call block and service-area note that points
// to the estimate form in the hero. The form itself lives in the hero so the
// page never shows two identical forms.
export function ContactSection() {
  return (
    <section id="contact" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Talk About Your Project"
          description="Share a few details about your home improvement project, and we'll be in touch to discuss the next steps."
        />

        <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-border bg-secondary/50 p-8 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Prefer to talk it through?
          </p>
          <a
            href={BUSINESS_PHONE_TEL}
            className="mt-3 flex items-center justify-center gap-3 font-display text-3xl font-semibold tracking-tight text-primary transition-colors hover:text-brand"
          >
            <Phone className="size-7 text-brand" />
            {BUSINESS_PHONE}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Call us directly and we'll talk through your project and answer your questions.
          </p>
        </div>

        {LOCATION_LABEL && (
          <div className="mx-auto mt-10 max-w-2xl">
            <h3 className="font-display text-lg font-semibold tracking-tight text-primary">
              Serving Howell and Surrounding Communities
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Based in Howell, Michigan, Corridor Customs provides residential renovation and home
              improvement services to homeowners throughout the surrounding communities, including{" "}
              {siteConfig.business.serviceAreas.map((a, i, all) => {
                const name = a.replace(/, MI$/, "");
                const page = areaPageForName(a);
                return (
                  <span key={a}>
                    {i === 0 ? "" : i === all.length - 1 ? ", and " : ", "}
                    {page ? (
                      <a
                        href={page.path}
                        className="underline underline-offset-4 hover:text-primary"
                      >
                        {name}
                      </a>
                    ) : (
                      name
                    )}
                  </span>
                );
              })}
              .{" "}
              <a
                href="/service-areas"
                className="font-semibold text-brand underline underline-offset-4"
              >
                See all areas we serve
              </a>
              .
            </p>
          </div>
        )}

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/#estimate" className={ctaButton({ variant: "solid", size: "lg" })}>
            Request an Estimate
            <ArrowRight className="size-4" />
          </a>
          <a href={BUSINESS_PHONE_TEL} className={ctaButton({ variant: "outline", size: "lg" })}>
            <Phone className="size-4" />
            Call {BUSINESS_PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
