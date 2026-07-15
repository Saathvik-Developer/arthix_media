"use client";

import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GlowCard({ children, className }: GlowCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-[18px] border border-white/[0.06] bg-bg-secondary p-6 md:p-8",
        "transition-all duration-300 ease-out",
        "hover:border-white/[0.12] hover:-translate-y-0.5",
        "hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {children}
    </div>
  );
}
