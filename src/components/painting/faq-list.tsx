import * as AccordionPrimitive from "@radix-ui/react-accordion";

import { Accordion, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

// The site's FAQ accordion (homepage, service pages, service-area pages).
//
// Look and keyboard behavior are the existing Radix accordion (single, collapsible,
// arrow keys between questions). The one difference is how closed answers are
// handled: they stay mounted (`forceMount`) and are collapsed with CSS instead of
// being removed from the page, so every answer is in the server-rendered HTML for
// crawlers and screen-reader users even before JavaScript runs. Collapsed answers
// are `visibility: hidden`, so they are not focusable or announced until opened.
export function FaqList({ faqs }: { faqs: readonly { readonly q: string; readonly a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="mt-12 space-y-4">
      {faqs.map((faq, i) => (
        <AccordionItem
          key={faq.q}
          value={`item-${i}`}
          className="rounded-xl border border-border bg-card px-6 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
        >
          <AccordionTrigger className="py-5 text-left font-display text-base font-semibold tracking-tight text-primary hover:no-underline">
            {faq.q}
          </AccordionTrigger>
          <AccordionPrimitive.Content
            forceMount
            className="grid transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none data-[state=closed]:invisible data-[state=closed]:grid-rows-[0fr] data-[state=open]:grid-rows-[1fr]"
          >
            <div className="min-h-0 overflow-hidden">
              <p className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">{faq.a}</p>
            </div>
          </AccordionPrimitive.Content>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
