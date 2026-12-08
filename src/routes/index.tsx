import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { Hero } from "@/components/painting/hero";
import { Services } from "@/components/painting/services";
import { WhyChooseUs } from "@/components/painting/why-choose-us";
import { ProjectsShowcase } from "@/components/painting/projects-showcase";
import { Process } from "@/components/painting/process";
import { Trust } from "@/components/painting/trust";
import { Faq } from "@/components/painting/faq";
import { FinalCta } from "@/components/painting/final-cta";
import { ContactSection } from "@/components/painting/contact-section";
import { Testimonials } from "@/components/painting/testimonials";
import { HERO_IMAGE } from "@/lib/photos";
import { HOME_DESCRIPTION, HOME_TITLE, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const head = pageHead({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" });
    return {
      ...head,
      // Preload the hero image that matches the viewport (LCP element).
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          href: HERO_IMAGE.wide.src,
          media: "(min-width: 1024px)",
          fetchPriority: "high" as const,
        },
        {
          rel: "preload",
          as: "image",
          href: HERO_IMAGE.portrait.src,
          media: "(max-width: 1023px)",
          fetchPriority: "high" as const,
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <Services />
      <WhyChooseUs />
      <ProjectsShowcase />
      <Process />
      <Trust />
      <Testimonials />
      <Faq />
      <FinalCta />
      <ContactSection />
    </SiteLayout>
  );
}
