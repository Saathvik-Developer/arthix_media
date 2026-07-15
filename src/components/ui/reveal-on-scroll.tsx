"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  type TargetAndTransition,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type AnimationType = "fade-up" | "fade-in" | "fade-left" | "fade-right" | "scale" | "blur";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  /** Viewport threshold 0-1 */
  threshold?: number;
  once?: boolean;
}

const hiddenVariants: Record<AnimationType, TargetAndTransition> = {
  "fade-up": { opacity: 0, y: 30 },
  "fade-in": { opacity: 0 },
  "fade-left": { opacity: 0, x: -30 },
  "fade-right": { opacity: 0, x: 30 },
  scale: { opacity: 0, scale: 0.95 },
  blur: { opacity: 0, filter: "blur(8px)" },
};

const visibleVariants: Record<AnimationType, TargetAndTransition> = {
  "fade-up": { opacity: 1, y: 0 },
  "fade-in": { opacity: 1 },
  "fade-left": { opacity: 1, x: 0 },
  "fade-right": { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1 },
  blur: { opacity: 1, filter: "blur(0px)" },
};

export function RevealOnScroll({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 0.6,
  threshold = 0.15,
  once = true,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: threshold, once });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={hiddenVariants[animation]}
      animate={isInView ? visibleVariants[animation] : hiddenVariants[animation]}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1] as const,
      }}
    >
      {children}
    </motion.div>
  );
}
