"use client";

import React, { useRef } from "react";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function FadeIn({
  children,
  delay = 0,
  className = "",
  yOffset = 18,
}: FadeInProps) {
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hairline periwinkle progress bar pinned beneath the 64px frosted navbar.
 */
export function ScrollProgressBar() {
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-16 left-0 right-0 h-[2px] bg-[#245BDB] z-[190] pointer-events-none"
    />
  );
}

/**
 * Dark obsidian Apple-keynote hero header with scroll-linked depth and restraint.
 */
export function ScrollHero({
  children,
  className = "",
  chapter,
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  chapter?: string;
  variant?: "default" | "screen" | "pullback" | "finale";
}) {
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.55]);
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    variant === "screen" ? [1, 1.02] : variant === "pullback" ? [1.03, 0.98] : [1, 0.97]
  );

  const bgImage =
    variant === "screen"
      ? "/assets/images/scene-3-transformation.jpg"
      : variant === "pullback"
      ? "/assets/images/about-office.jpg"
      : variant === "finale"
      ? "/assets/images/finale-bg.jpg"
      : null;

  return (
    <section
      ref={containerRef}
      className={`relative overflow-hidden bg-[#0B1018] text-white border-b border-white/10 py-24 sm:py-32 ${className}`}
    >
      {/* Subtle atmospheric chapter backdrop */}
      {bgImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.14] mix-blend-luminosity"
          style={{ backgroundImage: `url('${bgImage}')` }}
        />
      )}

      {/* Vignette for crisp Apple-style legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,16,24,0.72) 0%, rgba(11,16,24,0.90) 70%, rgba(11,16,24,1) 100%)",
        }}
      />

      {/* Restrained ambient studio light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(130,145,234,0.42) 0%, rgba(11,16,24,0) 72%)",
        }}
      />

      {/* Rounded Apple display frame motif for Services */}
      {variant === "screen" && (
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-4 sm:inset-6 rounded-[28px] border border-[#8291EA]/25"
        />
      )}

      {shouldReduceMotion ? (
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          {chapter && (
            <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70 mb-5">
              {chapter}
            </p>
          )}
          {children}
        </div>
      ) : (
        <motion.div
          style={{ y, opacity, scale }}
          className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {chapter && (
              <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70 mb-5">
                {chapter}
              </p>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

/**
 * Scroll-scrubbed parallax & subtle scale wrapper for showcase cards and hardware frames.
 */
export function ScrollParallax({
  children,
  className = "",
  offset = 24,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const scale = useTransform(scrollYProgress, [0, 0.35, 1], [0.975, 1, 1]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, scale }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated hairline rule that draws across on scroll.
 */
export function ScrollLine({ className = "" }: { className?: string }) {
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();

  if (shouldReduceMotion) {
    return <div className={`h-px w-full bg-[#111318]/12 ${className}`} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "0% 50%" }}
      className={`h-px w-full bg-[#111318]/15 ${className}`}
    />
  );
}
