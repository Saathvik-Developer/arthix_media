/**
 * GridOverlay — Fine architectural grid lines.
 * Creates editorial studio / architectural feeling.
 * Used sparingly — only where it reinforces the section's atmosphere.
 *
 * Opacity: 0.015–0.04.
 */

interface GridOverlayProps {
  /** Grid cell size in px */
  cellSize?: number;
  /** Line color */
  color?: string;
  /** Overall opacity */
  opacity?: number;
  /** Dot grid (true) or line grid (false) */
  dots?: boolean;
  className?: string;
}

export function GridOverlay({
  cellSize = 48,
  color = "255, 255, 255",
  opacity = 0.025,
  dots = false,
  className,
}: GridOverlayProps) {
  const pattern = dots
    ? `radial-gradient(circle, rgba(${color}, 0.6) 1px, transparent 1px)`
    : `linear-gradient(rgba(${color}, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(${color}, 0.3) 1px, transparent 1px)`;

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: pattern,
        backgroundSize: `${cellSize}px ${cellSize}px`,
        opacity,
        pointerEvents: "none",
        maskImage:
          "radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%)",
      }}
      aria-hidden="true"
    />
  );
}
