"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { FEATURED_PROJECTS } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Atmosphere: Gallery Space ──────────────────────────────────
const FeaturedWorkAtmosphere = () => (
  <>
    {/* Fine gallery grain */}
    <GrainLayer opacity={0.026} blendMode="soft-light" frequency={0.82} />

    {/* Centered violet ambient — gallery focus lighting */}
    <AmbientLight color="violet" size={750} opacity={0.026} top="55%" left="50%" />

    {/* Warm highlight — upper left edge */}
    <AmbientLight color="orange" size={400} opacity={0.022} top="15%" left="10%" />

    {/* Flowing ribbon — behind bottom row */}
    <div
      className="atm-drift-a absolute"
      style={{
        bottom: "-8%",
        left: "20%",
        width: "clamp(300px, 50vw, 700px)",
        height: "clamp(160px, 22vh, 300px)",
        filter: "blur(90px)",
        opacity: 0.028,
      }}
    >
      <svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <path
          d="M-100,200 C0,120 120,80 280,100 C440,120 560,180 680,160 C800,140 900,80 960,100 L960,300 L-100,300 Z"
          fill="rgba(255, 122, 69, 1)"
        />
      </svg>
    </div>

    {/* Soft framing vignette */}
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.25) 100%)",
      }}
    />
  </>
);

export function FeaturedWork() {
  return (
    <SectionWrapper id="work" atmosphere={<FeaturedWorkAtmosphere />}>
      <RevealOnScroll>
        <SectionHeading
          title="Featured Work"
          subtitle="Selected projects that showcase our approach to brand building and performance marketing."
        />
      </RevealOnScroll>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((project, index) => (
          <RevealOnScroll
            key={project.id}
            animation="fade-up"
            delay={index * 0.1}
          >
            <div
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-white/[0.06]",
                "bg-bg-secondary transition-all duration-300",
                "hover:border-white/[0.12]"
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-bg-surface">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02]">
                      <ArrowUpRight className="size-5 text-text-disabled transition-all duration-300 group-hover:rotate-45 group-hover:text-accent-orange" />
                    </div>
                    <span className="text-xs font-medium tracking-wide text-text-disabled">
                      Coming Soon
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-text-muted backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-text-primary">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-text-muted">
                  {project.description}
                </p>
              </div>

              {project.isPlaceholder && (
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
