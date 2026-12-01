import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { isValidLocale, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import {
  FadeIn,
  ScrollHero,
  ScrollParallax,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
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
    title: dict.aboutPage.metaTitle,
    description: dict.aboutPage.metaDescription,
    alternates: {
      canonical: `/${locale}/about`,
      languages: {
        en: "/en/about",
        fr: "/fr/about",
      },
    },
    openGraph: {
      title: dict.aboutPage.metaTitle,
      description: dict.aboutPage.metaDescription,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export default function AboutPage({ params }: { params: { lang: string } }) {
  if (!isValidLocale(params.lang)) {
    notFound();
  }

  const locale: Locale = params.lang;
  const dict = getDictionary(locale);

  return (
    <>
      <ScrollProgressBar />

      {/* Hero Header — Pull-back to Studio */}
      <ScrollHero variant="pullback" chapter={dict.chapters.aboutHeroChapter}>
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-4">
          {dict.aboutPage.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tightest leading-[1.06] text-white max-w-4xl mb-8">
          {dict.aboutPage.title}
        </h1>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
          {dict.aboutPage.subtitle}
        </p>
      </ScrollHero>

      {/* Engineering Philosophy Pillars: UNDERSTAND. DESIGN. ENGINEER. EVOLVE. */}
      <section className="bg-[#0B1018] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-18">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dict.aboutPage.philosophyPillars.map((pillar, idx) => (
              <FadeIn
                key={pillar.keyword}
                delay={idx * 0.05}
                className="rounded-3xl border border-white/[0.1] p-7 bg-[#111520]/80"
              >
                <span className="inline-flex items-center rounded-full bg-[#8291EA]/12 px-2.5 py-0.5 text-xs font-mono text-[#8291EA] mb-4">
                  {pillar.index}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-white mb-2.5">
                  {pillar.keyword}
                </h2>
                <p className="text-sm text-white/65 leading-relaxed">
                  {pillar.detail}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 sm:py-28 bg-white border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <FadeIn className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-3">
                {dict.aboutPage.whoWeAre.label}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-editorial text-[#111318]">
                {dict.aboutPage.whoWeAre.title}
              </h2>
            </FadeIn>
            <FadeIn delay={0.08} className="lg:col-span-7 space-y-6">
              {dict.aboutPage.whoWeAre.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-lg text-[#6E6E73] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </FadeIn>
          </div>

          <ScrollParallax offset={24}>
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[28px] overflow-hidden border border-black/[0.08] bg-[#111318] shadow-[0_24px_60px_-24px_rgba(11,16,24,0.3)]">
              <Image
                src="/assets/images/about-office.jpg"
                alt="KartagoTech Agency architectural studio environment"
                fill
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="object-cover object-center"
              />
            </div>
          </ScrollParallax>
        </div>
      </section>

      {/* Engineering Mindset & Philosophy */}
      <section className="py-20 sm:py-28 bg-[#F5F5F7] border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeIn className="max-w-3xl mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-3">
              {dict.aboutPage.mindset.label}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-editorial text-[#111318] mb-4">
              {dict.aboutPage.mindset.title}
            </h2>
            <p className="text-lg text-[#6E6E73] leading-relaxed">
              {dict.aboutPage.mindset.body}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {dict.aboutPage.mindset.principles.map((principle, idx) => (
              <FadeIn
                key={principle.index}
                delay={idx * 0.05}
                className="rounded-[26px] border border-black/[0.07] p-8 sm:p-10 bg-white shadow-[0_10px_30px_-16px_rgba(11,16,24,0.08)]"
              >
                <span className="inline-flex items-center rounded-full bg-[#245BDB]/10 text-[#245BDB] px-3 py-0.5 text-xs font-mono mb-5">
                  {principle.index}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#111318] mb-3">
                  {principle.title}
                </h3>
                <p className="text-base text-[#6E6E73] leading-relaxed">
                  {principle.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 sm:py-28 bg-[#0B1018] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeIn className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-3">
              {dict.aboutPage.howWeWork.label}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-editorial text-white">
              {dict.aboutPage.howWeWork.title}
            </h2>
          </FadeIn>
          <FadeIn delay={0.08} className="lg:col-span-7">
            <p className="text-lg text-white/75 leading-relaxed mb-8">
              {dict.aboutPage.howWeWork.body}
            </p>
            <Link
              href={getLocalizedPath("/services", locale)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] border border-white/15 text-sm font-medium text-[#8291EA] hover:bg-white hover:text-[#0B1018] transition-colors"
            >
              <span>{dict.home.services.exploreServices}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* International Positioning */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeIn className="max-w-3xl mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-3">
              {dict.aboutPage.international.label}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-editorial text-[#111318] mb-4">
              {dict.aboutPage.international.title}
            </h2>
            <p className="text-lg text-[#6E6E73] leading-relaxed">
              {dict.aboutPage.international.body}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            {dict.aboutPage.international.regions.map((region, idx) => (
              <FadeIn
                key={region.name}
                delay={idx * 0.06}
                className="rounded-[26px] border border-black/[0.07] p-8 bg-[#F5F5F7]"
              >
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#245BDB] mb-2">
                  {region.role}
                </p>
                <h3 className="font-display text-2xl font-medium text-[#111318] mb-3">
                  {region.name}
                </h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  {region.detail}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 05 Handoff: About -> Contact */}
      <ChapterHandoff
        chapterLabel={dict.chapters.toContact.label}
        title={dict.chapters.toContact.title}
        description={dict.chapters.toContact.description}
        primaryCtaLabel={dict.chapters.toContact.cta}
        primaryHref={getLocalizedPath("/contact", locale)}
      />
    </>
  );
}
