"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

// ─── Dust Particle System ──────────────────────────────────────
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
    opacity: Math.random() * 0.025 + 0.008,
    vx: (Math.random() - 0.5) * 0.12,
    vy: -Math.random() * 0.1 - 0.025,
    life: 0,
    maxLife: Math.random() * 700 + 500,
  };
}

// ─── Hero Background — Cinematic Atmospheric Centerpiece ──────
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setIsDesktop(mq.matches);
  }, []);

  // Cursor-reactive glow — scoped to hero viewport
  useEffect(() => {
    if (prefersReducedMotion || !isDesktop) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 280}px, ${e.clientY - 280}px)`;
        cursorRef.current.style.opacity = "1";
      }
    };
    const handleMouseLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, isDesktop]);

  // Canvas — animated bloom + dust particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let time = 0;
    const particles: Particle[] = [];
    const PARTICLE_COUNT = 40;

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
      time += 0.00055; // ~18s per full cycle
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Warm orange bloom — drifts slowly above center
      const b1x = w * 0.46 + Math.sin(time * 0.9) * w * 0.055;
      const b1y = h * 0.36 + Math.cos(time * 0.7) * h * 0.04;
      const b1 = ctx.createRadialGradient(b1x, b1y, 0, b1x, b1y, Math.min(w, h) * 0.52);
      b1.addColorStop(0, "rgba(255, 122, 69, 0.038)");
      b1.addColorStop(0.45, "rgba(255, 122, 69, 0.014)");
      b1.addColorStop(1, "transparent");
      ctx.fillStyle = b1;
      ctx.fillRect(0, 0, w, h);

      // Soft violet — upper right, counter-phase
      const b2x = w * 0.68 + Math.cos(time * 0.65) * w * 0.05;
      const b2y = h * 0.28 + Math.sin(time * 0.8) * h * 0.045;
      const b2 = ctx.createRadialGradient(b2x, b2y, 0, b2x, b2y, Math.min(w, h) * 0.38);
      b2.addColorStop(0, "rgba(150, 90, 255, 0.022)");
      b2.addColorStop(0.55, "rgba(150, 90, 255, 0.007)");
      b2.addColorStop(1, "transparent");
      ctx.fillStyle = b2;
      ctx.fillRect(0, 0, w, h);

      // Muted magenta — lower left, slow breathing pulse
      const magentaPulse = 0.013 + Math.sin(time * 1.2) * 0.004;
      const b3x = w * 0.22 + Math.sin(time * 0.5 + 1.5) * w * 0.035;
      const b3y = h * 0.72 + Math.cos(time * 0.4) * h * 0.025;
      const b3 = ctx.createRadialGradient(b3x, b3y, 0, b3x, b3y, Math.min(w, h) * 0.28);
      b3.addColorStop(0, `rgba(220, 80, 160, ${magentaPulse})`);
      b3.addColorStop(1, "transparent");
      ctx.fillStyle = b3;
      ctx.fillRect(0, 0, w, h);

      // Dust particles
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
  }, [prefersReducedMotion]);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">

      {/* ── Layer 0: Solid base ───────────────────────── */}
      <div className="absolute inset-0 bg-bg-primary" />

      {/* ── Layer 1: Fine film grain — editorial texture ─ */}
      <div
        className="absolute inset-0 mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.045'/%3E%3C/svg%3E\")",
          opacity: 0.65,
        }}
      />

      {/* ── Layer 2: Architectural grid — faint editorial rhythm ─ */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 40%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 70% at 50% 40%, black 20%, transparent 80%)",
        }}
      />

      {/* ── Layer 3: Static ambient lighting base (CSS — always-on) ─ */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 900px 700px at 48% 40%, rgba(255, 122, 69, 0.042) 0%, transparent 65%)",
            "radial-gradient(ellipse 650px 500px at 72% 26%, rgba(150, 90, 255, 0.024) 0%, transparent 60%)",
            "radial-gradient(ellipse 480px 380px at 24% 74%, rgba(220, 80, 160, 0.016) 0%, transparent 58%)",
          ].join(", "),
        }}
      />

      {/* ── Layer 4: Canvas — animated blooms + dust ─────────────── */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* ── Layer 5: Ribbon composition — abstracted logo motif ───── */}
      {/* Primary ascending ribbon — warm orange, far left-center */}
      <div
        className="atm-drift-a absolute"
        style={{
          top: "-5%",
          left: "-8%",
          width: "clamp(320px, 45vw, 700px)",
          height: "clamp(300px, 55vh, 620px)",
          filter: "blur(80px)",
          opacity: 0.055,
        }}
      >
        <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <path
            d="M-60,500 C20,340 100,240 180,140 C260,40 360,-20 460,20 C560,60 620,160 600,280 C580,400 500,460 400,480 C300,500 180,460 80,500 Z"
            fill="rgba(255, 122, 69, 1)"
          />
        </svg>
      </div>

      {/* Secondary flowing ribbon — violet, right side */}
      <div
        className="atm-drift-b absolute"
        style={{
          top: "5%",
          right: "-10%",
          width: "clamp(240px, 32vw, 520px)",
          height: "clamp(200px, 40vh, 500px)",
          filter: "blur(90px)",
          opacity: 0.04,
        }}
      >
        <svg viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <path
            d="M100,-40 C200,-80 340,-60 440,20 C540,100 580,240 540,360 C500,480 400,540 300,500 C200,460 140,360 120,240 C100,120 100,-40 100,-40 Z"
            fill="rgba(150, 90, 255, 1)"
          />
        </svg>
      </div>

      {/* Tertiary ribbon — magenta, lower center */}
      <div
        className="atm-drift-a absolute"
        style={{
          bottom: "-10%",
          left: "35%",
          width: "clamp(180px, 28vw, 420px)",
          height: "clamp(160px, 30vh, 380px)",
          filter: "blur(100px)",
          opacity: 0.03,
          animationDelay: "-8s",
        }}
      >
        <svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <path
            d="M50,300 C100,200 180,120 280,100 C380,80 460,140 480,240 C500,340 440,420 340,440 C240,460 160,420 100,360 Z"
            fill="rgba(220, 80, 160, 1)"
          />
        </svg>
      </div>

      {/* ── Layer 6: Environmental glass panels ─────────── */}
      {/* Left glass lobe — logo left-lobe silhouette */}
      <div
        className="atm-drift-b absolute"
        style={{
          top: "12%",
          left: "4%",
          width: "clamp(180px, 20vw, 320px)",
          height: "clamp(200px, 28vh, 380px)",
          background: "rgba(255, 160, 80, 1)",
          borderRadius: "60% 40% 45% 55% / 55% 50% 50% 45%",
          filter: "blur(70px)",
          opacity: 0.012,
        }}
      />
      {/* Right glass shard */}
      <div
        className="atm-drift-a absolute"
        style={{
          bottom: "15%",
          right: "5%",
          width: "clamp(140px, 16vw, 260px)",
          height: "clamp(160px, 22vh, 320px)",
          background: "rgba(150, 100, 255, 1)",
          borderRadius: "40% 60% 55% 45% / 50% 45% 55% 50%",
          filter: "blur(65px)",
          opacity: 0.01,
          animationDelay: "-12s",
        }}
      />

      {/* ── Layer 7: Shaped vignette ─────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 72% at 50% 44%, transparent 28%, rgba(0,0,0,0.3) 68%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      {/* ── Layer 8: Cursor-reactive glow (desktop only) ── */}
      {isDesktop && !prefersReducedMotion && (
        <div
          ref={cursorRef}
          className="absolute top-0 left-0 h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-700 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 122, 69, 0.028) 0%, rgba(255, 122, 69, 0.007) 45%, transparent 65%)",
            filter: "blur(35px)",
          }}
        />
      )}

      {/* ── Layer 9: Foreground architectural edge lines ── */}
      {/* Top edge — thin warm highlight */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 10%, rgba(255, 180, 100, 0.07) 35%, rgba(255, 255, 255, 0.04) 50%, rgba(255, 180, 100, 0.07) 65%, transparent 90%)",
        }}
      />
      {/* Bottom fade into next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-48 pointer-events-none z-10"
        style={{
          background: "linear-gradient(to top, #080808 0%, rgba(8,8,8,0.5) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}
