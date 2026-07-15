"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { TRUST_METRICS } from "@/lib/constants";
import { GrainLayer } from "@/components/atmosphere/grain-layer";

// ── Atmosphere: Threshold — minimal breathing moment ──────────
const SocialProofAtmosphere = () => (
  <>
    {/* Film grain — tactile surface */}
    <GrainLayer opacity={0.022} blendMode="soft-light" frequency={0.75} />
    {/* Centered warm beam — transitions warmth from hero */}
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(255, 122, 69, 0.025) 0%, transparent 70%)",
      }}
    />
    {/* Fine top/bottom architectural lines */}
    <div
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent 20%, rgba(255,255,255,0.05) 50%, transparent 80%)" }}
    />
    <div
      className="absolute inset-x-0 bottom-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent 20%, rgba(255,255,255,0.04) 50%, transparent 80%)" }}
    />
  </>
);

export function SocialProof() {
  return (
    <SectionWrapper
      id="trust"
      className="z-10 border-y border-white/[0.04] py-16 md:py-20 lg:py-24 !section-padding:none"
      style={{
        background: "linear-gradient(to bottom, transparent 0%, #080808 25%, #080808 75%, transparent 100%)",
      }}
      atmosphere={<SocialProofAtmosphere />}
    >
      <RevealOnScroll animation="fade-in">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-16">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="text-center">
              <div className="font-number text-4xl font-semibold tracking-[-0.02em] text-text-primary md:text-5xl lg:text-[3.5rem]">
                <AnimatedCounter
                  value={metric.value}
                  suffix={metric.suffix}
                />
              </div>
              <p className="mt-3 text-sm tracking-wide text-text-muted md:text-[15px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </SectionWrapper>
  );
}
