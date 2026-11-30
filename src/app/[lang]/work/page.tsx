import React from "react";
import type { Metadata } from "next";
import { isValidLocale, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { projects } from "@/data/projects";
import {
  ScrollHero,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { WorkEditorialGallery } from "@/components/WorkEditorialGallery";
import { ChapterHandoff } from "@/components/ChapterHandoff";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const locale: Locale = isValidLocale(params.lang) ? params.lang : "en";
  const dict = getDictionary(locale);

  return {
    title: dict.workPage.metaTitle,
    description: dict.workPage.metaDescription,
    alternates: {
      canonical: `/${locale}/work`,
      languages: {
        en: "/en/work",
        fr: "/fr/work",
      },
    },
    openGraph: {
      title: dict.workPage.metaTitle,
      description: dict.workPage.metaDescription,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export default function WorkPage({ params }: { params: { lang: string } }) {
  if (!isValidLocale(params.lang)) {
    notFound();
  }

  const locale: Locale = params.lang;
  const dict = getDictionary(locale);

  return (
    <>
      <ScrollProgressBar />

      {/* Header */}
      <ScrollHero chapter={dict.chapters.workHeroChapter}>
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-4">
          {dict.workPage.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tightest leading-[1.06] text-white max-w-4xl mb-8">
          {dict.workPage.title}
        </h1>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
          {dict.workPage.subtitle}
        </p>
      </ScrollHero>

      {/* Editorial Grid with Category Filters */}
      <WorkEditorialGallery
        projects={projects}
        locale={locale}
        labels={{
          filters: dict.workPage.filters,
          emptyFilter: dict.workPage.emptyFilter,
          mockupLabel: dict.workPage.mockupLabel,
          viewCaseStudy: dict.workPage.viewCaseStudy,
          featuresLabel: dict.workPage.featuresLabel,
        }}
      />

      {/* Chapter 04 Handoff: Projects -> About */}
      <ChapterHandoff
        chapterLabel={dict.chapters.toAbout.label}
        title={dict.chapters.toAbout.title}
        description={dict.chapters.toAbout.description}
        primaryCtaLabel={dict.chapters.toAbout.cta}
        primaryHref={getLocalizedPath("/about", locale)}
        secondaryCtaLabel={dict.chapters.toContact.cta}
        secondaryHref={getLocalizedPath("/contact", locale)}
      />
    </>
  );
}
