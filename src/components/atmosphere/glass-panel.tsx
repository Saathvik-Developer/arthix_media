/**
 * GlassPanel — Oversized frosted glass-inspired environmental shapes.
 * These are NOT UI cards. They exist purely as atmospheric depth elements,
 * abstracted from the logo's sculptural tri-lobe silhouette.
 *
 * Opacity: 0.005–0.015. Blur: 40–90px.
 * The visitor should feel spatial depth, not see glass panels.
 */

interface GlassPanelProps {
  /** Border radius preset — organic shapes inspired by logo silhouette */
  shape?: "lobe-left" | "lobe-right" | "lobe-top" | "fragment" | "shard";
  /** Background — very low opacity white/tinted */
  tint?: "neutral" | "warm" | "cool";
  /** Opacity — keep between 0.005 and 0.018 */
  opacity?: number;
  /** Blur in px */
  blur?: number;
  /** Optional slow drift animation */
  animate?: "a" | "b" | "breathe" | "none";
  className?: string;
  style?: React.CSSProperties;
}

const SHAPES: Record<NonNullable<GlassPanelProps["shape"]>, string> = {
  // Logo's left lobe silhouette — rounded, spreading
  "lobe-left": "60% 40% 45% 55% / 55% 50% 50% 45%",
  // Logo's right lobe silhouette — slightly taller
  "lobe-right": "45% 55% 50% 50% / 50% 60% 40% 50%",
  // Logo's apex / top form — narrower, upward-pointing
  "lobe-top": "50% 50% 40% 60% / 60% 45% 55% 40%",
  // Organic fragment — irregular
  fragment: "40% 60% 65% 35% / 45% 55% 50% 55%",
  // Elongated shard
  shard: "30% 70% 55% 45% / 60% 35% 65% 40%",
};

const TINTS = {
  neutral: "rgba(255, 255, 255, 1)",
  warm: "rgba(255, 180, 120, 1)",
  cool: "rgba(180, 140, 255, 1)",
};

export function GlassPanel({
  shape = "lobe-left",
  tint = "neutral",
  opacity = 0.01,
  blur = 60,
  animate = "a",
  className,
  style,
}: GlassPanelProps) {
  const animClass =
    animate === "a"
      ? "atm-drift-a"
      : animate === "b"
        ? "atm-drift-b"
        : animate === "breathe"
          ? "atm-breathe"
          : undefined;

  return (
    <div
      className={[animClass, className].filter(Boolean).join(" ")}
      style={{
        background: TINTS[tint],
        borderRadius: SHAPES[shape],
        filter: `blur(${blur}px)`,
        opacity,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}
