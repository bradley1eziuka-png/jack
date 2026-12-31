import { ChevronRight, Phone } from "lucide-react";
import type { ReactNode } from "react";

import {
  BUSINESS_EMAIL,
  BUSINESS_LEGAL_NAME,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  LOCATION_LABEL,
} from "@/lib/site-config";
import { ctaButton } from "./buttons";

// Privacy policy. Every statement here was written from the actual
// implementation: the estimate form (src/components/painting/estimate-form.tsx),
// its delivery code (src/lib/form-submit.ts) and a source scan showing no
// cookies, analytics, advertising pixels or third-party embeds. If any of those
// change, update this page. Items the owner must confirm are listed in
// docs/PRIVACY-REVIEW.md.
export const PRIVACY_LAST_UPDATED = "December 30, 2026";

const FORMSPREE_PRIVACY_URL = "https://formspree.io/legal/privacy-policy/";
const VERCEL_PRIVACY_URL = "https://vercel.com/legal/privacy-notice";

const link = "font-semibold text-brand underline-offset-4 hover:underline";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-primary">{title}</h2>
      <div className="mt-3 space-y-4 text-[0.97rem] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export function PrivacyPage() {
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
                Privacy Policy
              </li>
            </ol>
          </nav>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            How {BUSINESS_LEGAL_NAME} handles the information you share when you request an
            estimate.
          </p>
          <p className="mt-4 text-sm text-white/70">Last updated {PRIVACY_LAST_UPDATED}</p>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <Section title="Who we are">
            <p>
              This website is operated by {BUSINESS_LEGAL_NAME}, a residential remodeling and home
              improvement business based in {LOCATION_LABEL.replace(", MI", ", Michigan")}. In this
              policy, "we" and "us" mean {BUSINESS_LEGAL_NAME}.
            </p>
          </Section>

          <Section title="Information you give us">
            <p>
              The only way this website collects personal information is the estimate request form.
              When you use it you provide:
            </p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>your full name, phone number and the service you need (required);</li>
              <li>
                your email address, project location and project details (optional, and entirely up
                to you).
              </li>
            </ul>
            <p>
              Please do not include sensitive information such as payment card numbers, government
              ID numbers or passwords in the project details.
            </p>
          </Section>

          <Section title="Information sent with your request">
            <p>When you submit the form, the request also automatically includes:</p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>
                our business name and that the request came from this website's estimate form;
              </li>
              <li>
                the address (URL) of the page you submitted it from, including any tracking
                parameters in that address;
              </li>
              <li>
                if you arrived through a link containing campaign parameters (utm_source,
                utm_medium, utm_campaign, utm_term or utm_content), the values of those parameters.
                We use them to understand which of our links led to a request.
              </li>
            </ul>
          </Section>

          <Section title="How we use your information">
            <p>
              We use what you submit to respond to your inquiry, to discuss your project and to
              follow up with you about an estimate. We may contact you by phone or email using the
              details you provided.
            </p>
          </Section>

          <Section title="Who handles your information">
            <p>
              <strong className="font-semibold text-primary">Formspree.</strong> Estimate requests
              are processed by Formspree, a third-party form-processing service. When you submit the
              form, your information is sent over an encrypted (HTTPS) connection to Formspree,
              which stores the submission and forwards it to us by email. Formspree handles that
              information under its own terms and privacy policy, available at{" "}
              <a href={FORMSPREE_PRIVACY_URL} className={link} rel="noopener noreferrer">
                formspree.io/legal/privacy-policy
              </a>
              .
            </p>
            <p>
              <strong className="font-semibold text-primary">Website hosting.</strong> This website
              is hosted by Vercel. As with most web hosting, the hosting provider receives technical
              information that your browser sends when you visit, such as your IP address and
              browser type, in order to deliver the pages. See{" "}
              <a href={VERCEL_PRIVACY_URL} className={link} rel="noopener noreferrer">
                Vercel's privacy notice
              </a>
              .
            </p>
          </Section>

          <Section title="Cookies, browser storage and analytics">
            <ul className="list-disc space-y-1.5 pl-6">
              <li>This website does not set cookies of its own.</li>
              <li>
                It does not use analytics, advertising or tracking pixels, and does not embed
                third-party content such as videos, maps or social-media widgets. Photos, videos and
                fonts are served from this website.
              </li>
              <li>
                If you arrive through a link with campaign (utm_) parameters, your browser's session
                storage keeps those values so they can be included if you submit the form later in
                the same visit. Session storage stays on your device and is cleared when you close
                the tab or browser window. If a link has no such parameters, nothing is stored.
              </li>
            </ul>
            <p>
              If we add analytics or similar tools in the future, we will update this policy first.
            </p>
          </Section>

          <Section title="Contact us about privacy">
            <p>
              For questions about this policy or about information you have submitted, contact{" "}
              {BUSINESS_LEGAL_NAME}:
            </p>
            <ul className="space-y-1.5">
              <li>
                Phone:{" "}
                <a href={BUSINESS_PHONE_TEL} className={link}>
                  {BUSINESS_PHONE}
                </a>
              </li>
              {BUSINESS_EMAIL && (
                <li>
                  Email:{" "}
                  <a href={`mailto:${BUSINESS_EMAIL}`} className={link}>
                    {BUSINESS_EMAIL}
                  </a>
                </li>
              )}
            </ul>
          </Section>

          <Section title="Changes to this policy">
            <p>
              We may update this policy when our website or practices change. The date at the top
              shows when it was last updated.
            </p>
          </Section>

          <div className="mt-12 flex flex-col items-center gap-3 border-t border-border pt-10 sm:flex-row sm:justify-center">
            <a href="/#estimate" className={ctaButton({ variant: "solid", size: "lg" })}>
              Request an Estimate
            </a>
            <a href={BUSINESS_PHONE_TEL} className={ctaButton({ variant: "outline", size: "lg" })}>
              <Phone className="size-4" />
              Call {BUSINESS_PHONE}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
