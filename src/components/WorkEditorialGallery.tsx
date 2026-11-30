"use client";

import React, { useMemo, useState } from "react";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getLocalizedPath } from "@/lib/i18n";
import type { ProjectEntry, ProjectFilterCategory } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ScrollParallax } from "@/components/MotionPrimitives";

type FilterKey = "all" | ProjectFilterCategory;

interface WorkEditorialGalleryProps {
  projects: ProjectEntry[];
  locale: Locale;
  labels: {
    filters: Record<FilterKey, string>;
    emptyFilter: string;
    mockupLabel: string;
    viewCaseStudy: string;
    featuresLabel: string;
  };
}

export function WorkEditorialGallery({
  projects,
  locale,
  labels,
}: WorkEditorialGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();

  const filterKeys: FilterKey[] = [
    "all",
    "software",
    "ai",
    "automation",
    "web",
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter, projects]);

  return (
    <section className="bg-[#F7F6F2] text-[#111318] py-14 sm:py-20 border-b border-[#111318]/12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Project category filters"
          className="flex flex-wrap items-center gap-2 pb-10 mb-12 border-b border-[#111318]/12"
        >
          {filterKeys.map((key) => {
            const isActive = activeFilter === key;
            const count =
              key === "all"
                ? projects.length
                : projects.filter((p) => p.filterCategory === key).length;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                id={`work-tab-${key}`}
                aria-selected={isActive}
                aria-controls="work-panel"
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => {
                  const i = filterKeys.indexOf(key);
                  const next =
                    e.key === "ArrowRight" ? filterKeys[(i + 1) % filterKeys.length]
                    : e.key === "ArrowLeft" ? filterKeys[(i - 1 + filterKeys.length) % filterKeys.length]
                    : null;
                  if (next) {
                    e.preventDefault();
                    setActiveFilter(next);
                    document.getElementById(`work-tab-${next}`)?.focus();
                  }
                }}
                onClick={() => setActiveFilter(key)}
                className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.1em] border transition-colors flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                  isActive
                    ? "bg-[#0B1018] text-white border-[#0B1018]"
                    : "bg-white text-[#4A5870] border-[#111318]/15 hover:border-[#111318] hover:text-[#111318]"
                }`}
              >
                <span>{labels.filters[key]}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? "text-[#8291EA]" : "text-[#5F6675]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Grid with Varied Visual Proportions */}
        {filteredProjects.length === 0 ? (
          <p className="text-base text-[#5F6675] py-16 text-center">
            {labels.emptyFilter}
          </p>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              id="work-panel"
              role="tabpanel"
              aria-labelledby={`work-tab-${activeFilter}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
            >
              {filteredProjects.map((project, idx) => {
                // Deterministic 12-col rhythm that never orphans a card:
                // full-width lead, then 7+5, 5+7 pairs; a trailing single card is full-width.
                const n = filteredProjects.length;
                const rhythm = [12, 7, 5, 12, 5, 7];
                let span = rhythm[idx % rhythm.length];
                const isLast = idx === n - 1;
                const prevSpan = idx > 0 ? rhythm[(idx - 1) % rhythm.length] : 12;
                // A card left alone on its row (last card after a full row, or after an
                // unpaired half) expands to full width.
                if (isLast && (span === 7 || span === 5) && (prevSpan === 12 || idx === 0)) {
                  span = 12;
                }
                const isLead = span === 12;
                const colSpan =
                  span === 12 ? "lg:col-span-12" : span === 7 ? "lg:col-span-7" : "lg:col-span-5";

                return (
                  <article
                    key={project.slug}
                    className={`${colSpan} bg-white border border-[#111318]/12 hover:border-[#245BDB]/60 transition-colors p-5 sm:p-7 lg:p-8 flex flex-col justify-between group`}
                  >
                    {isLead ? (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <div
                          className={`lg:col-span-8 ${
                            idx % 2 !== 0 ? "lg:order-2" : ""
                          }`}
                        >
                          <ScrollParallax offset={12}>
                            <Link
                              href={getLocalizedPath(
                                `/work/${project.slug}`,
                                locale
                              )}
                              className="block"
                              aria-label={`${labels.viewCaseStudy}: ${project.title[locale]}`}
                            >
                              <ProjectVisual
                                type={project.visualType}
                                mockupLabel={labels.mockupLabel}
                              />
                            </Link>
                          </ScrollParallax>
                        </div>

                        <div
                          className={`lg:col-span-4 ${
                            idx % 2 !== 0 ? "lg:order-1" : ""
                          } flex flex-col justify-between`}
                        >
                          <ProjectCardMeta
                            project={project}
                            locale={locale}
                            labels={labels}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col justify-between h-full space-y-6">
                        <Link
                          href={getLocalizedPath(
                            `/work/${project.slug}`,
                            locale
                          )}
                          className="block"
                          aria-label={`${labels.viewCaseStudy}: ${project.title[locale]}`}
                        >
                          <ProjectVisual
                            type={project.visualType}
                            mockupLabel={labels.mockupLabel}
                          />
                        </Link>
                        <ProjectCardMeta
                          project={project}
                          locale={locale}
                          labels={labels}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}

function ProjectCardMeta({
  project,
  locale,
  labels,
}: {
  project: ProjectEntry;
  locale: Locale;
  labels: {
    viewCaseStudy: string;
    featuresLabel: string;
  };
}) {
  return (
    <div className="flex flex-col justify-between flex-1">
      <div>
        <div className="flex items-center justify-between gap-4 border-b border-[#111318]/10 pb-3.5 mb-4">
          <span className="text-xs font-mono text-[#245BDB]">
            PROJECT {project.index}
          </span>
          <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5F6675]">
            {project.category[locale]}
          </span>
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-3">
          <Link
            href={getLocalizedPath(`/work/${project.slug}`, locale)}
            className="hover:text-[#245BDB] transition-colors"
          >
            {project.title[locale]}
          </Link>
        </h2>

        <p className="text-sm text-[#4A5870] leading-relaxed mb-5 line-clamp-2">
          {project.shortDescription[locale]}
        </p>

        {/* Top core technologies (full stack in case study) */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono uppercase tracking-[0.1em] px-2.5 py-1 border border-[#111318]/12 text-[#4A5870] bg-[#F7F6F2]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#111318]/10 flex items-center justify-end">
        <Link
          href={getLocalizedPath(`/work/${project.slug}`, locale)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1018] text-white text-xs font-medium tracking-wide hover:bg-[#245BDB] transition-colors"
        >
          <span>{labels.viewCaseStudy}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
