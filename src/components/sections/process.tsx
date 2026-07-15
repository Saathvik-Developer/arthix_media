"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { PROCESS_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <SectionWrapper id="process" noise>
      <RevealOnScroll>
        <SectionHeading
          title="How We Work"
          subtitle="A proven five-step process that transforms your brand from invisible to unmissable."
        />
      </RevealOnScroll>

      <div ref={ref}>
        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-12 right-0 left-0 h-px bg-white/[0.06]">
              <motion.div
                className="h-full bg-white/[0.15]"
                initial={{ width: "0%" }}
                animate={isInView ? { width: "100%" } : {}}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 }}
              />
            </div>

            <div className="grid grid-cols-5 gap-4">
              {PROCESS_STEPS.map((step, index) => (
                <motion.div
                  key={step.title}
                  className="relative flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + index * 0.15,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                >
                  {/* Step Circle */}
                  <div
                    className={cn(
                      "relative z-10 flex size-24 flex-col items-center justify-center rounded-full",
                      "border border-white/[0.06] bg-bg-secondary",
                      "transition-all duration-300",
                      "hover:border-white/[0.15]"
                    )}
                  >
                    <step.icon className="size-5 text-text-muted" />
                    <span className="mt-1.5 font-number text-xs font-medium text-accent-orange">
                      0{step.step}
                    </span>
                  </div>

                  {/* Step Content */}
                  <h3 className="mt-6 text-base font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[200px] text-sm leading-[1.6] text-text-muted">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Vertical Timeline */}
        <div className="lg:hidden">
          <div className="relative ml-4 space-y-6 border-l border-white/[0.06] pl-8">
            {PROCESS_STEPS.map((step, index) => (
              <RevealOnScroll
                key={step.title}
                animation="fade-in"
                delay={index * 0.08}
              >
                <div className="relative">
                  {/* Step Dot */}
                  <div className="absolute -left-[41px] flex size-6 items-center justify-center rounded-full border border-white/[0.1] bg-bg-primary">
                    <div className="size-1.5 rounded-full bg-accent-orange" />
                  </div>

                  {/* Content */}
                  <div className="rounded-2xl border border-white/[0.04] bg-bg-secondary p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-white/[0.04]">
                        <step.icon className="size-5 text-text-muted" />
                      </div>
                      <div>
                        <span className="font-number text-xs font-medium text-accent-orange">
                          Step 0{step.step}
                        </span>
                        <h3 className="font-semibold text-text-primary">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-[1.7] text-text-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
