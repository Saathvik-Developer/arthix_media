/**
 * GrainLayer — Fine film grain / editorial paper texture.
 * SVG feTurbulence-based. Static — no animation.
 * Makes surfaces feel tactile, handcrafted, and analog.
 *
 * Opacity: 0.02–0.06.
 * Blend modes: soft-light for richness, overlay for punch, normal for subtlety.
 */

interface GrainLayerProps {
  /** Opacity — 0.02 to 0.06 */
  opacity?: number;
  /** CSS mix-blend-mode */
  blendMode?: "soft-light" | "overlay" | "normal" | "multiply";
  /** Grain frequency — higher = finer grain, lower = coarser/paper */
  frequency?: number;
  /** Number of octaves — more = richer texture */
  octaves?: number;
  className?: string;
}

export function GrainLayer({
  opacity = 0.035,
  blendMode = "soft-light",
  frequency = 0.80,
  octaves = 4,
  className,
}: GrainLayerProps) {
  // Encode frequency and octaves into SVG data URI for unique textures
  const svgFilter = encodeURIComponent(
    `<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="${octaves}" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#g)" opacity="0.05"/></svg>`
  );

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url("data:image/svg+xml,${svgFilter}")`,
        backgroundRepeat: "repeat",
        backgroundSize: "512px 512px",
        opacity,
        mixBlendMode: blendMode,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
