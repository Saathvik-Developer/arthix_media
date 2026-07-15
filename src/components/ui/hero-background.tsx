"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function HeroBackground() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setIsDesktop(mq.matches);
  }, []);

  // Cursor-responsive ambient glow
  useEffect(() => {
    if (prefersReducedMotion || !isDesktop) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
        cursorRef.current.style.opacity = "1";
      }
    };
    const handleMouseLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, isDesktop]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* ── Layer 3: Ambient lighting — Warm orange & Violet ──── */}
      {/* Warm orange breathing glow (right-centered) */}
      <div
        className={`absolute z-[2] ${prefersReducedMotion ? "" : "atm-breathe"}`}
        style={{
          top: "40%",
          right: "10%",
          width: "clamp(400px, 45vw, 700px)",
          height: "clamp(300px, 35vh, 550px)",
          background: "radial-gradient(circle, rgba(255, 122, 69, 0.035) 0%, rgba(255, 122, 69, 0.01) 50%, transparent 80%)",
          filter: "blur(50px)",
          transformOrigin: "center right"
        }}
      />
      {/* Soft violet breathing glow (left-centered) */}
      <div
        className={`absolute z-[2] ${prefersReducedMotion ? "" : "atm-breathe"}`}
        style={{
          top: "35%",
          left: "5%",
          width: "clamp(420px, 48vw, 750px)",
          height: "clamp(320px, 38vh, 600px)",
          background: "radial-gradient(circle, rgba(150, 90, 255, 0.025) 0%, rgba(150, 90, 255, 0.007) 50%, transparent 80%)",
          filter: "blur(60px)",
          transformOrigin: "center left",
          animationDelay: "-8s"
        }}
      />

      {/* ── Layer 4: Frosted glass environmental layers ───────── */}
      {/* Upper-left translucent panel */}
      <div
        className="absolute z-[3] rounded-[40%_60%_50%_50%_/_50%_40%_60%_50%] bg-white/[0.005]"
        style={{
          top: "20%",
          left: "8%",
          width: "clamp(220px, 24vw, 360px)",
          height: "clamp(180px, 20vw, 300px)",
          backdropFilter: "blur(40px) saturate(110%)",
          WebkitBackdropFilter: "blur(40px) saturate(110%)",
          maskImage: "radial-gradient(circle at center, black 40%, transparent 95%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 95%)"
        }}
      />
      {/* Lower-right translucent panel */}
      <div
        className="absolute z-[3] rounded-[55%_45%_55%_45%_/_45%_55%_45%_55%] bg-white/[0.004]"
        style={{
          bottom: "22%",
          right: "6%",
          width: "clamp(180px, 20vw, 300px)",
          height: "clamp(150px, 16vw, 250px)",
          backdropFilter: "blur(35px) saturate(110%)",
          WebkitBackdropFilter: "blur(35px) saturate(110%)",
          maskImage: "radial-gradient(circle at center, black 40%, transparent 95%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 95%)"
        }}
      />

      {/* ── Layer 8: Cursor-responsive ambient glow ──────────────────────── */}
      {isDesktop && !prefersReducedMotion && (
        <div
          ref={cursorRef}
          className="absolute top-0 left-0 z-[7] h-[500px] w-[500px] rounded-full opacity-0 transition-opacity duration-700 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 122, 69, 0.024) 0%, rgba(255, 122, 69, 0.006) 45%, transparent 65%)",
            filter: "blur(35px)",
          }}
        />
      )}

      {/* Shaped Vignette — frames the central artwork content */}
      <div
        className="absolute inset-0 z-[8]"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 40%, rgba(8, 8, 8, 0.15) 72%, rgba(8, 8, 8, 0.8) 100%)",
        }}
      />

      {/* Bottom transition blend */}
      <div
        className="absolute inset-x-0 bottom-0 z-[9] h-48 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #080808 0%, rgba(8,8,8,0.5) 45%, transparent 100%)",
        }}
      />
    </div>
  );
}
