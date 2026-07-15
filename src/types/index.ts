import type { LucideIcon } from "lucide-react";

/** Props for components that accept children */
export interface ChildrenProps {
  children: React.ReactNode;
}

/** Props for section components */
export interface SectionProps {
  id?: string;
  className?: string;
}

/** Generic card with icon pattern */
export interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}
