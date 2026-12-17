import { createFileRoute, notFound } from "@tanstack/react-router";

import { AreaPage } from "@/components/painting/area-page";
import { SiteLayout } from "@/components/painting/site-layout";
import { areaPageBySlug } from "@/lib/service-areas";
import { areaServiceJsonLd, breadcrumbJsonLd, pageHead } from "@/lib/seo";

// `service-areas_` (trailing underscore) keeps this route un-nested from the
// /service-areas overview page. Unknown slugs return a real 404.
export const Route = createFileRoute("/service-areas_/$area")({
  beforeLoad: ({ params }) => {
    if (!areaPageBySlug(params.area)) throw notFound();
  },
  head: ({ params }) => {
    const area = areaPageBySlug(params.area);
    if (!area) return {};
    return pageHead({
      title: area.title,
      description: area.metaDescription,
      path: area.path,
      jsonLd: [
        areaServiceJsonLd(area),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/service-areas" },
          { name: area.label, path: area.path },
        ]),
      ],
    });
  },
  component: AreaRoute,
});

function AreaRoute() {
  const { area: slug } = Route.useParams();
  const area = areaPageBySlug(slug);
  if (!area) return null;
  return (
    <SiteLayout>
      <AreaPage area={area} />
    </SiteLayout>
  );
}
