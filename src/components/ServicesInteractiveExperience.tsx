"use client";

import React, { useEffect, useState } from "react";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getLocalizedPath } from "@/lib/i18n";
import { ServiceDemonstration } from "@/components/ServiceDemonstrations";

export interface InteractiveServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  problem: string;
  businessValue: string;
  deliverables: Array<{
    name: string;
    detail: string;
  }>;
  ctaLabel: string;
}

interface ServicesInteractiveExperienceProps {
  locale: Locale;
  sections: InteractiveServiceItem[];
  labels: {
    problemLabel: string;
    solutionLabel: string;
    deliverablesLabel: string;
    demoLabel: string;
  };
}

export function ServicesInteractiveExperience({
  locale,
  sections,
  labels,
}: ServicesInteractiveExperienceProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();

  // Sync with URL hash if user lands on /services#custom-software
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && sections.some((s) => s.id === hash)) {
        setActiveId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [sections]);

  const activeService =
    sections.find((s) => s.id === activeId) ?? sections[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <section className="relative overflow-hidden apple-glass-canvas text-[#111318] border-b border-black/[0.08] py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-1/4 w-[760px] h-[460px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(130,145,234,0.32) 0%, rgba(238,241,248,0) 70%)",
        }}
      />
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Five Selectable Services Bento Rail */}
        <div
          role="tablist"
          aria-label="Services selector"
          className="lg:col-span-4 lg:sticky lg:top-24 rounded-[26px] apple-glass p-2.5 space-y-1.5"
        >
          {sections.map((service) => {
            const isActive = service.id === activeService.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                id={`service-tab-${service.id}`}
                aria-selected={isActive}
                aria-controls="service-panel"
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => {
                  const i = sections.findIndex((x) => x.id === service.id);
                  const next =
                    e.key === "ArrowDown" || e.key === "ArrowRight" ? sections[(i + 1) % sections.length]
                    : e.key === "ArrowUp" || e.key === "ArrowLeft" ? sections[(i - 1 + sections.length) % sections.length]
                    : null;
                  if (next) {
                    e.preventDefault();
                    handleSelect(next.id);
                    document.getElementById(`service-tab-${next.id}`)?.focus();
                  }
                }}
                onClick={() => handleSelect(service.id)}
                className={`relative w-full text-left p-4 sm:p-5 rounded-2xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                  isActive
                    ? "bg-[#0B1018] text-white shadow-sm"
                    : "bg-transparent text-[#111318] hover:bg-[#F5F5F7]"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-[11px] font-mono ${
                      isActive ? "text-[#8291EA]" : "text-[#6E6E73]"
                    }`}
                  >
                    {service.index}
                  </span>
                  {isActive && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#8291EA]" />
                  )}
                </div>
                <span className="block font-display text-base sm:text-lg font-medium leading-snug">
                  {service.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Large Realistic Product Visualization + Bento Context */}
        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${activeService.id}`}
          className="lg:col-span-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10, scale: 0.99 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -6 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Primary Visual Demonstration */}
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="inline-flex items-center rounded-full bg-white border border-black/[0.08] px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
                    {labels.demoLabel}
                  </span>
                  <span className="text-[11px] font-mono text-[#245BDB]">
                    {activeService.index} / 0{sections.length}
                  </span>
                </div>
                <ServiceDemonstration
                  serviceId={activeService.id}
                  locale={locale}
                />
              </div>

              {/* Service Title & Summary */}
              <div className="pt-2">
                <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-editorial text-[#111318] mb-3">
                  {activeService.title}
                </h2>
                <p className="text-base text-[#6E6E73] leading-relaxed max-w-2xl">
                  {activeService.summary}
                </p>
              </div>

              {/* Concise Business Problem vs Solution Bento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[22px] p-6 apple-glass">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E6E73] mb-2">
                    {labels.problemLabel}
                  </h3>
                  <p className="text-sm text-[#4A5870] leading-relaxed">
                    {activeService.problem}
                  </p>
                </div>
                <div className="rounded-[22px] p-6 bg-[#0B1018] text-white border border-white/10 shadow-[0_16px_36px_-18px_rgba(11,16,24,0.4)]">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA] mb-2">
                    {labels.solutionLabel}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {activeService.businessValue}
                  </p>
                </div>
              </div>

              {/* Scannable Capabilities & Deliverables Bento */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#6E6E73] mb-3 px-1">
                  {labels.deliverablesLabel}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl apple-glass p-5"
                    >
                      <h4 className="font-display text-sm sm:text-base font-medium text-[#111318] mb-1">
                        {item.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Pill CTA */}
              <div className="pt-1">
                <Link
                  href={getLocalizedPath("/contact", locale)}
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#111318] text-white text-sm font-medium tracking-tight hover:bg-[#245BDB] transition-colors"
                >
                  <span>{activeService.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
