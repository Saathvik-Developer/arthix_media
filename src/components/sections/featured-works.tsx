"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Play,
  VolumeX,
  Volume2,
  Sparkles,
  Eye,
  EyeOff,
  TrendingUp,
  MessageSquare,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { GrainLayer } from "@/components/atmosphere/grain-layer";
import { AmbientLight } from "@/components/atmosphere/ambient-light";
import { OrganicRibbon } from "@/components/atmosphere/organic-ribbon";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";

// Atmospheric background to match hero layout
const FeaturedWorksAtmosphere = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (isMobile) {
    return (
      <>
        {/* Mobile: 1 simplified ambient light, 50% opacity grain, no ribbons */}
        <GrainLayer opacity={0.018} blendMode="soft-light" frequency={0.8} />
        <AmbientLight color="orange" size={400} opacity={0.02} top="35%" left="50%" />
      </>
    );
  }

  return (
    <>
      <GrainLayer opacity={0.035} blendMode="soft-light" frequency={0.8} />
      <AmbientLight color="orange" size={800} opacity={0.035} top="30%" left="50%" />
      <AmbientLight color="violet" size={700} opacity={0.025} bottom="20%" right="15%" />
      <OrganicRibbon variant="flowing" opacity={0.02} blur={80} animate="a" className="absolute top-[10%] left-[-10%] w-[80%] h-[50%]" />
      <OrganicRibbon variant="ascending" opacity={0.02} blur={100} animate="b" className="absolute bottom-[5%] right-[-10%] w-[60%] h-[60%]" />
    </>
  );
};

const VIDEO_WORKS = [
  {
    title: "Primary Campaign Film",
    eyebrow: "Featured Campaign",
    description: "A high-end cinematic edit designed to capture audience attention and set a premium visual tone.",
    src: process.env.NEXT_PUBLIC_VIDEO_PRIMARY || "/works/IMG_3230.mp4",
  },
  {
    title: "Brand Story Reel",
    eyebrow: "Supporting Film",
    description: "Dynamic storytelling edit crafted to highlight agency authority and narrative flow.",
    src: process.env.NEXT_PUBLIC_VIDEO_REEL || "/works/IMG_2760.mp4",
  },
  {
    title: "Live Event Showcase",
    eyebrow: "Event Highlight",
    description: "Immersive high-energy event capture displaying editorial pacing and crowd sentiment.",
    src: process.env.NEXT_PUBLIC_VIDEO_EVENT || "/works/Kairav_Events.mp4",
  },
];

const SCREENSHOT_WORKS = [
  {
    title: "Performance Metrics",
    eyebrow: "Campaign Proof",
    description: "Detailed dashboard capture showing strong conversion rates and scale.",
    src: "/works/IMG_7843.PNG",
  },
  {
    title: "Engagement Growth",
    eyebrow: "Proof Snapshot",
    description: "Mobile analytics tracking exponential viral reach and community building.",
    src: "/works/IMG_8128.PNG",
  },
  {
    title: "Client Growth Curve",
    eyebrow: "Proof Snapshot",
    description: "Quarterly trajectory snapshot illustrating elevated positioning.",
    src: "/works/IMG_8137.PNG",
  },
];

const DESKTOP_PROOF = {
  title: "Integrated Dashboard Overview",
  eyebrow: "Performance Audit",
  description: "A wide proof panel framed like a premium dashboard capture, showing strategic growth across digital campaigns.",
  src: "/works/Screenshot 2026-07-09 at 7.11.29 PM.png",
};

const CHAT_PROOF = {
  title: "Direct Client Endorsement",
  eyebrow: "Credibility Layer",
  description: "Raw client feedback preserved with absolute restraint to let the authenticity of the relationship speak for itself.",
  src: "/works/WhatsApp Image 2026-07-14 at 13.07.18.jpeg",
};

