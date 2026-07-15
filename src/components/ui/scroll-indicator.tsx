"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScrollIndicatorProps {
  className?: string;
}

export function ScrollIndicator({ className }: ScrollIndicatorProps) {
  return (
    <motion.button
      className={cn(
        "flex flex-col items-center gap-2 text-text-muted transition-colors hover:text-white",
        className
      )}
      onClick={() => {
        const target = document.getElementById("trust");
        target?.scrollIntoView({ behavior: "smooth" });
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 0.8 }}
      aria-label="Scroll to next section"
    >
      <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
      <motion.span
        animate={{ y: [0, 6, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <ChevronDown className="size-5" />
      </motion.span>
    </motion.button>
  );
}
