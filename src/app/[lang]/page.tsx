import React from "react";
import type { Metadata } from "next";
import { getLocalizedPath, isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { getKartagoDocDownloadCount, getRecentKartagoDocActivity } from "@/lib/db";
import { CleanHome } from "@/components/home/CleanHome";
import { KartagoDocActivityToast } from "@/components/KartagoDocActivityToast";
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
    title: dict.meta.defaultTitle,
    description: dict.meta.defaultDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        fr: "/fr",
      },
    },
    openGraph: {
      title: dict.meta.defaultTitle,
      description: dict.meta.defaultDescription,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export default async function HomePage({ params }: { params: { lang: string } }) {
  if (!isValidLocale(params.lang)) {
    notFound();
  }

  const locale: Locale = params.lang;
  const dict = getDictionary(locale);
  const [downloadCount, recentActivity] = await Promise.all([
    getKartagoDocDownloadCount(),
    getRecentKartagoDocActivity(6),
  ]);

  return (
    <>
      <KartagoDocActivityToast
        locale={locale}
        initialItems={recentActivity}
        href={getLocalizedPath("/kartagodoc", locale)}
      />
      <CleanHome locale={locale} dict={dict} downloadCount={downloadCount} />
    </>
  );
}
