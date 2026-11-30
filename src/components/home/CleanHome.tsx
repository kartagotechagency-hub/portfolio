import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getLocalizedPath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { projects } from "@/data/projects";

/**
 * Clean, premium, fast homepage.
 * Pure server component: no video, no 3D, no client JS, no images to download.
 * Order: Hero → Reassurance → Services → Selected Work → Approach → About → Contact.
 */

const COPY = {
  en: {
    eyebrow: "KARTAGOTECH — BUILD SMARTER. MOVE FORWARD.",
    h1a: "The world is moving forward.",
    h1b: "Is your business?",
    sub: "Technology and AI are changing how customers choose. You don't need to become a tech expert. Tell us what slows your business down and we build the solution.",
    cta: "Get a free 20-minute call",
    ctaSecondary: "See our work",
    facts: ["Websites", "Custom software", "AI assistants", "Automation"],
    location: "France · Worldwide · EN / FR",
    reassureLabel: "You grow the business. We build the rest.",
    reassureTitle: "No tech skills needed. Just the wish to move your business forward.",
    reassureBody:
      "Outdated processes cost you time, customers and peace of mind. We take care of the technology so you can focus on what matters: your customers and your growth.",
    workLabel: "Selected work",
    workTitle: "Real products, built for real businesses.",
    workAll: "View all work",
    stepsLabel: "How it works",
    stepsTitle: "Simple, from the first call.",
    steps: [
      { n: "01", t: "You tell us", d: "Explain what slows you down, in plain words. No technical language needed." },
      { n: "02", t: "We build", d: "We design and deliver the right solution: website, software, AI or automation." },
      { n: "03", t: "You grow", d: "You focus on your customers while the technology works for you." },
    ],
    servicesLabel: "What we do",
    outcomes: {
      "restaurant-management-platform":
        "Guests order from their phone, the kitchen sees it instantly, receipts print automatically.",
      chatbotpro: "Your own AI assistant on your website, added with a single code snippet.",
      lexassist: "Find answers in your case documents fast, with sources, on your own computer.",
      "website-and-elearning-platform": "A professional website and your online courses in one place.",
      "ai-voice-agent": "Answers customer calls with natural conversation, automatically.",
      "rpa-business-process-automation": "Repetitive tasks done automatically, so your team can focus on people.",
    } as Record<string, string>,
    contactTitle: "Have a business challenge?",
    contactBody: "No tech knowledge needed. Tell us what you want to improve and we'll take it from there.",
    contactCta: "Start a project",
  },
  fr: {
    eyebrow: "KARTAGOTECH — BUILD SMARTER. MOVE FORWARD.",
    h1a: "Le monde avance.",
    h1b: "Et votre entreprise ?",
    sub: "La technologie et l'IA changent la façon dont vos clients choisissent. Pas besoin de devenir expert : dites-nous ce qui freine votre activité, nous construisons la solution.",
    cta: "Réserver un appel gratuit de 20 minutes",
    ctaSecondary: "Voir nos réalisations",
    facts: ["Sites web", "Logiciels sur mesure", "Assistants IA", "Automatisation"],
    location: "France · International · FR / EN",
    reassureLabel: "Vous développez l'activité. Nous construisons le reste.",
    reassureTitle: "Aucune compétence technique requise. Juste l'envie de faire avancer votre entreprise.",
    reassureBody:
      "Des processus dépassés vous coûtent du temps, des clients et de la sérénité. Nous nous occupons de la technologie pour que vous vous concentriez sur l'essentiel : vos clients et votre croissance.",
    workLabel: "Réalisations",
    workTitle: "De vrais produits, pour de vraies entreprises.",
    workAll: "Voir toutes les réalisations",
    stepsLabel: "Comment ça marche",
    stepsTitle: "Simple, dès le premier appel.",
    steps: [
      { n: "01", t: "Vous nous expliquez", d: "Décrivez ce qui vous ralentit avec vos mots. Aucun jargon technique nécessaire." },
      { n: "02", t: "Nous construisons", d: "Nous concevons et livrons la bonne solution : site, logiciel, IA ou automatisation." },
      { n: "03", t: "Vous grandissez", d: "Vous vous concentrez sur vos clients pendant que la technologie travaille pour vous." },
    ],
    servicesLabel: "Ce que nous faisons",
    outcomes: {
      "restaurant-management-platform":
        "Vos clients commandent depuis leur téléphone, la cuisine voit tout instantanément, les tickets s'impriment seuls.",
      chatbotpro: "Votre propre assistant IA sur votre site, ajouté avec un simple extrait de code.",
      lexassist: "Retrouvez rapidement les réponses dans vos dossiers, avec les sources, sur votre propre ordinateur.",
      "website-and-elearning-platform": "Un site professionnel et vos formations en ligne au même endroit.",
      "ai-voice-agent": "Répond aux appels de vos clients avec une conversation naturelle, automatiquement.",
      "rpa-business-process-automation":
        "Les tâches répétitives se font toutes seules, pour que votre équipe se consacre aux personnes.",
    } as Record<string, string>,
    contactTitle: "Un défi pour votre entreprise ?",
    contactBody: "Aucune connaissance technique requise. Dites-nous ce que vous voulez améliorer, nous nous occupons du reste.",
    contactCta: "Démarrer un projet",
  },
} as const;

