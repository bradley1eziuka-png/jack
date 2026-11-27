import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { ServicePage } from "@/components/painting/service-page";
import { isServiceEnabled, SERVICES } from "@/lib/services-data";
import { breadcrumbJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";

const service = SERVICES.basement;

export const Route = createFileRoute("/services/basement-renovations")({
  // Services removed from site.config.json → services.enabled return a 404.
  beforeLoad: () => {
    if (!isServiceEnabled("basement")) throw notFound();
  },
  head: () =>
    pageHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
      image: service.heroImage.src,
      preload: service.heroImage,
      jsonLd: [
        serviceJsonLd(service),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: service.title, path: service.path },
        ]),
      ],
    }),
  component: BasementRenovationsPage,
});

function BasementRenovationsPage() {
  return (
    <SiteLayout>
      <ServicePage service={service} />
    </SiteLayout>
  );
}
