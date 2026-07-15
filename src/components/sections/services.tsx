"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowCard } from "@/components/ui/glow-card";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

// ── Atmosphere: Industrial Workshop ───────────────────────────
const ServicesAtmosphere = () => (
  <>
    {/* Matte industrial grain — slightly coarser */}
    <GrainLayer opacity={0.042} blendMode="soft-light" frequency={0.72} octaves={3} />

    {/* Orange edge lighting — right side */}
    <AmbientLight color="orange" size={580} opacity={0.035} top="40%" right="-5%" />

    {/* Faint violet — left background */}
    <AmbientLight color="violet" size={500} opacity={0.018} top="30%" left="0%" />

    {/* Horizontal glass strip — depth plane behind cards */}
    <div
      className="absolute"
      style={{
        top: "45%",
        left: "5%",
        right: "5%",
        height: "clamp(60px, 10vh, 120px)",
        background: "rgba(255, 255, 255, 1)",
        filter: "blur(50px)",
        opacity: 0.007,
        borderRadius: "4px",
        transform: "translateY(-50%)",
      }}
    />

    {/* Thin architectural dividers — top and bottom */}
    <div
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent 5%, rgba(255,130,60,0.06) 30%, rgba(255,255,255,0.03) 50%, rgba(255,130,60,0.06) 70%, transparent 95%)" }}
    />
    <div
      className="absolute inset-x-0 bottom-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent 10%, rgba(255,255,255,0.035) 50%, transparent 90%)" }}
    />
  </>
);

export function Services() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <SectionWrapper id="services" atmosphere={<ServicesAtmosphere />}>
      <RevealOnScroll>
        <SectionHeading
          title="What We Do"
          subtitle="Comprehensive digital marketing solutions tailored to your business goals. Every service is designed to drive measurable growth."
        />
      </RevealOnScroll>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => (
          <RevealOnScroll
            key={service.id}
            animation="fade-up"
            delay={index * 0.08}
          >
            <GlowCard className="flex h-full flex-col">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-white/[0.04]">
                <service.icon className="size-5 text-text-muted" />
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-text-primary">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-text-muted">
                {service.description}
              </p>

              <button
                onClick={() => toggleExpand(service.id)}
                className={cn(
                  "mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors",
                  "hover:text-accent-orange",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-orange"
                )}
                aria-expanded={expandedId === service.id}
                aria-controls={`features-${service.id}`}
              >
                {expandedId === service.id ? "Show less" : "What's included"}
                <motion.span
                  animate={{ rotate: expandedId === service.id ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="size-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {expandedId === service.id && (
                  <motion.div
                    id={`features-${service.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-4 space-y-2.5 border-t border-white/[0.04] pt-4">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-text-muted"
                        >
                          <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-accent-orange/60" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlowCard>
          </RevealOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}
