import { cn } from "@/lib/utils";

interface AccentTextProps {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4";
}

export function AccentText({
  children,
  className,
  as: Tag = "span",
}: AccentTextProps) {
  return (
    <Tag className={cn("text-accent-orange", className)}>
      {children}
    </Tag>
  );
}
