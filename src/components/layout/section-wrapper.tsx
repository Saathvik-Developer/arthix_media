import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  /** Atmospheric background layer — rendered behind content at z-0 */
  atmosphere?: React.ReactNode;
  /** Add noise texture overlay via CSS pseudo-element */
  noise?: boolean;
}

export function SectionWrapper({
  id,
  className,
  children,
  atmosphere,
  noise = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-padding container-padding relative overflow-hidden",
        noise && "noise",
        className
      )}
    >
      {/* Atmospheric background layer — always behind content */}
      {atmosphere && (
        <div
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          {atmosphere}
        </div>
      )}

      {/* Content */}
      <div className="max-content relative z-10">{children}</div>
    </section>
  );
}
