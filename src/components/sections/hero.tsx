"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { HeroBackground } from "@/components/ui/hero-background";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Cinematic Atmospheric Background */}
      <HeroBackground />

      {/* Content — z-20 to sit above all background layers */}
      <motion.div
        className="container-padding max-content relative z-20 py-32 text-center md:py-40"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        <motion.div variants={itemVariants} className="mb-8 md:mb-10">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-[0.15em] text-text-muted">
            Social Media Marketing & Branding
          </span>
        </motion.div>

        {/* Heading — Massive, editorial typography */}
        <motion.h1
          variants={itemVariants}
          className="mx-auto max-w-5xl text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-text-primary"
        >
          We Build Brands That Get
          <br className="hidden sm:block" />
          {" "}Seen, Trusted & Remembered.
        </motion.h1>

        {/* Subheading — Restrained, clear */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-[640px] text-base leading-[1.7] text-text-muted md:mt-8 md:text-[17px]"
        >
          Strategic content, personal branding, performance marketing, and
          digital storytelling. We don&apos;t just manage social media — we build
          brands that drive growth.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row md:mt-12"
        >
          <MagneticButton href="#contact" variant="primary" size="lg">
            Book a Free Strategy Call
            <ArrowRight className="size-4" />
          </MagneticButton>
          <MagneticButton href="#work" variant="secondary" size="lg">
            View Our Work
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator — Minimal */}
      <motion.div
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="size-5 text-text-disabled" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade for seamless section transition */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
