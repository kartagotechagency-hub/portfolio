"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { ScrollLine } from "@/components/MotionPrimitives";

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
 * Editorial "Next Chapter" transition band connecting the 5-chapter site
 * narrative (Home -> Services -> Projects -> About -> Contact) while keeping
 * direct navigation and normal page flow intact.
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
      className="bg-[#0B1018] text-white py-20 sm:py-24 border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <ScrollLine className="mb-10 !bg-[#8291EA]/60" />
        <FadeIn className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 border border-white/12 bg-[#111520]/80 p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8291EA] mb-3">
              {chapterLabel}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-white mb-3">
              {title}
            </h2>
            <p className="text-white/65 text-base sm:text-lg leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#8291EA] text-[#0B1018] font-medium text-sm tracking-wide hover:bg-[#6e7fe3] transition-colors"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {secondaryCtaLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-white/25 text-white text-sm font-medium hover:border-white transition-colors"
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
