import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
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
      <ScrollHero>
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

      {/* Subtle Free Tool Callout */}
      <section className="apple-glass-canvas py-10 sm:py-12 border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-[24px] apple-glass p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="inline-flex items-center rounded-full apple-glass-pill px-3 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#245BDB] mb-2">
                {dict.kartagoDocPage.eyebrow}
              </span>
              <p className="font-display text-lg sm:text-xl font-medium text-[#111318]">
                KartagoDoc AI — {dict.kartagoDocPage.title}
              </p>
            </div>
            <Link
              href={getLocalizedPath("/kartagodoc", locale)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#111318] text-white text-xs sm:text-sm font-medium hover:bg-[#245BDB] transition-colors shrink-0 w-full sm:w-auto"
            >
              <span>{locale === "fr" ? "Télécharger gratuitement" : "Get it free"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Handoff: Projects -> About */}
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
