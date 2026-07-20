"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  /** Visual variant */
  variant?: "primary" | "secondary";
  size?: "default" | "lg";
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  variant = "primary",
  size = "default",
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.12, y: y * 0.12 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] transition-all duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-orange",
    size === "default" && "rounded-xl px-6 py-3 text-[15px]",
    size === "lg" && "rounded-xl px-8 py-4 text-base",
    variant === "primary" && [
      "bg-bg-surface text-text-primary border border-white/[0.08]",
      "hover:border-accent-orange/40",
      "hover:shadow-[0_0_20px_rgba(255,122,69,0.15)]",
      "hover:scale-[1.02]",
      "active:scale-[0.98]",
    ],
    variant === "secondary" && [
      "bg-transparent text-text-secondary border border-white/[0.08]",
      "hover:border-white/[0.15]",
      "hover:text-text-primary",
      "hover:bg-white/[0.02]",
    ],
    className
  );

  const Component = href ? "a" : "button";
  const linkProps = href
    ? { href, onClick, ...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : { type: "button" as const, onClick };

  return (
    <motion.span
      className="inline-block"
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15, mass: 0.5 }}
    >
      <Component
        ref={ref as React.RefObject<HTMLButtonElement & HTMLAnchorElement>}
        className={baseClasses}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...linkProps}
      >
        {children}
      </Component>
    </motion.span>
  );
}
