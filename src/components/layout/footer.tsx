import Image from "next/image";
import { NAV_LINKS, CONTACT } from "@/lib/constants";
import { Mail, Phone } from "lucide-react";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";

// ── Atmosphere: Quiet Signature ────────────────────────────────
function FooterAtmosphere() {
  return (
    <>
      {/* Minimal grain — dignified close */}
      <GrainLayer opacity={0.02} blendMode="soft-light" frequency={0.8} />

      {/* Fading warm glow from contact section — gentle transition */}
      <AmbientLight color="orange" size={700} opacity={0.022} top="-10%" left="40%" />

      {/* Architectural top divider — already a border-t but reinforced with glow */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 15%, rgba(255, 130, 60, 0.05) 40%, rgba(255,255,255,0.03) 50%, rgba(255, 130, 60, 0.05) 60%, transparent 85%)",
        }}
      />
    </>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.04] bg-bg-primary overflow-hidden" role="contentinfo">
      {/* Atmospheric background */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <FooterAtmosphere />
      </div>

      <div className="max-content container-padding relative z-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" aria-label="Arthix Media Works — Scroll to top" className="inline-flex items-center gap-3.5 transition-opacity hover:opacity-80">
              <Image
                src="/logo.png"
                alt="Arthix Logo"
                width={180}
                height={62}
                className="h-14 w-auto"
              />
              <span className="font-heading text-xl font-bold tracking-[-0.03em] text-text-primary md:text-2xl">
                Arthix<span className="ml-2 font-normal tracking-[0.02em] text-text-muted">Media Works</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-[1.7] text-text-muted">
              We help businesses grow through strategic branding, content
              creation, social media marketing, and performance marketing.
              From vision to visibility.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.15em] text-text-disabled">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.15em] text-text-disabled">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
                >
                  <Phone className="size-3.5" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-text-muted transition-colors duration-200 hover:text-text-primary"
                >
                  <Mail className="size-3.5" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-text-disabled">
                Follow Us
              </h3>
              <div className="flex gap-2.5">
                {Object.entries(CONTACT.social).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    className="flex size-9 items-center justify-center rounded-lg border border-white/[0.06] text-text-muted transition-all duration-200 hover:border-white/[0.12] hover:text-text-primary"
                    aria-label={`Follow us on ${platform}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-wide">
                      {platform.slice(0, 2)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-white/[0.04] pt-8 text-center">
          <p className="text-xs text-text-disabled">
            &copy; {currentYear} Arthix Media Works. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
