import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { OurWorkPage } from "@/components/painting/our-work-page";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/our-work")({
  head: () =>
    pageHead({
      title: "Remodeling Project Gallery | Corridor Customs",
      description:
        "Explore authentic kitchen, bathroom, basement, and home improvement projects by Corridor Customs, a Howell, Michigan remodeling company.",
      path: "/our-work",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work" },
        ]),
      ],
    }),
  component: OurWorkRoute,
});

function OurWorkRoute() {
  return (
    <SiteLayout>
      <OurWorkPage />
    </SiteLayout>
  );
}
