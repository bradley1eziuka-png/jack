import { Handshake, Hammer, Home, MessagesSquare } from "lucide-react";

import { SectionHeading } from "./section-heading";

const REASONS = [
  {
    icon: Hammer,
    title: "Quality Craftsmanship",
    description:
      "Hands-on work and pride in a job well done, from the first measurement to the last finishing detail.",
  },
  {
    icon: Handshake,
    title: "Honest and Dependable",
    description:
      "Straight answers, reliable follow-through, and a commitment to doing the work the right way.",
  },
  {
    icon: MessagesSquare,
    title: "Clear Communication",
    description:
      "The process should be easy. You'll know what to expect as your project moves from idea to finished space.",
  },
  {
    icon: Home,
    title: "Respect for Your Home",
    description: "Every home is treated with the same care and attention Jack would give his own.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Care You Can See in the Details"
          description="Whether it's a small repair or a larger renovation, the goal is to make the process easy and the results something you're proud of."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm transition-colors group-hover:bg-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
