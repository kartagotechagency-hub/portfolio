import React from "react";
import type { Metadata } from "next";
import { isValidLocale, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import {
  ScrollHero,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { ServicesInteractiveExperience } from "@/components/ServicesInteractiveExperience";
import { ServicesTransformationSection } from "@/components/ServicesTransformationSection";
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
    title: dict.servicesPage.metaTitle,
    description: dict.servicesPage.metaDescription,
    alternates: {
      canonical: `/${locale}/services`,
      languages: {
        en: "/en/services",
        fr: "/fr/services",
      },
    },
    openGraph: {
      title: dict.servicesPage.metaTitle,
      description: dict.servicesPage.metaDescription,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export default function ServicesPage({ params }: { params: { lang: string } }) {
  if (!isValidLocale(params.lang)) {
    notFound();
  }

  const locale: Locale = params.lang;
  const dict = getDictionary(locale);

  return (
    <>
      <ScrollProgressBar />

      {/* Page Header — Through the Screen */}
      <ScrollHero variant="screen" chapter={dict.chapters.servicesHeroChapter}>
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-4">
          {dict.servicesPage.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tightest leading-[1.06] text-white max-w-4xl mb-8">
          {dict.servicesPage.title}
        </h1>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
          {dict.servicesPage.subtitle}
        </p>
      </ScrollHero>

      {/* Interactive 5-Service Selector & Visual Demonstrations */}
      <ServicesInteractiveExperience
        locale={locale}
        sections={dict.servicesPage.sections}
        labels={{
          problemLabel: dict.servicesPage.problemLabel,
          solutionLabel: dict.servicesPage.solutionLabel,
          deliverablesLabel: dict.servicesPage.deliverablesLabel,
          demoLabel: dict.servicesPage.demoLabel,
        }}
      />

      {/* Transition Bridge: From Manual to Intelligent */}
      <ServicesTransformationSection
        data={dict.servicesPage.transformationBridge}
        monoLabels={
          locale === "fr"
            ? {
                beforeLeft: "OUTILS_CLOISONNÉS",
                beforeRight: "SYNCHRO_MANUELLE",
                afterLeft: "SYSTÈME_CONNECTÉ",
                afterRight: "FLUX_TEMPS_RÉEL",
              }
            : undefined
        }
      />

      {/* Chapter 03 Handoff: Services -> Projects */}
      <ChapterHandoff
        chapterLabel={dict.chapters.toWork.label}
        title={dict.chapters.toWork.title}
        description={dict.chapters.toWork.description}
        primaryCtaLabel={dict.chapters.toWork.cta}
        primaryHref={getLocalizedPath("/work", locale)}
        secondaryCtaLabel={dict.servicesPage.ctaButton}
        secondaryHref={getLocalizedPath("/contact", locale)}
      />
    </>
  );
}
