"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Phone, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { GlassPanel } from "@/components/atmosphere/glass-panel";
import { contactFormSchema, type ContactFormData } from "@/lib/validations";
import { CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

// ── Atmosphere: Warm Invitation ────────────────────────────────
const ContactAtmosphere = () => (
  <>
    {/* Editorial texture — premium tactile quality */}
    <GrainLayer opacity={0.038} blendMode="soft-light" frequency={0.72} octaves={3} />

    {/* Primary warm orange — larger, breathing — invites action */}
    <AmbientLight
      color="orange"
      size={820}
      opacity={0.045}
      top="45%"
      left="35%"
      breathe
    />

    {/* Muted magenta accent — upper right */}
    <AmbientLight color="magenta" size={520} opacity={0.022} top="10%" right="8%" />

    {/* Glass panel behind form — atmospheric depth, logo shard shape */}
    <GlassPanel
      shape="shard"
      tint="warm"
      opacity={0.01}
      blur={75}
      animate="b"
      className="absolute"
      style={{
        top: "20%",
        right: "-4%",
        width: "clamp(240px, 28vw, 420px)",
        height: "clamp(360px, 55vh, 560px)",
      }}
    />

    {/* Flowing ribbon connector — bridges the two-column layout */}
    <div
      className="atm-drift-a absolute"
      style={{
        top: "30%",
        left: "30%",
        width: "clamp(200px, 35vw, 500px)",
        height: "clamp(100px, 16vh, 220px)",
        filter: "blur(80px)",
        opacity: 0.026,
      }}
    >
      <svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <path
          d="M0,160 C100,80 200,40 300,60 C400,80 500,140 600,100 L600,220 L0,220 Z"
          fill="rgba(255, 122, 69, 1)"
        />
      </svg>
    </div>

    {/* Top architectural line */}
    <div
      className="absolute inset-x-0 top-0 h-px"
      style={{
        background:
          "linear-gradient(90deg, transparent 5%, rgba(255, 130, 60, 0.08) 30%, rgba(255,255,255,0.04) 50%, rgba(255, 130, 60, 0.08) 70%, transparent 95%)",
      }}
    />
  </>
);

export function ContactCTA() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitError(null);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong. Please try again.");
      }

      setIsSubmitted(true);
      reset();
    } catch (err: any) {
      console.error("Submission error:", err);
      setSubmitError(err.message || "Failed to submit. Please check your internet connection and try again.");
    }
  };


  return (
    <SectionWrapper id="contact" atmosphere={<ContactAtmosphere />}>
      <RevealOnScroll>
        <SectionHeading
          title="Let's Build Your Brand"
          subtitle="Ready to transform your digital presence? Book a free strategy call and let's discuss how we can help your business grow."
        />
      </RevealOnScroll>

      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
          {/* Contact Info */}
          <RevealOnScroll animation="fade-in" delay={0.1} className="lg:col-span-2">
            <div className="space-y-8">
              <div className="rounded-2xl border border-white/[0.06] bg-bg-secondary p-7">
                <h3 className="text-lg font-semibold text-text-primary">
                  Book a Free Strategy Call
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-text-muted">
                  30 minutes. No commitment. Real insights for your business.
                </p>
                <div className="mt-5">
                  <MagneticButton
                    href={`https://wa.me/${CONTACT.phoneRaw}?text=Hi%20Arthix%2C%20I%27d%20like%20to%20book%20a%20free%20strategy%20call.`}
                    variant="primary"
                    className="w-full"
                  >
                    Book via WhatsApp
                    <ArrowRight className="size-4" />
                  </MagneticButton>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-muted">
                  Or reach out directly
                </h3>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="flex items-center gap-3 rounded-xl p-3 text-text-muted transition-colors hover:bg-white/[0.02] hover:text-text-primary"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/[0.04]">
                    <Phone className="size-4 text-text-muted" />
                  </div>
                  <div>
                    <p className="text-xs text-text-disabled">Phone</p>
                    <p className="text-sm font-medium">{CONTACT.phone}</p>
                  </div>
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 rounded-xl p-3 text-text-muted transition-colors hover:bg-white/[0.02] hover:text-text-primary"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/[0.04]">
                    <Mail className="size-4 text-text-muted" />
                  </div>
                  <div>
                    <p className="text-xs text-text-disabled">Email</p>
                    <p className="text-sm font-medium">{CONTACT.email}</p>
                  </div>
                </a>
              </div>
            </div>
          </RevealOnScroll>

          {/* Contact Form */}
          <RevealOnScroll animation="fade-in" delay={0.2} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/[0.06] bg-bg-secondary p-7 md:p-8">
              {isSubmitted ? (
                <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                  <div className="flex size-14 items-center justify-center rounded-full bg-white/[0.04]">
                    <CheckCircle2 className="size-7 text-accent-orange" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-text-primary">
                    Message Sent
                  </h3>
                  <p className="mt-2.5 max-w-sm text-sm text-text-muted">
                    Thank you for reaching out. We&apos;ll review your message and
                    get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-sm font-medium text-text-secondary transition-colors hover:text-accent-orange"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Name <span className="text-accent-orange">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        className="border-white/[0.06] bg-bg-surface text-text-primary placeholder:text-text-disabled focus:border-white/[0.15]"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        {...register("name")}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-xs text-accent-orange" role="alert">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-accent-orange">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        className="border-white/[0.06] bg-bg-surface text-text-primary placeholder:text-text-disabled focus:border-white/[0.15]"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-xs text-accent-orange" role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="border-white/[0.06] bg-bg-surface text-text-primary placeholder:text-text-disabled focus:border-white/[0.15]"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="text-xs text-accent-orange" role="alert">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        placeholder="Your company"
                        className="border-white/[0.06] bg-bg-surface text-text-primary placeholder:text-text-disabled focus:border-white/[0.15]"
                        {...register("company")}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      Message <span className="text-accent-orange">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your business and what you're looking to achieve..."
                      rows={5}
                      className="border-white/[0.06] bg-bg-surface text-text-primary placeholder:text-text-disabled focus:border-white/[0.15]"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      {...register("message")}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-xs text-accent-orange" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-accent-orange/20 bg-accent-orange/5 p-4 text-sm text-accent-orange" role="alert">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[15px] font-medium text-text-primary",
                      "bg-bg-surface border border-white/[0.08]",
                      "transition-all duration-200",
                      "hover:border-accent-orange/40 hover:shadow-[0_0_20px_rgba(255,122,69,0.12)]",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-orange",
                      "disabled:opacity-50 disabled:pointer-events-none"
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="size-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="size-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </SectionWrapper>
  );
}
