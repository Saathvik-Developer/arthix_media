"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { INDUSTRIES } from "@/lib/constants";

// ── Atmosphere: Open Space ─────────────────────────────────────
const IndustriesAtmosphere = () => (
  <>
    {/* Very fine grain — breathable */}
    <GrainLayer opacity={0.02} blendMode="soft-light" frequency={0.88} />

    {/* Single centered warm glow behind the pill cloud */}
    <AmbientLight color="orange" size={650} opacity={0.026} top="50%" left="50%" />
  </>
);

export function Industries() {
  return (
    <SectionWrapper id="industries" atmosphere={<IndustriesAtmosphere />}>
      <RevealOnScroll>
        <SectionHeading
          title="Industries We Serve"
          subtitle="We've helped businesses across diverse industries build powerful digital presences. Our strategic approach adapts to your market."
        />
      </RevealOnScroll>

      <RevealOnScroll animation="fade-up" delay={0.15}>
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3">
          {INDUSTRIES.map((industry) => (
            <span
              key={industry}
              className="inline-flex items-center rounded-full border border-white/[0.06] bg-bg-secondary px-5 py-2.5 text-sm font-medium text-text-muted transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.03] hover:text-text-primary"
            >
              {industry}
            </span>
          ))}
        </div>
      </RevealOnScroll>
    </SectionWrapper>
  );
}
