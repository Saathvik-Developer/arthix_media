"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { GridOverlay } from "@/components/atmosphere/grid-overlay";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { Heart, Target, Eye } from "lucide-react";

const VALUES = [
  {
    icon: Eye,
    title: "Vision-Driven",
    description:
      "We see your brand through the lens of your audience. Every strategy starts with understanding who you're speaking to and why it matters.",
  },
  {
    icon: Target,
    title: "Results-Obsessed",
    description:
      "Beautiful content that doesn't convert is just decoration. We combine creative excellence with data-driven performance to deliver measurable growth.",
  },
  {
    icon: Heart,
    title: "Partnership Mindset",
    description:
      "We don't work for you — we work with you. Your growth is our growth. Every brand we build is a reflection of our commitment to excellence.",
  },
];

// ── Atmosphere: Editorial Paper Studio ────────────────────────
const AboutAtmosphere = () => (
  <>
    {/* Editorial paper grain — coarser, organic */}
    <GrainLayer opacity={0.038} blendMode="soft-light" frequency={0.65} octaves={3} />

    {/* Dot grid — editorial studio feeling */}
    <GridOverlay dots opacity={0.022} cellSize={56} />

    {/* Warm orange — bottom left, large diffused */}
    <AmbientLight color="orange" size={700} opacity={0.038} top="60%" left="15%" />

    {/* Soft violet — top right */}
    <AmbientLight color="violet" size={580} opacity={0.022} top="10%" right="8%" />

    {/* Flowing ribbon — right side, ascending */}
    <div
      className="atm-drift-b absolute"
      style={{
        top: "5%",
        right: "-12%",
        width: "clamp(280px, 30vw, 480px)",
        height: "clamp(400px, 60vh, 680px)",
        filter: "blur(85px)",
        opacity: 0.032,
      }}
    >
      <svg viewBox="0 0 500 700" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <path
          d="M100,600 C160,460 200,320 180,200 C160,80 100,20 160,-20 C220,-60 320,0 380,100 C440,200 440,360 400,480 C360,600 280,680 200,680 Z"
          fill="rgba(150, 90, 255, 1)"
        />
      </svg>
    </div>

    {/* Subtle top architectural line */}
    <div
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent 15%, rgba(255,255,255,0.04) 50%, transparent 85%)" }}
    />
  </>
);

export function About() {
  return (
    <SectionWrapper id="about" atmosphere={<AboutAtmosphere />}>
      <RevealOnScroll>
        <SectionHeading
          title="More Than an Agency"
          subtitle="We're your strategic partner in building a digital presence that actually drives business growth."
        />
      </RevealOnScroll>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left — Story */}
        <RevealOnScroll animation="fade-in" delay={0.1}>
          <div className="space-y-6">
            <p className="text-lg leading-[1.7] text-text-secondary">
              At Arthix Media Works, we believe social media is more than just
              posting content — it&apos;s about building{" "}
              <span className="text-text-primary font-medium">trust</span>, creating{" "}
              <span className="text-text-primary font-medium">influence</span>, and driving{" "}
              <span className="text-text-primary font-medium">measurable business results</span>.
            </p>
            <p className="text-base leading-[1.7] text-text-muted">
              We partner with businesses, founders, and brands to develop
              strategic digital identities through content, branding, and
              performance marketing. Every strategy is tailored to your
              business goals, ensuring your online presence becomes a valuable
              business asset.
            </p>
            <div className="rounded-2xl border border-white/[0.06] bg-bg-surface p-7">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-text-muted">
                Our Mission
              </p>
              <p className="mt-3 text-lg font-medium leading-[1.5] text-text-primary">
                Turn your vision into visibility through meaningful content,
                strong branding, and data-driven marketing.
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Right — Values */}
        <div className="space-y-5">
          {VALUES.map((value, index) => (
            <RevealOnScroll
              key={value.title}
              animation="fade-in"
              delay={0.15 + index * 0.1}
            >
              <div className="group flex gap-5 rounded-2xl border border-white/[0.04] bg-bg-secondary p-6 transition-all duration-300 hover:border-white/[0.1]">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.04]">
                  <value.icon className="size-5 text-text-muted transition-colors duration-300 group-hover:text-accent-orange" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{value.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.7] text-text-muted">
                    {value.description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
