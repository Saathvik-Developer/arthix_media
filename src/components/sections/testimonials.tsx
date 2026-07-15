"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { GlassPanel } from "@/components/atmosphere/glass-panel";
import { TESTIMONIALS } from "@/lib/constants";
import { Quote } from "lucide-react";

// ── Atmosphere: Trust Environment ─────────────────────────────
const TestimonialsAtmosphere = () => (
  <>
    <GrainLayer opacity={0.032} blendMode="soft-light" frequency={0.76} />

    {/* Warm ambient from bottom-center — warmth = trust */}
    <AmbientLight color="orange" size={700} opacity={0.034} bottom="0%" left="50%" />

    {/* Ascending magenta ribbon — left side, human warmth */}
    <div
      className="atm-drift-a absolute"
      style={{
        top: "10%",
        left: "-8%",
        width: "clamp(160px, 18vw, 280px)",
        height: "clamp(320px, 50vh, 500px)",
        filter: "blur(80px)",
        opacity: 0.024,
      }}
    >
      <svg viewBox="0 0 300 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <path
          d="M60,450 C80,340 60,220 100,130 C140,40 220,-10 280,20 C320,40 320,120 300,200 C280,280 220,320 200,400 C180,480 120,520 80,500 Z"
          fill="rgba(220, 80, 160, 1)"
        />
      </svg>
    </div>

    {/* Glass fragment — upper right, logo lobe-right shape */}
    <GlassPanel
      shape="lobe-right"
      tint="warm"
      opacity={0.008}
      blur={70}
      animate="b"
      className="absolute"
      style={{
        top: "5%",
        right: "-5%",
        width: "clamp(200px, 22vw, 340px)",
        height: "clamp(220px, 30vh, 380px)",
      }}
    />
  </>
);

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials" atmosphere={<TestimonialsAtmosphere />}>
      <RevealOnScroll>
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Don't just take our word for it — hear from businesses we've helped grow."
        />
      </RevealOnScroll>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((testimonial, index) => (
          <RevealOnScroll
            key={testimonial.name}
            animation="fade-up"
            delay={index * 0.1}
          >
            <div className="relative flex h-full flex-col rounded-2xl border border-white/[0.06] bg-bg-secondary p-7 md:p-8">
              <Quote className="mb-5 size-7 text-white/[0.08]" aria-hidden="true" />
              <p className="flex-1 text-base leading-[1.7] text-text-secondary">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/[0.04] pt-6">
                <div className="flex size-10 items-center justify-center rounded-full bg-bg-surface">
                  <span className="text-sm font-medium text-text-muted">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
              {testimonial.isPlaceholder && (
                <div className="absolute top-4 right-4">
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-medium text-text-muted">
                    Sample
                  </span>
                </div>
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
