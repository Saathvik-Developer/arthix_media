"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMediaQuery } from "@/hooks/use-media-query";

// ─── Drifting Dust Particle System ──────────────────────────────
interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

function createParticle(width: number, height: number): Particle {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 1.2 + 0.3,
    opacity: Math.random() * 0.022 + 0.006,
    vx: (Math.random() - 0.5) * 0.06,
    vy: -Math.random() * 0.07 - 0.02,
    life: 0,
    maxLife: Math.random() * 900 + 700,
  };
}

export function PersistentBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [isMounted, setIsMounted] = useState(false);

  // Hook up Framer Motion scroll tracking
  const { scrollYProgress } = useScroll();

  // Smooth out scroll value to prevent abrupt transitions
  const smoothScrollProgress = useSpring(scrollYProgress, {
    damping: 55,
    stiffness: 100,
    mass: 0.5,
  });

  // ── Scroll Transformations ────────────────────────────────────
  // 1. Separation / Drift (Left slides left, Right slides right)
  const xLeft = useTransform(smoothScrollProgress, [0, 0.25, 0.5, 0.8, 1], ["0vw", "-32vw", "-38vw", "-42vw", "-45vw"]);
  const xRight = useTransform(smoothScrollProgress, [0, 0.25, 0.5, 0.8, 1], ["0vw", "32vw", "38vw", "42vw", "45vw"]);

  // 2. Enlargement / Scale
  const scaleLeft = useTransform(smoothScrollProgress, [0, 0.25, 0.5, 0.8, 1], [1.02, 1.12, 1.2, 1.25, 1.3]);
  const scaleRight = useTransform(smoothScrollProgress, [0, 0.25, 0.5, 0.8, 1], [1.02, 1.12, 1.2, 1.25, 1.3]);

  // 3. Opacity (Hero starts prominent, fades down gradually, dissolving completely by mid-page)
  const opacityLeft = useTransform(smoothScrollProgress, [0, 0.12, 0.28, 0.48], [0.98, 0.75, 0.35, 0]);
  const opacityRight = useTransform(smoothScrollProgress, [0, 0.12, 0.28, 0.48], [0.98, 0.75, 0.35, 0]);

  // 4. Progressive Blur
  const blurVal = useTransform(smoothScrollProgress, [0, 0.25, 0.5, 0.8, 1], ["0px", "6px", "14px", "22px", "28px"]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Global Floating Dust Particles
  useEffect(() => {
    if (prefersReducedMotion || isMobile || !isMounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    const particles: Particle[] = [];
    const PARTICLE_COUNT = 45; // Increased slightly for global page coverage

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    resize();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = createParticle(window.innerWidth, window.innerHeight);
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        const lr = p.life / p.maxLife;
        let alpha = p.opacity;
        if (lr < 0.1) alpha *= lr / 0.1;
        else if (lr > 0.88) alpha *= (1 - lr) / 0.12;

        if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > w + 10) {
          particles[i] = createParticle(w, h);
          particles[i].y = h + 5;
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion, isMobile, isMounted]);

  if (!isMounted) {
    return <div className="fixed inset-0 z-0 bg-[#080808]" />;
  }

  // Adaptive Performance: Serve static, lightweight background for mobile devices
  if (isMobile) {
    return (
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Solid base */}
        <div className="absolute inset-0 bg-[#080808]" />

        {/* Simplified Background Image (Only opacity transform, no scale/parallax) */}
        <motion.div
          className="absolute inset-0 select-none"
          style={{ opacity: opacityLeft }}
        >
          <Image
            src="/hero-bg.png"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
            style={{
              maskImage: "radial-gradient(circle at center, black 30%, rgba(0,0,0,0.85) 55%, transparent 85%)",
              WebkitMaskImage: "radial-gradient(circle at center, black 30%, rgba(0,0,0,0.85) 55%, transparent 85%)"
            }}
          />
        </motion.div>

        {/* Edge-blending gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808] opacity-55" />

        {/* Static film grain (animation disabled via CSS) */}
        <div className="animated-grain" />

        {/* Simplified Paper/Canvas Texture (Less octaves, reduced opacity) */}
        <div
          className="absolute inset-0 mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.012'/%3E%3C/svg%3E\")",
            opacity: 0.3,
          }}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* ── Layer 1: Solid Matte Black base ───────────────────── */}
      <div className="absolute inset-0 bg-[#080808]" />

      {/* ── Layer 2: Persistent Environmental Artwork (Left & Right Split) ── */}
      {/* Left Frame Layer */}
      <motion.div
        className="absolute inset-0 select-none"
        style={{
          x: prefersReducedMotion ? "0vw" : xLeft,
          scale: prefersReducedMotion ? 1.02 : scaleLeft,
          opacity: opacityLeft,
          filter: prefersReducedMotion ? "blur(0px)" : `blur(${blurVal.get()})`,
        }}
      >
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          style={{
            maskImage: "radial-gradient(circle at center, black 30%, rgba(0,0,0,0.85) 55%, transparent 85%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 30%, rgba(0,0,0,0.85) 55%, transparent 85%)"
          }}
        />
      </motion.div>

      {/* Right Frame Layer */}
      <motion.div
        className="absolute inset-0 select-none"
        style={{
          x: prefersReducedMotion ? "0vw" : xRight,
          scale: prefersReducedMotion ? 1.02 : scaleRight,
          opacity: opacityRight,
          filter: prefersReducedMotion ? "blur(0px)" : `blur(${blurVal.get()})`,
        }}
      >
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          style={{
            // Keep identical mask, overlay aligns perfectly in center at scroll = 0
            maskImage: "radial-gradient(circle at center, black 30%, rgba(0,0,0,0.85) 55%, transparent 85%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 30%, rgba(0,0,0,0.85) 55%, transparent 85%)"
          }}
        />
      </motion.div>

      {/* Edge-blending gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808] opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808] opacity-55" />

      {/* ── Layer 5: Global Animated Film Grain ──────────────── */}
      <div className="animated-grain" />

      {/* ── Layer 6: Global Matte Paper/Canvas Texture ───────── */}
      <div
        className="absolute inset-0 mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.022'/%3E%3C/svg%3E\")",
          opacity: 0.55,
        }}
      />

      {/* ── Layer 7: Drifting dust particles ──────────────────── */}
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
