import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { isValidLocale, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import {
  ScrollHero,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { ServicesInteractiveExperience } from "@/components/ServicesInteractiveExperience";
import { ServicesTransformationSection } from "@/components/ServicesTransformationSection";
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

      {/* Page Header */}
      <ScrollHero>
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
      />

      {/* Bottom CTA */}
      <section className="bg-[#111318] text-white py-20 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mb-3">
              {dict.servicesPage.ctaTitle}
            </h2>
            <p className="text-white/65 text-base sm:text-lg max-w-xl">
              {dict.servicesPage.ctaDescription}
            </p>
          </div>
          <Link
            href={getLocalizedPath("/contact", locale)}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#8291EA] text-[#111318] font-medium text-sm tracking-wide hover:bg-[#6e7fe3] transition-colors shrink-0"
          >
            <span>{dict.servicesPage.ctaButton}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
