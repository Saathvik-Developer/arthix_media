"use client";

import { cn } from "@/lib/utils";

interface AmbientBackgroundProps {
  className?: string;
  /** Primary ambient light color and position */
  primary?: {
    color: "orange" | "purple";
    position?: "center" | "top-left" | "top-right" | "bottom-center";
    opacity?: number;
    size?: number;
  };
  /** Secondary ambient light */
  secondary?: {
    color: "orange" | "purple";
    position?: "center" | "top-left" | "top-right" | "bottom-center";
    opacity?: number;
    size?: number;
  };
  /** Show vignette */
  vignette?: boolean;
  /** Show noise texture */
  noise?: boolean;
}

const COLORS = {
  orange: "255, 122, 69",
  purple: "182, 109, 255",
} as const;

const POSITIONS = {
  center: "50% 50%",
  "top-left": "25% 30%",
  "top-right": "75% 25%",
  "bottom-center": "50% 75%",
} as const;

export function AmbientBackground({
  className,
  primary,
  secondary,
  vignette = true,
  noise = true,
}: AmbientBackgroundProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0", className)}
      aria-hidden="true"
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-bg-primary" />

      {/* Primary ambient light */}
      {primary && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse ${primary.size ?? 600}px ${(primary.size ?? 600) * 0.8}px at ${POSITIONS[primary.position ?? "center"]}, rgba(${COLORS[primary.color]}, ${primary.opacity ?? 0.05}) 0%, transparent 70%)`,
          }}
        />
      )}

      {/* Secondary ambient light */}
      {secondary && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse ${secondary.size ?? 500}px ${(secondary.size ?? 500) * 0.8}px at ${POSITIONS[secondary.position ?? "top-right"]}, rgba(${COLORS[secondary.color]}, ${secondary.opacity ?? 0.03}) 0%, transparent 70%)`,
          }}
        />
      )}

      {/* Vignette */}
      {vignette && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.5) 100%)",
          }}
        />
      )}

      {/* Noise grain */}
      {noise && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
          }}
        />
      )}
    </div>
  );
}
