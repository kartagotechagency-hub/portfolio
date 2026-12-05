import React from "react";
import type { Metadata } from "next";
import { ShieldCheck, FileSearch, Terminal } from "lucide-react";
import { isValidLocale, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { getKartagoDocDownloadCount, getRecentKartagoDocActivity } from "@/lib/db";
import {
  FadeIn,
  ScrollHero,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { KartagoDocForm } from "@/components/KartagoDocForm";
import { KartagoDocStatsPill } from "@/components/KartagoDocStatsPill";
import { KartagoDocActivityToast } from "@/components/KartagoDocActivityToast";
import { ChapterHandoff } from "@/components/ChapterHandoff";
import { notFound } from "next/navigation";

export const revalidate = 30;

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const locale: Locale = isValidLocale(params.lang) ? params.lang : "en";
  const dict = getDictionary(locale);

  return {
    title: dict.kartagoDocPage.metaTitle,
    description: dict.kartagoDocPage.metaDescription,
    alternates: {
      canonical: `/${locale}/kartagodoc`,
      languages: {
        en: "/en/kartagodoc",
        fr: "/fr/kartagodoc",
      },
    },
    openGraph: {
      title: dict.kartagoDocPage.metaTitle,
      description: dict.kartagoDocPage.metaDescription,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

const ICONS = [ShieldCheck, FileSearch, Terminal];

export default async function KartagoDocPage({ params }: { params: { lang: string } }) {
  if (!isValidLocale(params.lang)) {
    notFound();
  }

  const locale: Locale = params.lang;
  const dict = getDictionary(locale);
  const page = dict.kartagoDocPage;
  const [downloadCount, recentActivity] = await Promise.all([
    getKartagoDocDownloadCount(),
    getRecentKartagoDocActivity(6),
  ]);

  return (
    <>
      <ScrollProgressBar />
      <KartagoDocActivityToast locale={locale} initialItems={recentActivity} />

      <ScrollHero variant="finale">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-4">
          {page.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tightest leading-[1.06] text-white max-w-4xl mb-6">
          {page.title}
        </h1>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
          {page.subtitle}
        </p>
      </ScrollHero>

      <section className="relative overflow-hidden py-16 sm:py-24 apple-glass-canvas border-b border-black/[0.08]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 w-[720px] h-[440px] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(130,145,234,0.34) 0%, rgba(238,241,248,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/5 w-[600px] h-[400px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(36,91,219,0.20) 0%, rgba(238,241,248,0) 70%)",
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Highlights + Verified Download Count */}
          <FadeIn className="lg:col-span-5 rounded-[28px] apple-glass p-7 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB]">
                {page.highlightsTitle}
              </h2>
              <KartagoDocStatsPill locale={locale} initialCount={downloadCount} />
            </div>

            <div className="space-y-4">
              {page.highlights.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/55 border border-white/80 ring-1 ring-black/[0.04] p-4 flex items-start gap-3.5"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#245BDB]/10 text-[#245BDB] shrink-0">
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="font-display text-base font-medium text-[#111318]">
                        {item.label}
                      </p>
                      <p className="text-sm text-[#4A5870] leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-black/[0.07]">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E6E73] mb-2.5">
                {page.formatsLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {page.formats.map((fmt) => (
                  <span
                    key={fmt}
                    className="px-3 py-1 rounded-full apple-glass-pill text-xs font-mono text-[#111318]"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right: Glassy 1-Question-At-A-Time Unlock Form */}
          <div className="lg:col-span-7">
            <KartagoDocForm locale={locale} dict={page.form} />
          </div>
        </div>
      </section>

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
