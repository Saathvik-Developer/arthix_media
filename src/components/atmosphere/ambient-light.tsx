/**
 * AmbientLight — Oversized blurred radial light source.
 * Treats color as environmental lighting, not decoration.
 * Feels photographic, not digital.
 *
 * Opacity: 0.02–0.055. Size: 300–900px.
 * Colors: warm orange, soft violet, muted magenta.
 */

interface AmbientLightProps {
  /** Brand lighting color */
  color: "orange" | "violet" | "magenta" | "warm-white";
  /** Position — CSS top/left/right/bottom values */
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  /** Diameter in px */
  size?: number;
  /** Overall opacity */
  opacity?: number;
  /** Optional breathing animation */
  breathe?: boolean;
  className?: string;
}

const LIGHT_COLORS = {
  orange:     "255, 122, 69",
  violet:     "150, 90, 255",
  magenta:    "220, 80, 160",
  "warm-white": "255, 235, 200",
} as const;

export function AmbientLight({
  color,
  top,
  left,
  right,
  bottom,
  size = 600,
  opacity = 0.04,
  breathe = false,
  className,
}: AmbientLightProps) {
  const rgb = LIGHT_COLORS[color];

  return (
    <div
      className={[breathe ? "atm-breathe-light" : undefined, className]
        .filter(Boolean)
        .join(" ")}
      style={{
        position: "absolute",
        top,
        left,
        right,
        bottom,
        width: size,
        height: size * 0.8,
        transform: "translate(-50%, -50%)",
        background: `radial-gradient(ellipse at center, rgba(${rgb}, ${opacity}) 0%, rgba(${rgb}, ${opacity * 0.4}) 40%, transparent 70%)`,
        filter: "blur(1px)",
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
