import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { isValidLocale, getLocalizedPath, locales, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { projects, getProjectBySlug } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import {
  FadeIn,
  ScrollHero,
  ScrollParallax,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    projects.map((project) => ({
      lang,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}): Promise<Metadata> {
  const locale: Locale = isValidLocale(params.lang) ? params.lang : "en";
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return { title: "Project Not Found — KartagoTech Agency" };
  }

  return {
    title: `${project.title[locale]} — KartagoTech Agency`,
    description: project.shortDescription[locale],
    alternates: {
      canonical: `/${locale}/work/${project.slug}`,
      languages: {
        en: `/en/work/${project.slug}`,
        fr: `/fr/work/${project.slug}`,
      },
    },
    openGraph: {
      title: `${project.title[locale]} — KartagoTech Agency`,
      description: project.shortDescription[locale],
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export default function CaseStudyPage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  if (!isValidLocale(params.lang)) {
    notFound();
  }

  const locale: Locale = params.lang;
  const dict = getDictionary(locale);
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  // Related projects: prioritize same filterCategory, excluding current project
  const others = projects.filter((p) => p.slug !== project.slug);
  const sameCategory = others.filter(
    (p) => p.filterCategory === project.filterCategory
  );
  const fallback = others.filter(
    (p) => p.filterCategory !== project.filterCategory
  );
  const relatedProjects = [...sameCategory, ...fallback].slice(0, 2);

  return (
    <>
      <ScrollProgressBar />

      {/* 01 — Project Introduction */}
      <ScrollHero className="pt-12 pb-16 sm:pt-16 sm:pb-24">
        <Link
          href={getLocalizedPath("/work", locale)}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-white/65 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{dict.workPage.backToWork}</span>
        </Link>

        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-3">
          {dict.workPage.introLabel}
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-5">
          <span className="text-xs font-mono text-[#8291EA]">
            PROJECT {project.index}
          </span>
          <span className="text-xs font-mono uppercase tracking-[0.12em] text-white/60">
            / {project.category[locale]}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tightest leading-[1.06] text-white max-w-4xl mb-8">
          {project.title[locale]}
        </h1>

        <p className="text-lg sm:text-xl text-white/75 leading-relaxed max-w-3xl mb-10">
          {project.shortDescription[locale]}
        </p>

        {/* Metadata strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/15">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/55 mb-1">
              {dict.workPage.statusLabel}
            </p>
            <p className="text-sm font-medium text-white">
              {project.status[locale]}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/55 mb-2">
              {dict.workPage.stackLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.06] border border-white/15 text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </ScrollHero>

      {/* 02 & 03 — Business Challenge & Our Approach & Solution */}
      <section className="py-16 sm:py-24 bg-[#F5F5F7] border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <FadeIn className="lg:col-span-6 rounded-[26px] p-8 sm:p-10 bg-white border border-black/[0.07] shadow-[0_10px_30px_-16px_rgba(11,16,24,0.08)]">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-4">
              {dict.workPage.challengeLabel}
            </h2>
            <p className="text-base sm:text-lg text-[#111318] leading-relaxed">
              {project.challenge[locale]}
            </p>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="lg:col-span-6 rounded-[26px] p-8 sm:p-10 bg-[#0B1018] text-white border border-white/10 shadow-[0_20px_48px_-20px_rgba(11,16,24,0.45)]"
          >
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-4">
              {dict.workPage.solutionLabel}
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {project.solution[locale]}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 04 — Product Interface & Visual Walkthrough */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeIn className="mb-8">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-2">
              {dict.workPage.walkthroughLabel}
            </h2>
            <p className="text-xs font-mono text-[#6E6E73] flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#8291EA] animate-pulse" />
              {dict.workPage.walkthroughInteractiveHint}
            </p>
          </FadeIn>

          <ScrollParallax offset={18}>
            <ProjectVisual
              type={project.visualType}
              mockupLabel={dict.workPage.mockupLabel}
              interactive={true}
              interactiveHint={dict.workPage.walkthroughInteractiveHint}
            />
          </ScrollParallax>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.architectureHighlights[locale].map((item, i) => (
              <FadeIn
                key={item}
                delay={i * 0.04}
                className="rounded-2xl p-6 bg-[#F5F5F7] border border-black/[0.06] flex items-start gap-4"
              >
                <span className="inline-flex items-center justify-center rounded-full bg-[#245BDB]/10 text-[#245BDB] px-2.5 py-0.5 text-xs font-mono shrink-0 mt-0.5">
                  0{i + 1}
                </span>
                <p className="text-sm sm:text-base text-[#111318]/85 leading-relaxed">
                  {item}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 05 & 06 — Main Features & Technology Stack */}
      <section className="py-16 sm:py-24 bg-[#F5F5F7] border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <FadeIn className="lg:col-span-7 rounded-[26px] bg-white border border-black/[0.07] p-8 shadow-[0_10px_30px_-16px_rgba(11,16,24,0.08)]">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-6">
              {dict.workPage.capabilitiesLabel}
            </h2>
            <ul className="divide-y divide-black/[0.08]">
              {project.features[locale].map((feature, i) => (
                <li
                  key={feature}
                  className="py-4 flex items-start sm:items-center justify-between gap-4 text-sm sm:text-base text-[#111318]"
                >
                  <span>{feature}</span>
                  <span className="text-xs font-mono text-[#245BDB]">
                    0{i + 1}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="lg:col-span-5 rounded-[26px] bg-white border border-black/[0.07] p-8 flex flex-col justify-between shadow-[0_10px_30px_-16px_rgba(11,16,24,0.08)]"
          >
            <div>
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-6">
                {dict.workPage.stackLabel}
              </h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#F5F5F7] border border-black/[0.07] text-[#111318]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href={getLocalizedPath("/contact", locale)}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#0B1018] text-white font-medium text-sm tracking-tight hover:bg-[#245BDB] transition-colors"
            >
              <span>{dict.workPage.inquireSimilar}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 07 — Related Projects */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB]">
              {dict.workPage.relatedProjectsLabel}
            </h2>
            <Link
              href={getLocalizedPath("/work", locale)}
              className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E6E73] hover:text-[#111318] transition-colors"
            >
              {dict.workPage.backToWork}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((rel) => (
              <article
                key={rel.slug}
                className="rounded-[28px] border border-black/[0.07] bg-[#F5F5F7] p-6 sm:p-8 flex flex-col justify-between hover:bg-white hover:border-black/[0.14] hover:shadow-[0_18px_45px_-18px_rgba(11,16,24,0.12)] transition-all"
              >
                <div>
                  <Link
                    href={getLocalizedPath(`/work/${rel.slug}`, locale)}
                    className="block mb-6"
                  >
                    <ProjectVisual
                      type={rel.visualType}
                      mockupLabel={dict.workPage.mockupLabel}
                    />
                  </Link>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-mono text-[#245BDB]">
                      PROJECT {rel.index}
                    </span>
                    <span className="text-[11px] font-mono uppercase text-[#6E6E73]">
                      {rel.category[locale]}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#111318] mb-3">
                    <Link
                      href={getLocalizedPath(`/work/${rel.slug}`, locale)}
                      className="hover:text-[#245BDB] transition-colors"
                    >
                      {rel.title[locale]}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed mb-6">
                    {rel.shortDescription[locale]}
                  </p>
                </div>

                <Link
                  href={getLocalizedPath(`/work/${rel.slug}`, locale)}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#111318] hover:text-[#245BDB] transition-colors"
                >
                  <span>{dict.workPage.viewCaseStudy}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="py-16 sm:py-20 bg-[#0B1018] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-2">
              {dict.workPage.nextProjectLabel}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
              {nextProject.title[locale]}
            </h3>
          </div>
          <Link
            href={getLocalizedPath(`/work/${nextProject.slug}`, locale)}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#8291EA] text-[#0B1018] font-medium text-sm hover:bg-[#9aa6f0] transition-colors shrink-0"
          >
            <span>{dict.workPage.viewCaseStudy}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
