"use client";

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Globe,
  Cpu,
  Bot,
  Layers,
  Workflow,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

interface Deliverable {
  name: string;
  detail: string;
}

export interface ServiceSectionData {
  id: string;
  index: string;
  title: string;
  summary: string;
  businessValue: string;
  deliverables: Deliverable[];
}

interface ServicesScrollStoryProps {
  sections: ServiceSectionData[];
  businessValueLabel: string;
  deliverablesLabel: string;
}

export function ServicesScrollStory({
  sections,
  businessValueLabel,
  deliverablesLabel,
}: ServicesScrollStoryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIdx(idx);
            }
          });
        },
        {
          rootMargin: "-35% 0px -45% 0px",
          threshold: 0.01,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sections.length]);

  const activeSection = sections[activeIdx] ?? sections[0];

  const scrollToSection = (idx: number) => {
    const target = sectionRefs.current[idx];
    if (!target) return;
    target.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section className="relative bg-[#0B1018] text-white border-b border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Scrolling Chapters */}
          <div className="lg:col-span-6 space-y-20 lg:space-y-32">
            {sections.map((section, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={section.id}
                  id={section.id}
                  ref={(el) => {
                    sectionRefs.current[idx] = el;
                  }}
                  className={`scroll-mt-28 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "lg:opacity-45"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono text-[#8291EA] tracking-[0.14em]">
                      {section.index}
                    </span>
                    <span className="h-px w-8 bg-[#8291EA]/50" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/50">
                      {section.title}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-editorial text-white mb-5">
                    {section.title}
                  </h2>

                  <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-7">
                    {section.summary}
                  </p>

                  {/* Business Value */}
                  <div className="p-6 bg-white/[0.03] border border-white/10 mb-8">
                    <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#8291EA] mb-2.5">
                      {businessValueLabel}
                    </h3>
                    <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                      {section.businessValue}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
                      {deliverablesLabel}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/10">
                      {section.deliverables.map((item) => (
                        <div
                          key={item.name}
                          className="border-r border-b border-white/10 p-5 bg-[#111520]/60 hover:bg-[#161B29] transition-colors"
                        >
                          <h4 className="font-display text-base font-medium text-white mb-2">
                            {item.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Interactive System Stage */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="bg-[#111520] border border-white/12 overflow-hidden shadow-2xl">
              {/* Stage Top Telemetry Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0D111A]">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#8291EA] animate-pulse" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/75">
                    KARTAGOTECH // CAPABILITY {activeSection.index}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {sections.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => scrollToSection(idx)}
                      aria-label={`Jump to ${s.title}`}
                      className={`px-2 py-0.5 text-[10px] font-mono transition-colors ${
                        idx === activeIdx
                          ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                          : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {s.index}
                    </button>
                  ))}
                </div>
              </div>

              {/* Morphing Visual Canvas */}
              <div className="relative h-[430px] p-7 flex flex-col justify-between swiss-grid-bg-dark">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    background:
                      "radial-gradient(circle at 70% 30%, rgba(130,145,234,0.22), transparent 65%)",
                  }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection.id}
                    initial={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.985 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.985 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 h-full flex flex-col justify-between"
                  >
                    <ServiceStageVisual section={activeSection} index={activeIdx} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Progress Strip */}
              <div className="px-5 py-3 border-t border-white/10 bg-[#0D111A] flex items-center justify-between text-[11px] font-mono text-white/55">
                <span>
                  {activeSection.index} / 0{sections.length} — {activeSection.title}
                </span>
                <span className="text-[#8291EA] flex items-center gap-1">
                  SYSTEM ARCHITECTURE <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceStageVisual({
  section,
  index,
}: {
  section: ServiceSectionData;
  index: number;
}) {
  const icons = [Globe, Cpu, Bot, Layers, Workflow];
  const Icon = icons[index % icons.length];

  const metricsByIndex = [
    [
      { label: "LIGHTHOUSE", value: "99 / 100" },
      { label: "ROUTING", value: "EN · FR" },
      { label: "LATENCY", value: "< 50 ms" },
    ],
    [
      { label: "ARCHITECTURE", value: "MULTI-TENANT" },
      { label: "UPTIME SLA", value: "99.95%" },
      { label: "APIS", value: "REST · WEBHOOKS" },
    ],
    [
      { label: "GROUNDING", value: "VERIFIED RAG" },
      { label: "GUARDRAILS", value: "STRICT" },
      { label: "RESPONSE", value: "REAL-TIME" },
    ],
    [
      { label: "SOURCE OF TRUTH", value: "UNIFIED" },
      { label: "MIGRATION", value: "ZERO-DOWNTIME" },
      { label: "ADOPTION", value: "PHASED" },
    ],
    [
      { label: "EXECUTION", value: "DETERMINISTIC" },
      { label: "RETRY POLICY", value: "IDEMPOTENT" },
      { label: "AUDIT LOGS", value: "100% TRACED" },
    ],
  ];

  const metrics = metricsByIndex[index % metricsByIndex.length];

  return (
    <>
      {/* Header Badge + Icon */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-block px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] bg-[#8291EA]/15 text-[#8291EA] border border-[#8291EA]/30 mb-3">
            MODULE {section.index}
          </span>
          <h3 className="font-display text-2xl font-medium text-white">
            {section.title}
          </h3>
        </div>
        <div className="w-11 h-11 border border-[#8291EA]/40 bg-[#8291EA]/10 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-[#8291EA]" strokeWidth={1.75} />
        </div>
      </div>

      {/* Live Deliverable Nodes */}
      <div className="grid grid-cols-2 gap-3 my-5">
        {section.deliverables.map((d, i) => (
          <div
            key={d.name}
            className="p-3.5 bg-[#0B1018]/90 border border-white/10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono text-[#8291EA]">
                0{i + 1}
              </span>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#8291EA]/80" />
            </div>
            <p className="text-xs font-medium text-white/90 leading-snug">
              {d.name}
            </p>
          </div>
        ))}
      </div>

      {/* Telemetry Strip */}
      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
        {metrics.map((m) => (
          <div key={m.label}>
            <p className="text-[9px] font-mono uppercase tracking-[0.12em] text-white/45 mb-0.5">
              {m.label}
            </p>
            <p className="text-xs font-mono text-white/90">{m.value}</p>
          </div>
        ))}
      </div>
    </>
  );
}
