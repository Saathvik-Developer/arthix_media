"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowCard } from "@/components/ui/glow-card";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { DIFFERENTIATORS } from "@/lib/constants";

export function WhyChoose() {
  return (
    <SectionWrapper id="why-arthix">
      <RevealOnScroll>
        <SectionHeading
          title="Why Choose Arthix"
          subtitle="In a market full of agencies, here's what makes working with us different."
        />
      </RevealOnScroll>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {DIFFERENTIATORS.map((item, index) => (
          <RevealOnScroll
            key={item.title}
            animation="fade-up"
            delay={index * 0.06}
          >
            <GlowCard className="group h-full">
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-white/[0.04]">
                <item.icon className="size-5 text-text-muted transition-colors duration-300 group-hover:text-accent-orange" />
              </div>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-text-muted">
                {item.description}
              </p>
            </GlowCard>
          </RevealOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
