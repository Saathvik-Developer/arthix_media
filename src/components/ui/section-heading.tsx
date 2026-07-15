import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** Center align (default) or left align */
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-16 md:mb-20 lg:mb-24",
        align === "center" && "text-center",
        className
      )}
    >
      <h2
        className={cn(
          "text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-5xl md:text-[3.5rem] lg:text-[4rem]",
          "text-balance"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-[700px] text-base leading-relaxed text-text-muted md:mt-6 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
