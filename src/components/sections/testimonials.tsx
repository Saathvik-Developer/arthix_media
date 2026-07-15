"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { TESTIMONIALS } from "@/lib/constants";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials" noise>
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
              {/* Quote Icon */}
              <Quote className="mb-5 size-7 text-white/[0.08]" aria-hidden="true" />

              {/* Content */}
              <p className="flex-1 text-base leading-[1.7] text-text-secondary">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 border-t border-white/[0.04] pt-6">
                {/* Avatar Placeholder */}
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

              {/* Placeholder indicator */}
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
