"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  return (
    <SectionWrapper id="faq">
      <RevealOnScroll>
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before getting started. Still have questions? Reach out — we're happy to help."
        />
      </RevealOnScroll>

      <RevealOnScroll animation="fade-up" delay={0.1}>
        <div className="mx-auto max-w-3xl">
          <Accordion className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="rounded-2xl border border-white/[0.06] bg-bg-secondary px-6 data-[state=open]:border-white/[0.12] data-[state=open]:bg-bg-secondary"
              >
                <AccordionTrigger className="py-5 text-left text-base font-medium text-text-primary hover:no-underline [&[data-state=open]>svg]:rotate-180">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-[1.7] text-text-muted">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </RevealOnScroll>
    </SectionWrapper>
  );
}
