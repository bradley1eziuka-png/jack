import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { PrivacyPage } from "@/components/painting/privacy-page";
import { BUSINESS_LEGAL_NAME } from "@/lib/site-config";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead({
      title: "Privacy Policy | Corridor Customs",
      description: `How ${BUSINESS_LEGAL_NAME} handles the information you submit through the estimate request form, including Formspree processing and browser storage.`,
      path: "/privacy-policy",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]),
      ],
    }),
  component: PrivacyRoute,
});

function PrivacyRoute() {
  return (
    <SiteLayout>
      <PrivacyPage />
    </SiteLayout>
  );
}
