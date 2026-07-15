"use client";

import { useEffect, useRef, useCallback } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const updatePosition = useCallback(() => {
    if (spotlightRef.current) {
      spotlightRef.current.style.transform = `translate(${positionRef.current.x}px, ${positionRef.current.y}px)`;
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Only show on devices with fine pointer (desktop)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      positionRef.current = {
        x: e.clientX - 300,
        y: e.clientY + window.scrollY - 300,
      };
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updatePosition);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReducedMotion, updatePosition]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={spotlightRef}
      className="pointer-events-none fixed top-0 left-0 z-[1] hidden h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(255, 122, 69, 0.03) 0%, transparent 60%)",
        filter: "blur(40px)",
        opacity: 0.5,
      }}
      aria-hidden="true"
    />
  );
}