export function FeaturedWorks() {
  const [videoIndex, setVideoIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [isCinematic, setIsCinematic] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState("");
  const isMobileSize = useMediaQuery("(max-width: 768px)");
  
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const lastWheelTime = useRef(0);

  // Intersection observer to track if section is visible
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Control video playback based on active slide and section visibility
  useEffect(() => {
    VIDEO_WORKS.forEach((_, idx) => {
      const video = videoRefs.current[idx];
      if (!video) return;

      if (idx === videoIndex && isInView) {
        video.preload = "auto";
        video.play().catch(() => {
          // Fallback for autoplay blocks
        });
      } else {
        video.preload = "metadata";
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [videoIndex, isInView]);

  // Manage body scroll lock during Cinematic Mode
  useEffect(() => {
    if (isCinematic) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCinematic]);

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isInView) return;
      if (e.key === "ArrowLeft") {
        handlePrevVideo();
      } else if (e.key === "ArrowRight") {
        handleNextVideo();
      } else if (e.key === "Escape" && isCinematic) {
        setIsCinematic(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView, isCinematic]);

  // Next / Prev Video Index
  const handleNextVideo = () => {
    setVideoIndex((prev) => (prev + 1) % VIDEO_WORKS.length);
  };
  const handlePrevVideo = () => {
    setVideoIndex((prev) => (prev - 1 + VIDEO_WORKS.length) % VIDEO_WORKS.length);
  };

  // Next / Prev Image Index
  const handleNextImage = () => {
    setImageIndex((prev) => (prev + 1) % SCREENSHOT_WORKS.length);
  };
  const handlePrevImage = () => {
    setImageIndex((prev) => (prev - 1 + SCREENSHOT_WORKS.length) % SCREENSHOT_WORKS.length);
  };

  // Mouse wheel scroll handler (Throttled)
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelTime.current < 800) return; // 800ms threshold

    if (Math.abs(e.deltaX) > 20) {
      if (e.deltaX > 0) {
        handleNextVideo();
      } else {
        handlePrevVideo();
      }
      lastWheelTime.current = now;
    } else if (isCinematic && Math.abs(e.deltaY) > 20) {
      if (e.deltaY > 0) {
        handleNextVideo();
      } else {
        handlePrevVideo();
      }
      lastWheelTime.current = now;
    }
  };

  // Lightbox Trigger
  const openLightbox = (src: string, alt: string) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
  };

  return (
    <SectionWrapper id="work" className="z-10" atmosphere={<FeaturedWorksAtmosphere />}>
      <div ref={sectionRef} className="relative w-full">
        {/* Cinematic Backdrop Overlay */}
        <AnimatePresence>
          {isCinematic && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="fixed inset-0 z-[40] bg-black/92 backdrop-blur-none md:backdrop-blur-[3px] pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Section Heading with cinematic fading */}
        <div className={cn("transition-all duration-700", isCinematic ? "opacity-15 blur-sm scale-95" : "opacity-100 scale-100")}>
          <RevealOnScroll>
            <SectionHeading
              title="Featured Works"
              subtitle="A curated cinematic portfolio showcasing motion direction, visual architecture, and conversion-focused design. Handcrafted to state-of-the-art standards."
            />
          </RevealOnScroll>
        </div>

        {/* ========================================================================= */}
        {/* SECTION A: CINE-VIDEO PORTFOLIO                                          */}
        {/* ========================================================================= */}
        <div className="relative mb-24 md:mb-32">
          {/* Cinematic Mode Controls Panel */}
          <div className="z-50 relative mb-8 flex justify-center items-center gap-4">
            <button
              onClick={() => setIsCinematic(!isCinematic)}
              className={cn(
                "group flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-all duration-500 cursor-pointer",
                isCinematic
                  ? "border-accent-orange/40 bg-accent-orange/10 text-accent-orange shadow-[0_0_15px_rgba(255,122,69,0.3)]"
                  : "border-white/10 bg-white/[0.02] text-text-secondary hover:border-white/20 hover:text-white"
              )}
              aria-label="Toggle Cinematic Mode"
            >
              {isCinematic ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              <span>{isCinematic ? "Cinematic Mode Active" : "Cinematic Mode"}</span>
            </button>
            
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="group flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-text-secondary hover:border-white/20 hover:text-white transition-all cursor-pointer"
              aria-label="Toggle Sound"
            >
              {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
          </div>

          {/* Video Slider Container */}
          <div 
            onWheel={handleWheel}
            className="relative flex h-[500px] md:h-[620px] w-full max-w-6xl mx-auto items-center justify-center overflow-visible select-none z-[45]"
          >
            {VIDEO_WORKS.map((video, idx) => {
              // Calculate index-based cyclic position offset
              const diff = (idx - videoIndex + VIDEO_WORKS.length) % VIDEO_WORKS.length;
              
              // Center slide = 0, Right slide = 1, Left slide = 2
              const isActive = diff === 0;
              const isRight = diff === 1;
              const isLeft = diff === 2;

              // Compute responsive positions and dimensions
              let xOffset = "0%";
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;
              let rotateY = 0;
              let blurValue = "0px";

              if (isRight) {
                xOffset = "58%";
                scale = 0.82;
                opacity = isCinematic ? 0.08 : 0.45;
                zIndex = 10;
                rotateY = -12;
                blurValue = isMobileSize ? "0px" : (isCinematic ? "8px" : "3px");
              } else if (isLeft) {
                xOffset = "-58%";
                scale = 0.82;
                opacity = isCinematic ? 0.08 : 0.45;
                zIndex = 10;
                rotateY = 12;
                blurValue = isMobileSize ? "0px" : (isCinematic ? "8px" : "3px");
              }

              return (
                <motion.div
                  key={video.src}
                  style={{
                    x: xOffset,
                    scale,
                    opacity,
                    zIndex,
                    rotateY,
                    filter: `blur(${blurValue})`,
                    perspective: 1200,
                  }}
                  animate={{
                    x: xOffset,
                    scale,
                    opacity,
                    zIndex,
                    rotateY,
                    filter: `blur(${blurValue})`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 28,
                    mass: 1,
                  }}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) handleNextVideo();
                    else if (info.offset.x > 60) handlePrevVideo();
                  }}
                  onClick={() => {
                    if (isLeft) handlePrevVideo();
                    else if (isRight) handleNextVideo();
                  }}
                  className={cn(
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing",
                    "w-[260px] h-[462px] sm:w-[290px] sm:h-[516px] md:w-[320px] md:h-[568px] aspect-[9/16]"
                  )}
                >
                  {/* Spotlight rim glows for center card */}
                  {isActive && (
                    <>
                      {/* Orange Glow aura */}
                      <div
                        className={cn(
                          "absolute -inset-6 rounded-[2.2rem] bg-accent-orange/15 blur-3xl z-0 pointer-events-none transition-opacity duration-1000",
                          isCinematic ? "opacity-100" : "opacity-60"
                        )}
                        style={{ animation: "atm-breathe 8s infinite ease-in-out" }}
                      />
                      {/* Violet Glow aura */}
                      <div
                        className={cn(
                          "absolute -inset-6 rounded-[2.2rem] bg-accent-purple/10 blur-3xl z-0 pointer-events-none transition-opacity duration-1000",
                          isCinematic ? "opacity-100" : "opacity-40"
                        )}
                        style={{ animation: "atm-breathe 8s infinite ease-in-out", animationDelay: "-4s" }}
                      />
                    </>
                  )}

                  {/* Glass shell wrap */}
                  <div
                    className={cn(
                      "relative h-full w-full overflow-hidden border transition-all duration-700 text-left flex flex-col justify-end p-6 rounded-[2rem]",
                      isActive
                        ? "border-white/18 bg-bg-elevated/70 shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
                        : "border-white/8 bg-bg-elevated/40 shadow-[0_15px_35px_rgba(0,0,0,0.5)] group hover:border-white/15"
                    )}
                  >
                    {/* Glass sheen reflex overlay */}
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-70" />

                    {/* Active Spotlight Rim highlight (Orange gradient border) */}
                    {isActive && (
                      <div className="absolute inset-0 z-20 rounded-[2rem] border border-transparent bg-gradient-to-tr from-accent-orange/30 via-white/5 to-accent-purple/20 [mask-image:linear-gradient(white,white)] [-webkit-mask-image:linear-gradient(white,white)] pointer-events-none opacity-80" />
                    )}

                    {/* Video Player or Mobile Static Poster Mockup */}
                    {(!isMobileSize || isActive) ? (
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={video.src}
                        autoPlay={isActive}
                        muted={isMuted}
                        loop
                        playsInline
                        preload={isActive ? "auto" : "metadata"}
                        className="absolute inset-0 z-10 h-full w-full object-cover rounded-[1.95rem] transition-all duration-75"
                      />
                    ) : (
                      // Mobile static placeholder poster
                      <div className="absolute inset-0 z-10 h-full w-full bg-[#101010] flex flex-col items-center justify-center p-4 text-center rounded-[1.95rem]">
                        {/* Premium subtle icon overlay */}
                        <div className="flex size-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/40 mb-3">
                          <Play className="size-5 ml-0.5" />
                        </div>
                        <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-text-disabled block mb-1">
                          {video.eyebrow}
                        </span>
                        <span className="text-xs font-semibold text-text-secondary line-clamp-1">
                          {video.title}
                        </span>
                      </div>
                    )}

                    {/* Dark bottom gradient overlay for readability */}
                    <div className="absolute inset-0 z-15 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                    {/* Content overlays */}
                    <div className={cn("relative z-20 flex flex-col transition-all duration-500", isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none")}>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent-orange">
                        {video.eyebrow}
                      </span>
                      <h4 className="mt-2 text-lg font-bold tracking-tight text-text-primary">
                        {video.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-text-muted">
                        {video.description}
                      </p>
                    </div>

                    {/* Hover Lift trigger overlay for inactive side items */}
                    {!isActive && (
                      <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors duration-500">
                        <Play className="size-8 text-white/50 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Slider navigation chevron controls */}
            <div className={cn("absolute -bottom-8 flex items-center gap-6 z-50 transition-all duration-700", isCinematic ? "opacity-20 hover:opacity-100" : "opacity-100")}>
              <button
                onClick={handlePrevVideo}
                className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-bg-surface/80 text-text-secondary transition-all hover:border-white/20 hover:text-text-primary hover:bg-bg-elevated hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Previous Featured Film"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={handleNextVideo}
                className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-bg-surface/80 text-text-secondary transition-all hover:border-white/20 hover:text-text-primary hover:bg-bg-elevated hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Next Featured Film"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION B: PROOF SCREENSHOTS CAROUSEL                                    */}
        {/* ========================================================================= */}
        <div className={cn("transition-all duration-700 mt-20 mb-24 md:mb-32", isCinematic ? "opacity-15 blur-sm scale-95 pointer-events-none" : "opacity-100 scale-100")}>
          <RevealOnScroll>
            <SectionHeading
              title="Verified Reach"
              subtitle="Direct proof of social growth and platform scalability. Raw data from backend analytics and brand campaigns."
            />
          </RevealOnScroll>

          {/* Screenshot Slider Container */}
          <div className="relative flex h-[480px] md:h-[580px] w-full max-w-6xl mx-auto items-center justify-center overflow-visible select-none">
            {SCREENSHOT_WORKS.map((image, idx) => {
              const diff = (idx - imageIndex + SCREENSHOT_WORKS.length) % SCREENSHOT_WORKS.length;
              
              const isActive = diff === 0;
              const isRight = diff === 1;
              const isLeft = diff === 2;

              let xOffset = "0%";
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;
              let rotateY = 0;
              let blurValue = "0px";

              if (isRight) {
                xOffset = "58%";
                scale = 0.82;
                opacity = 0.45;
                zIndex = 10;
                rotateY = -12;
                blurValue = "3px";
              } else if (isLeft) {
                xOffset = "-58%";
                scale = 0.82;
                opacity = 0.45;
                zIndex = 10;
                rotateY = 12;
                blurValue = "3px";
              }

              return (
                <motion.div
                  key={image.src}
                  style={{
                    x: xOffset,
                    scale,
                    opacity,
                    zIndex,
                    rotateY,
                    filter: `blur(${blurValue})`,
                    perspective: 1200,
                  }}
                  animate={{
                    x: xOffset,
                    scale,
                    opacity,
                    zIndex,
                    rotateY,
                    filter: `blur(${blurValue})`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 28,
                    mass: 1,
                  }}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) handleNextImage();
                    else if (info.offset.x > 60) handlePrevImage();
                  }}
                  onClick={() => {
                    if (isLeft) handlePrevImage();
                    else if (isRight) handleNextImage();
                  }}
                  className={cn(
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing",
                    "w-[230px] h-[448px] sm:w-[260px] sm:h-[507px] md:w-[290px] md:h-[565px] aspect-[9/19.5]"
                  )}
                >
                  {/* Subtle rim glow for active screenshots */}
                  {isActive && (
                    <div className="absolute -inset-4 rounded-[2.2rem] bg-accent-purple/5 blur-2xl z-0 pointer-events-none" />
                  )}

                  {/* Glass shell wrap */}
                  <div
                    className={cn(
                      "relative h-full w-full overflow-hidden border transition-all duration-700 text-left flex flex-col justify-end p-5 rounded-[2rem]",
                      isActive
                        ? "border-white/18 bg-bg-elevated/70 shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
                        : "border-white/8 bg-bg-elevated/40 shadow-[0_15px_35px_rgba(0,0,0,0.5)] group hover:border-white/15"
                    )}
                  >
                    {/* Sheen reflex overlay */}
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-70" />

                    {/* Active Screenshot border highlighting */}
                    {isActive && (
                      <div className="absolute inset-0 z-20 rounded-[2rem] border border-transparent bg-gradient-to-tr from-accent-purple/20 via-white/5 to-accent-orange/15 [mask-image:linear-gradient(white,white)] [-webkit-mask-image:linear-gradient(white,white)] pointer-events-none opacity-80" />
                    )}

                    {/* Screenshot Image Container */}
                    <div className="absolute inset-0 z-10 w-full h-full rounded-[1.95rem] overflow-hidden bg-black/40">
                      <Image
                        src={image.src}
                        alt={image.title}
                        fill
                        sizes="(max-width: 768px) 250px, 320px"
                        className="object-contain p-2 rounded-[1.95rem] transition-all duration-300"
                        quality={90}
                        priority={isActive}
                      />
                    </div>

                    {/* Dark gradient shadow */}
                    <div className="absolute inset-0 z-15 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                    {/* Text overlays */}
                    <div className={cn("relative z-20 flex flex-col transition-all duration-500", isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none")}>
                      <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-accent-purple">
                        {image.eyebrow}
                      </span>
                      <h4 className="mt-1 text-base font-bold tracking-tight text-text-primary">
                        {image.title}
                      </h4>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-text-muted">
                        {image.description}
                      </p>
                    </div>

                    {/* Maximize toggle button for active card */}
                    {isActive && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openLightbox(image.src, image.title);
                        }}
                        className="absolute right-4 top-4 z-20 flex size-9 items-center justify-center rounded-full border border-white/10 bg-black/85 md:bg-black/45 text-white/80 backdrop-blur-none md:backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
                        aria-label="View Fullscreen"
                      >
                        <Maximize2 className="size-4" />
                      </button>
                    )}

                    {/* Side card click-to-focus preview hover overlay */}
                    {!isActive && (
                      <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/5 group-hover:bg-transparent transition-colors duration-500">
                        <Sparkles className="size-6 text-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Slider navigation chevron controls */}
            <div className="absolute -bottom-8 flex items-center gap-6 z-50">
              <button
                onClick={handlePrevImage}
                className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-bg-surface/80 text-text-secondary transition-all hover:border-white/20 hover:text-text-primary hover:bg-bg-elevated hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Previous Screenshot"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={handleNextImage}
                className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-bg-surface/80 text-text-secondary transition-all hover:border-white/20 hover:text-text-primary hover:bg-bg-elevated hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Next Screenshot"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION C: EDITORIAL GRID (DESKTOP & CHAT PROOF)                          */}
        {/* ========================================================================= */}
        <div className={cn("transition-all duration-700 grid gap-6 lg:grid-cols-2 mt-28 max-w-6xl mx-auto", isCinematic ? "opacity-15 blur-sm scale-95 pointer-events-none" : "opacity-100 scale-100")}>
          
          {/* Dashboard Wide Proof Panel */}
          <RevealOnScroll>
            <div className="group relative flex h-full flex-col rounded-[2rem] border border-white/[0.08] bg-bg-secondary/40 p-6 md:p-8 hover:border-white/15 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              {/* Glow backdrops */}
              <div className="absolute -left-10 -top-10 -z-10 size-48 rounded-full bg-accent-orange/5 blur-3xl pointer-events-none" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent-orange">
                    {DESKTOP_PROOF.eyebrow}
                  </span>
                  <h4 className="mt-2 text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                    {DESKTOP_PROOF.title}
                  </h4>
                </div>
                <button
                  onClick={() => openLightbox(DESKTOP_PROOF.src, DESKTOP_PROOF.title)}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/85 md:bg-black/40 text-white/80 backdrop-blur-none md:backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label="View Fullscreen"
                >
                  <Maximize2 className="size-4.5" />
                </button>
              </div>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">
                {DESKTOP_PROOF.description}
              </p>

              {/* Desktop Browser Window Mockup */}
              <div 
                onClick={() => openLightbox(DESKTOP_PROOF.src, DESKTOP_PROOF.title)}
                className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#090b11] shadow-[0_24px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.01] group-hover:-translate-y-1 cursor-pointer"
              >
                {/* Browser top chrome */}
                <div className="flex items-center gap-1.5 border-b border-white/8 px-4 py-3">
                  <span className="size-2 rounded-full bg-white/20" />
                  <span className="size-2 rounded-full bg-white/15" />
                  <span className="size-2 rounded-full bg-white/10" />
                  <div className="ml-4 flex items-center gap-1 rounded bg-white/3 px-3 py-0.5 text-[9px] tracking-wider text-white/40 uppercase">
                    <TrendingUp className="size-3 text-accent-orange/70" />
                    Growth Analytics.pdf
                  </div>
                </div>
                {/* Dashboard Image */}
                <div className="relative w-full h-[calc(100%-35px)] bg-black/20">
                  <Image
                    src={DESKTOP_PROOF.src}
                    alt={DESKTOP_PROOF.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover"
                    quality={90}
                  />
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* WhatsApp Direct Proof Panel */}
          <RevealOnScroll delay={0.15}>
            <div className="group relative flex h-full flex-col rounded-[2rem] border border-white/[0.08] bg-bg-secondary/40 p-6 md:p-8 hover:border-white/15 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              {/* Glow backdrops */}
              <div className="absolute -right-10 -bottom-10 -z-10 size-48 rounded-full bg-accent-purple/5 blur-3xl pointer-events-none" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent-purple">
                    {CHAT_PROOF.eyebrow}
                  </span>
                  <h4 className="mt-2 text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                    {CHAT_PROOF.title}
                  </h4>
                </div>
                <button
                  onClick={() => openLightbox(CHAT_PROOF.src, CHAT_PROOF.title)}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/85 md:bg-black/40 text-white/80 backdrop-blur-none md:backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label="View Fullscreen"
                >
                  <Maximize2 className="size-4.5" />
                </button>
              </div>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">
                {CHAT_PROOF.description}
              </p>

              {/* Chat Window Mockup */}
              <div 
                onClick={() => openLightbox(CHAT_PROOF.src, CHAT_PROOF.title)}
                className="relative mt-8 flex-1 w-full overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0b141a] shadow-[0_24px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-[1.01] group-hover:-translate-y-1 cursor-pointer min-h-[220px]"
              >
                {/* Chat window top chrome */}
                <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3 text-[10px] font-medium tracking-[0.16em] uppercase text-white/50">
                  <MessageSquare className="size-3.5 text-accent-purple/70" />
                  Preserved Conversation
                </div>
                {/* Chat Image */}
                <div className="relative w-full h-[calc(100%-37px)] min-h-[180px]">
                  <Image
                    src={CHAT_PROOF.src}
                    alt={CHAT_PROOF.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-contain p-4 bg-[#080808]/40"
                    quality={95}
                  />
                </div>
              </div>
            </div>
          </RevealOnScroll>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* GLOBAL LIGHTBOX LAYER                                                     */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightboxSrc(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/96 backdrop-blur-none md:backdrop-blur-xl p-4 md:p-8 cursor-pointer"
          >
            {/* Close Lightbox */}
            <button
              onClick={() => setLightboxSrc(null)}
              className="absolute top-6 right-6 z-[110] flex size-12 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/80 hover:border-white/20 hover:text-white transition-all cursor-pointer shadow-lg"
              aria-label="Close Lightbox"
            >
              <X className="size-5" />
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] max-w-[90vw] aspect-auto flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxSrc}
                alt={lightboxAlt}
                width={1200}
                height={800}
                className="object-contain max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl border border-white/8 bg-black/50"
                quality={100}
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
