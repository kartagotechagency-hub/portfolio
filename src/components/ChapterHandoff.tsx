"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, ScrollLine } from "@/components/MotionPrimitives";

interface ChapterHandoffProps {
  chapterLabel: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryHref: string;
  secondaryCtaLabel?: string;
  secondaryHref?: string;
}

/**
 * Apple-inspired Bento transition band connecting the 5-chapter site
 * narrative (Home -> Services -> Projects -> About -> Contact).
 */
export function ChapterHandoff({
  chapterLabel,
  title,
  description,
  primaryCtaLabel,
  primaryHref,
  secondaryCtaLabel,
  secondaryHref,
}: ChapterHandoffProps) {
  return (
    <section
      aria-label={chapterLabel}
      className="relative overflow-hidden bg-[#0B1018] text-white py-20 sm:py-24 border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[340px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(130,145,234,0.42) 0%, rgba(11,16,24,0) 70%)",
        }}
      />
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <ScrollLine className="mb-10 !bg-[#8291EA]/40" />
        <FadeIn className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] apple-glass-dark flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-10 p-6 sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#8291EA]/30 bg-[#8291EA]/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#8291EA] mb-4">
              {chapterLabel}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-white mb-3">
              {title}
            </h2>
            <p className="text-white/65 text-base sm:text-lg leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#8291EA] text-[#0B1018] font-medium text-sm tracking-tight hover:bg-[#9aa6f0] transition-colors"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {secondaryCtaLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/25 text-white text-sm font-medium hover:bg-white/[0.08] hover:border-white/50 transition-colors"
              >
                <span>{secondaryCtaLabel}</span>
              </Link>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
