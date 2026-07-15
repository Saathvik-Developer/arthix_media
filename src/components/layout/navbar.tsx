"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { MagneticButton } from "@/components/ui/magnetic-button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

export function Navbar() {
  const { isScrolled } = useScrollPosition();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
        isScrolled
          ? "glass shadow-[0_1px_0_rgba(255,255,255,0.04)]"
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
    >
      <nav
        className="max-content container-padding flex h-16 items-center justify-between md:h-20"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#"
          className="relative z-10 flex items-center gap-2"
          aria-label="Arthix Media Works — Home"
        >
          <Image
            src="/logo.png"
            alt="Arthix Media Works"
            width={140}
            height={48}
            className="h-10 w-auto md:h-12"
            priority
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium text-text-muted",
                "transition-colors duration-200",
                "hover:text-text-primary",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-orange"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <MagneticButton href="#contact" size="default">
            Get in Touch
          </MagneticButton>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
                className="rounded-lg p-2 text-text-muted transition-colors hover:text-text-primary"
                aria-label="Open navigation menu"
              >
                <Menu className="size-6" />
              </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-white/[0.06] bg-bg-primary sm:w-[360px]"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-2 pt-8">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-lg px-4 py-3 text-lg font-medium text-text-muted",
                      "transition-colors duration-200",
                      "hover:bg-white/[0.03] hover:text-text-primary"
                    )}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="mt-4 border-t border-white/[0.06] pt-6">
                  <MagneticButton
                    href="#contact"
                    size="lg"
                    className="w-full"
                  >
                    Get in Touch
                  </MagneticButton>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
