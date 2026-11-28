"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getLocalizedPath } from "@/lib/i18n";
import type { ProjectEntry } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { FadeIn, ScrollParallax } from "@/components/MotionPrimitives";

interface WorkScrollStoryProps {
  projects: ProjectEntry[];
  locale: Locale;
  labels: {
    mockupLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    featuresLabel: string;
    viewCaseStudy: string;
  };
}

export function WorkScrollStory({
  projects,
  locale,
  labels,
}: WorkScrollStoryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, idx) => {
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
          rootMargin: "-30% 0px -45% 0px",
          threshold: 0.01,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [projects.length]);

  const activeProject = projects[activeIdx] ?? projects[0];

  const scrollToProject = (idx: number) => {
    const target = itemRefs.current[idx];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative bg-[#0B1018] text-white py-14 sm:py-20 border-b border-white/10">
      {/* Sticky Chapter Rail */}
      <div className="sticky top-20 z-30 bg-[#0B1018]/90 backdrop-blur-md border-b border-white/10 mb-12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#8291EA] shrink-0" />
            <span className="text-[11px] font-mono text-[#8291EA] shrink-0">
              {activeProject.index} / 0{projects.length}
            </span>
            <span className="text-xs font-mono text-white/75 truncate">
              {activeProject.title[locale]}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            {projects.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => scrollToProject(idx)}
                aria-label={`Jump to ${p.title[locale]}`}
                className={`px-2 py-0.5 text-[10px] font-mono transition-colors ${
                  idx === activeIdx
                    ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                    : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                }`}
              >
                {p.index}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project Showcase Stack */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-28">
        {projects.map((project, idx) => {
          const isActive = idx === activeIdx;
          return (
            <FadeIn key={project.slug} delay={0.04}>
              <article
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className={`border p-6 sm:p-10 lg:p-12 transition-all duration-500 ${
                  isActive
                    ? "bg-[#111520] border-[#8291EA]/40 shadow-[0_0_60px_-20px_rgba(130,145,234,0.28)]"
                    : "bg-[#111520]/65 border-white/10"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Visual with scroll parallax */}
                  <div
                    className={`lg:col-span-7 ${
                      idx % 2 !== 0 ? "lg:order-2" : ""
                    }`}
                  >
                    <ScrollParallax offset={22}>
                      <Link
                        href={getLocalizedPath(`/work/${project.slug}`, locale)}
                        className="block"
                        aria-label={`${labels.viewCaseStudy}: ${project.title[locale]}`}
                      >
                        <ProjectVisual
                          type={project.visualType}
                          mockupLabel={labels.mockupLabel}
                          className="border-white/15"
                        />
                      </Link>
                    </ScrollParallax>
                  </div>

                  {/* Metadata, Problem, Solution, Features, Stack */}
                  <div
                    className={`lg:col-span-5 ${
                      idx % 2 !== 0 ? "lg:order-1" : ""
                    } flex flex-col justify-between h-full`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 mb-5">
                        <span className="text-xs font-mono text-[#8291EA]">
                          PROJECT {project.index}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-white/55">
                          {project.category[locale]}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white mb-4">
                        <Link
                          href={getLocalizedPath(
                            `/work/${project.slug}`,
                            locale
                          )}
                          className="hover:text-[#8291EA] transition-colors"
                        >
                          {project.title[locale]}
                        </Link>
                      </h2>

                      <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-5">
                        {project.shortDescription[locale]}
                      </p>

                      {/* Problem */}
                      <div className="mb-4">
                        <h3 className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8291EA] mb-1">
                          {labels.challengeLabel}
                        </h3>
                        <p className="text-sm text-white/60 leading-relaxed">
                          {project.challenge[locale]}
                        </p>
                      </div>

                      {/* Solution */}
                      <div className="mb-6">
                        <h3 className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8291EA] mb-1">
                          {labels.solutionLabel}
                        </h3>
                        <p className="text-sm text-white/85 leading-relaxed">
                          {project.solution[locale]}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="mb-6">
                        <h3 className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/85 mb-2.5">
                          {labels.featuresLabel}
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                          {project.features[locale].map((feature) => (
                            <li
                              key={feature}
                              className="text-sm text-white/65 flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 bg-[#8291EA] mt-2 shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technology Stack */}
                      <div className="flex flex-wrap gap-2 mb-7">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-mono bg-white/5 border border-white/10 text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-white/55">
                        {project.status[locale]}
                      </span>
                      <Link
                        href={getLocalizedPath(`/work/${project.slug}`, locale)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8291EA] text-[#0B1018] text-xs font-medium tracking-wide hover:bg-[#9aa6f0] transition-colors"
                      >
                        <span>{labels.viewCaseStudy}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
