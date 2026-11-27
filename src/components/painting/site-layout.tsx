import { Header } from "./header";
import { Footer } from "./footer";
import type { ReactNode } from "react";

// Shared chrome (sticky header + footer) used by the homepage and every
// service page so the whole site feels like one cohesive template.
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
