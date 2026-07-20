"use client";

import { useEffect, useState } from "react";

interface OrganicRibbonProps {
  /** Preset shape variant — each abstracts a different logo motif */
  variant?: "ascending" | "flowing" | "spreading" | "curling" | "wave";
  /** CSS color value — should be brand accent at very low opacity */
  color?: string;
  /** Overall opacity of the element */
  opacity?: number;
  /** Blur amount in px — 40–100 recommended */
  blur?: number;
  /** Animation class — "atm-drift-a" | "atm-drift-b" | none */
  animate?: "a" | "b" | "none";
  className?: string;
  style?: React.CSSProperties;
}

const PATHS: Record<NonNullable<OrganicRibbonProps["variant"]>, string> = {
  // Large ascending ribbon — rises from lower left, curves right. Logo's upward energy.
  ascending:
    "M-80,400 C-20,280 60,240 120,160 C180,80 200,20 300,-40 C380,-90 440,-60 520,-20 C600,20 660,80 700,160 C740,240 720,320 680,380 C640,440 580,460 500,440 C420,420 360,360 280,340 C200,320 120,360 60,400 Z",

  // Flowing horizontal ribbon — echoes the logo's horizontal tri-lobe spread
  flowing:
    "M-100,120 C0,60 100,20 220,40 C340,60 420,120 540,100 C660,80 740,20 840,60 C940,100 980,180 960,260 C940,340 880,380 780,360 C680,340 620,260 500,240 C380,220 280,280 160,300 C40,320 -60,280 -100,200 Z",

  // Spreading form — logo's outward-radiating tendrils
  spreading:
    "M200,-60 C280,-20 340,60 360,160 C380,260 340,360 280,420 C220,480 140,500 60,480 C-20,460 -80,400 -100,320 C-120,240 -80,140 -20,80 C40,20 120,-100 200,-60 Z",

  // Curling form — the tight upper curl of the logo's apex
  curling:
    "M100,200 C140,120 200,60 280,40 C360,20 440,60 480,140 C520,220 500,320 440,380 C380,440 300,460 220,440 C140,420 80,360 60,280 C40,200 60,280 100,200 Z",

  // Wave form — horizontal undulation, editorial rhythm
  wave:
    "M-200,100 C-100,60 0,20 100,60 C200,100 300,160 400,140 C500,120 600,60 700,80 C800,100 900,160 1000,140 C1100,120 1200,80 1300,100 L1300,200 C1200,220 1100,200 1000,180 C900,160 800,140 700,160 C600,180 500,220 400,200 C300,180 200,140 100,160 C0,180 -100,200 -200,180 Z",
};

export function OrganicRibbon({
  variant = "flowing",
  color = "rgba(255, 122, 69, 1)",
  opacity = 0.03,
  blur = 60,
  animate = "a",
  className,
  style,
}: OrganicRibbonProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const animClass =
    isMobile
      ? undefined // Disable animation on mobile
      : animate === "a"
      ? "atm-drift-a"
      : animate === "b"
        ? "atm-drift-b"
        : undefined;

  const adjustedBlur = isMobile ? Math.min(blur / 3, 25) : blur;
  const adjustedOpacity = isMobile ? opacity * 0.5 : opacity;

  return (
    <div
      className={[animClass, className].filter(Boolean).join(" ")}
      style={{
        filter: adjustedBlur > 0 ? `blur(${adjustedBlur}px)` : undefined,
        opacity: adjustedOpacity,
        ...style,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 500"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <path d={PATHS[variant]} fill={color} />
      </svg>
    </div>
  );
}
