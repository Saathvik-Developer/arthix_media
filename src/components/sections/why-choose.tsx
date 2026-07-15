"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowCard } from "@/components/ui/glow-card";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { GlassPanel } from "@/components/atmosphere/glass-panel";
import { DIFFERENTIATORS } from "@/lib/constants";

// ── Atmosphere: Confidence ─────────────────────────────────────
const WhyChooseAtmosphere = () => (
  <>
    <GrainLayer opacity={0.028} blendMode="soft-light" />

    {/* Balanced dual lighting — orange lower-left, violet upper-right */}
    <AmbientLight color="orange" size={600} opacity={0.032} top="75%" left="12%" />
    <AmbientLight color="violet" size={550} opacity={0.024} top="10%" right="10%" />

    {/* Single large glass panel — behind the grid, logo lobe-left shape */}
    <GlassPanel
      shape="lobe-left"
      tint="neutral"
      opacity={0.009}
      blur={80}
      animate="b"
      className="absolute"
      style={{
        top: "15%",
        left: "-8%",
        width: "clamp(300px, 36vw, 560px)",
        height: "clamp(280px, 42vh, 540px)",
      }}
    />

    {/* Thin architectural top divider */}
    <div
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent 10%, rgba(255,255,255,0.04) 50%, transparent 90%)" }}
    />
  </>
);

export function WhyChoose() {
  return (
    <SectionWrapper id="why-arthix" atmosphere={<WhyChooseAtmosphere />}>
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
