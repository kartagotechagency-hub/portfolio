"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const shouldReduceMotion = useReducedMotion();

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
    <section className="bg-[#F7F6F2] text-[#111318] border-b border-[#111318]/12 py-14 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Interactive 5-Service Selector */}
        <div
          role="tablist"
          aria-label="Services selector"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#111318]/15 mb-12 bg-white"
        >
          {sections.map((service) => {
            const isActive = service.id === activeService.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(service.id)}
                className={`relative text-left p-5 border-r border-b border-[#111318]/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                  isActive
                    ? "bg-[#0B1018] text-white"
                    : "bg-white text-[#111318] hover:bg-[#F5F5F2]"
                }`}
              >
                <span
                  className={`block text-[11px] font-mono mb-2 ${
                    isActive ? "text-[#8291EA]" : "text-[#777777]"
                  }`}
                >
                  {service.index}
                </span>
                <span className="block font-display text-sm sm:text-base font-medium leading-snug">
                  {service.title}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="service-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#8291EA]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Presentation Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -8 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left: Problem, Solution, Capabilities, CTA */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-mono text-[#245BDB]">
                    {activeService.index}
                  </span>
                  <span className="h-px w-8 bg-[#111318]/20" />
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777]">
                    {activeService.title}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-editorial text-[#111318] mb-4">
                  {activeService.title}
                </h2>
                <p className="text-base sm:text-lg text-[#4A5870] leading-relaxed">
                  {activeService.summary}
                </p>
              </div>

              {/* Business Problem vs KartagoTech Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-white border border-[#111318]/12">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777] mb-2">
                    {labels.problemLabel}
                  </h3>
                  <p className="text-sm text-[#4A5870] leading-relaxed">
                    {activeService.problem}
                  </p>
                </div>
                <div className="p-5 bg-[#0B1018] text-white border border-[#0B1018]">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA] mb-2">
                    {labels.solutionLabel}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {activeService.businessValue}
                  </p>
                </div>
              </div>

              {/* Concrete Capabilities & Deliverables */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] mb-4">
                  {labels.deliverablesLabel}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#111318]/12 bg-white">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item.name}
                      className="border-r border-b border-[#111318]/12 p-5"
                    >
                      <h4 className="font-display text-base font-medium text-[#111318] mb-1.5">
                        {item.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Relevant CTA */}
              <div className="pt-2">
                <Link
                  href={getLocalizedPath("/contact", locale)}
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[#111318] text-white text-sm font-medium tracking-wide hover:bg-[#245BDB] transition-colors"
                >
                  <span>{activeService.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Realistic Visual Demonstration */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777]">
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
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
