import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { ServiceAreasPage } from "@/components/painting/service-areas-page";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/service-areas")({
  head: () =>
    pageHead({
      title: "Areas We Serve | Corridor Customs Remodeling",
      description:
        "Corridor Customs is based in Howell, MI, and serves Brighton, South Lyon, Fenton, Holly, Ann Arbor, Plymouth, and Dexter. See our remodeling and handyman services.",
      path: "/service-areas",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/service-areas" },
        ]),
      ],
    }),
  component: ServiceAreasRoute,
});

function ServiceAreasRoute() {
  return (
    <SiteLayout>
      <ServiceAreasPage />
    </SiteLayout>
  );
}
