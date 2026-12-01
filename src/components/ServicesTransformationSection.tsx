"use client";

import React, { useRef } from "react";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, FileSpreadsheet, Layers, Unlink2, Workflow } from "lucide-react";

interface ServicesTransformationSectionProps {
  data: {
    eyebrow: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    beforeTitle: string;
    beforeItems: string[];
    afterLabel: string;
    afterTitle: string;
    afterItems: string[];
    convergenceLabel: string;
  };
  monoLabels?: {
    beforeLeft: string;
    beforeRight: string;
    afterLeft: string;
    afterRight: string;
  };
}

/**
 * Scroll-linked transition section ("From Manual to Intelligent") bridging
 * the interactive service showcase and the project inquiry CTA.
 */
export function ServicesTransformationSection({
  data,
  monoLabels = {
    beforeLeft: "SILOED_TOOLS",
    beforeRight: "MANUAL_SYNC",
    afterLeft: "CONNECTED_SYSTEM",
    afterRight: "REALTIME_FLOW",
  },
}: ServicesTransformationSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], [-18, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const beforeOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [0.95, 0.78, 0.65]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      ref={containerRef}
      className="bg-[#0B1018] text-white py-20 sm:py-28 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-3">
            {data.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.08] text-white mb-5">
            {data.title}
          </h2>
          <p className="text-base sm:text-lg text-white/65 leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* Before -> Convergence -> After */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-stretch">
          {/* Left: Manual / Disconnected */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { x: leftX, opacity: beforeOpacity }
            }
            className="lg:col-span-5 rounded-[26px] bg-[#121722] border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/45">
                  {data.beforeLabel}
                </span>
                <Unlink2 className="w-4 h-4 text-white/40" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-medium text-white/85 mb-6">
                {data.beforeTitle}
              </h3>

              <ul className="space-y-3">
                {data.beforeItems.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl p-3.5 bg-[#0B1018]/75 border border-white/[0.08] text-sm text-white/60"
                  >
                    {idx % 2 === 0 ? (
                      <FileSpreadsheet className="w-4 h-4 text-white/35 shrink-0 mt-0.5" />
                    ) : (
                      <Layers className="w-4 h-4 text-white/35 shrink-0 mt-0.5" />
                    )}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/35">
              <span>{monoLabels.beforeLeft}</span>
              <span>{monoLabels.beforeRight}</span>
            </div>
          </motion.div>

          {/* Center: Scroll-Linked Convergence Bridge */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center gap-3 py-4 lg:py-0">
            <div className="hidden lg:flex flex-col items-center gap-3 w-full">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#8291EA] text-center">
                {data.convergenceLabel}
              </span>
              <div className="relative w-full h-[2px] bg-white/10 overflow-hidden">
                <motion.div
                  style={shouldReduceMotion ? { scaleX: 1 } : { scaleX: lineScale }}
                  className="origin-left h-full w-full bg-[#8291EA]"
                />
              </div>
              <div className="w-9 h-9 rounded-full border border-[#8291EA]/50 bg-[#141B29] flex items-center justify-center text-[#8291EA]">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <div className="flex lg:hidden items-center gap-3 w-full">
              <div className="flex-1 h-[2px] bg-white/10 overflow-hidden">
                <motion.div
                  style={shouldReduceMotion ? { scaleX: 1 } : { scaleX: lineScale }}
                  className="origin-left h-full w-full bg-[#8291EA]"
                />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8291EA] shrink-0">
                {data.convergenceLabel}
              </span>
              <div className="flex-1 h-[2px] bg-white/10 overflow-hidden">
                <motion.div
                  style={shouldReduceMotion ? { scaleX: 1 } : { scaleX: lineScale }}
                  className="origin-left h-full w-full bg-[#8291EA]"
                />
              </div>
            </div>
          </div>

          {/* Right: Connected Digital Workflow */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: rightX }}
            className="lg:col-span-5 rounded-[26px] bg-[#141B29] border border-[#8291EA]/40 p-6 sm:p-8 flex flex-col justify-between shadow-[0_24px_60px_-24px_rgba(130,145,234,0.22)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA]">
                  {data.afterLabel}
                </span>
                <Workflow className="w-4 h-4 text-[#8291EA]" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-medium text-white mb-6">
                {data.afterTitle}
              </h3>

              <ul className="space-y-3">
                {data.afterItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl p-3.5 bg-[#0B1018] border border-[#8291EA]/25 text-sm text-white/90"
                  >
                    <Check className="w-4 h-4 text-[#8291EA] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#8291EA]">
              <span>{monoLabels.afterLeft}</span>
              <span>{monoLabels.afterRight}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
