import React from "react";
import type { Metadata } from "next";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { notFound } from "next/navigation";
import ContactPageClient from "./ContactPageClient";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const locale: Locale = isValidLocale(params.lang) ? params.lang : "en";
  const dict = getDictionary(locale);

  return {
    title: dict.contactPage.metaTitle,
    description: dict.contactPage.metaDescription,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        en: "/en/contact",
        fr: "/fr/contact",
      },
    },
    openGraph: {
      title: dict.contactPage.metaTitle,
      description: dict.contactPage.metaDescription,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export default function ContactPage({ params }: { params: { lang: string } }) {
  if (!isValidLocale(params.lang)) {
    notFound();
  }

  const locale: Locale = params.lang;
  const dict = getDictionary(locale);

  return <ContactPageClient dict={dict} />;
}
