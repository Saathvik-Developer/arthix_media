"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { FEATURED_PROJECTS } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeaturedWork() {
  return (
    <SectionWrapper id="work" noise>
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
              {/* Placeholder Image Area */}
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
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-text-muted backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-text-primary">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-text-muted">
                  {project.description}
                </p>
              </div>

              {/* Placeholder indicator */}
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