interface Props {
  locale: Locale;
  dict: Dictionary;
}

export function CleanHome({ locale, dict }: Props) {
  const c = COPY[locale];
  const contactHref = getLocalizedPath("/contact", locale);
  const shown = projects.filter((p) => p.slug in c.outcomes);

  return (
    <>
      {/* 1. HERO */}
      <section className="bg-[#F5F5F2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-28 lg:pb-32">
          <p className="rise text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#111318]/55">
            {c.eyebrow}
          </p>
          <h1 className="rise rise-2 mt-6 font-display font-medium text-[#111318] tracking-tightest leading-[1.02] text-[clamp(2.6rem,8vw,6.5rem)] max-w-5xl">
            {c.h1a}
            <br />
            <span className="text-[#8291EA]">{c.h1b}</span>
          </h1>
          <p className="rise rise-3 mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-[#111318]/70">
            {c.sub}
          </p>
          <div className="rise rise-4 mt-10 flex flex-wrap items-center gap-3">
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#111318] text-[#F5F5F2] text-sm font-medium tracking-wide hover:bg-[#8291EA] hover:text-[#111318] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8291EA] focus-visible:ring-offset-2"
            >
              <span>{c.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="#work"
              className="inline-flex items-center px-6 py-4 border border-[#111318]/25 text-[#111318] text-sm font-medium tracking-wide hover:border-[#111318] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8291EA]"
            >
              {c.ctaSecondary}
            </a>
          </div>
          <div className="rise rise-4 mt-16 pt-6 border-t border-[#111318]/12 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-[0.14em] text-[#111318]/55">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {c.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <span>{c.location}</span>
          </div>
        </div>
      </section>

      {/* 2. REASSURANCE */}
      <section className="bg-[#111318] text-[#F5F5F2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 grid lg:grid-cols-12 gap-10">
          <p className="lg:col-span-4 text-xs font-mono uppercase tracking-[0.2em] text-[#8291EA]">
            {c.reassureLabel}
          </p>
          <div className="lg:col-span-8">
            <h2 className="font-display font-medium text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.1] tracking-editorial">
              {c.reassureTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F5F5F2]/70">
              {c.reassureBody}
            </p>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section id="agency-overview" className="bg-[#F5F5F2] scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#111318]/55">
            {c.servicesLabel}
          </p>
          <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] tracking-editorial max-w-3xl">
            {dict.home.services.title}
          </h2>
          <ul className="mt-12 border-t border-[#111318]/15">
            {dict.home.services.items.map((s) => (
              <li key={s.index} className="border-b border-[#111318]/15">
                <Link
                  href={getLocalizedPath(s.href, locale)}
                  className="group grid sm:grid-cols-12 gap-3 sm:gap-8 py-7 items-baseline focus:outline-none focus-visible:bg-white"
                >
                  <span className="sm:col-span-1 text-xs font-mono text-[#111318]/40">{s.index}</span>
                  <h3 className="sm:col-span-4 font-display text-xl sm:text-2xl text-[#111318] group-hover:text-[#8291EA] transition-colors">
                    {s.title}
                  </h3>
                  <p className="sm:col-span-6 text-[15px] leading-relaxed text-[#111318]/65">{s.description}</p>
                  <ArrowUpRight
                    className="hidden sm:block sm:col-span-1 justify-self-end w-5 h-5 text-[#111318]/30 group-hover:text-[#8291EA] transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. SELECTED WORK (text-first: no screenshots on the homepage) */}
      <section id="work" className="bg-white scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#111318]/55">{c.workLabel}</p>
              <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] tracking-editorial max-w-2xl">
                {c.workTitle}
              </h2>
            </div>
            <Link
              href={getLocalizedPath("/work", locale)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#111318] border-b border-[#111318]/30 hover:border-[#8291EA] hover:text-[#8291EA] transition-colors pb-1"
            >
              {c.workAll}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-12 grid md:grid-cols-2 gap-px bg-[#111318]/12 border border-[#111318]/12">
            {shown.map((p) => (
              <li key={p.slug} className="bg-white">
                <Link
                  href={getLocalizedPath(`/work/${p.slug}`, locale)}
                  className="group flex h-full flex-col p-7 sm:p-9 hover:bg-[#F5F5F2] transition-colors focus:outline-none focus-visible:bg-[#F5F5F2]"
                >
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#111318]/45">
                    <span>{p.index}</span>
                    <span>{p.status[locale]}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-[#111318] leading-tight group-hover:text-[#8291EA] transition-colors">
                    {p.title[locale]}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#111318]/65">{c.outcomes[p.slug]}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#111318]">
                    {dict.home.selectedWork.exploreCase}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. APPROACH */}
      <section className="bg-[#F5F5F2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#111318]/55">{c.stepsLabel}</p>
          <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] tracking-editorial max-w-2xl">
            {c.stepsTitle}
          </h2>
          <ol className="mt-12 grid md:grid-cols-3 gap-10 md:gap-8">
            {c.steps.map((s) => (
              <li key={s.n} className="border-t-2 border-[#111318] pt-5">
                <span className="text-xs font-mono text-[#8291EA]">{s.n}</span>
                <h3 className="mt-3 font-display text-2xl text-[#111318]">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#111318]/65">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. ABOUT */}
      <section className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#111318]/55">
              {dict.home.about.label.replace(/^\d+\s—\s/, "")}
            </p>
            <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] tracking-editorial">
              {dict.home.about.title}
            </h2>
            <Link
              href={getLocalizedPath("/about", locale)}
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#111318] border-b border-[#111318]/30 hover:border-[#8291EA] hover:text-[#8291EA] transition-colors pb-1"
            >
              {dict.home.about.cta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-[#111318]/70">
            <p>{dict.home.about.paragraph1}</p>
            <p>{dict.home.about.paragraph2}</p>
          </div>
        </div>
      </section>

      {/* 7. CONTACT */}
      <section className="bg-[#111318] text-[#F5F5F2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32 text-left">
          <h2 className="font-display font-medium text-[clamp(2.2rem,6vw,4.8rem)] leading-[1.04] tracking-tightest max-w-4xl">
            {c.contactTitle}
          </h2>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-[#F5F5F2]/70 leading-relaxed">{c.contactBody}</p>
          <Link
            href={contactHref}
            className="mt-10 inline-flex items-center gap-2.5 px-7 py-4 bg-[#8291EA] text-[#111318] text-sm font-medium tracking-wide hover:bg-[#F5F5F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111318]"
          >
            <span>{c.contactCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
