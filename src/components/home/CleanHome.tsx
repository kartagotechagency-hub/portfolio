import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Layers,
  Sparkles,
  Workflow,
  Compass,
} from "lucide-react";
import { getLocalizedPath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { projects } from "@/data/projects";

/**
 * Clean, Apple-inspired homepage.
 * Pure server component: zero videos, zero 3D, zero client JS overhead.
 * Order: Keynote Hero → Pro Reassurance → Services Bento → Selected Work → Approach → About → Finale.
 */

const COPY = {
  en: {
    eyebrow: "KartagoTech — Build Smarter. Move Forward.",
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
    exploreService: "Explore capability",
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
    eyebrow: "KartagoTech — Build Smarter. Move Forward.",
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
    exploreService: "Explorer la solution",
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

const SERVICE_ICONS = [Globe, Layers, Sparkles, Workflow, Compass];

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
      {/* 1. APPLE KEYNOTE HERO */}
      <section className="relative overflow-hidden bg-[#F7F6F2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[920px] h-[420px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(130,145,234,0.22) 0%, rgba(247,246,242,0) 70%)",
          }}
        />
        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-28 text-center">
          <p className="rise inline-flex items-center rounded-full apple-glass px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#4A5870]">
            {c.eyebrow}
          </p>
          <h1 className="rise rise-2 mt-7 font-display font-medium text-[#111318] tracking-tightest leading-[1.02] text-[clamp(2.6rem,7.5vw,5.75rem)] max-w-5xl mx-auto">
            {c.h1a}
            <br />
            <span className="bg-gradient-to-r from-[#245BDB] to-[#8291EA] bg-clip-text text-transparent">
              {c.h1b}
            </span>
          </h1>
          <p className="rise rise-3 mt-7 max-w-2xl mx-auto text-base sm:text-xl leading-relaxed text-[#6E6E73]">
            {c.sub}
          </p>
          <div className="rise rise-4 mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#111318] text-white text-sm font-medium tracking-tight hover:bg-[#245BDB] transition-colors shadow-[0_12px_30px_-10px_rgba(17,19,24,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] focus-visible:ring-offset-2"
            >
              <span>{c.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="#work"
              className="inline-flex items-center px-7 py-4 rounded-full apple-glass text-[#111318] text-sm font-medium tracking-tight hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
            >
              {c.ctaSecondary}
            </a>
          </div>
          <div className="rise rise-4 mt-16 pt-6 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {c.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <span>{c.location}</span>
          </div>
        </div>
      </section>

      {/* 2. DARK PRO REASSURANCE BAND */}
      <section className="relative overflow-hidden bg-[#0B1018] text-[#F5F5F2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[680px] h-[340px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(130,145,234,0.45) 0%, rgba(11,16,24,0) 70%)",
          }}
        />
        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="rounded-[28px] apple-glass-dark p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center rounded-full border border-[#8291EA]/30 bg-[#8291EA]/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#8291EA]">
                {c.reassureLabel}
              </span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display font-medium text-[clamp(1.8rem,4vw,3.1rem)] leading-[1.08] tracking-editorial text-white">
                {c.reassureTitle}
              </h2>
              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/65">
                {c.reassureBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES BENTO GRID */}
      <section id="agency-overview" className="relative overflow-hidden bg-[#F5F5F7] scroll-mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-1/3 w-[720px] h-[440px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(130,145,234,0.22) 0%, rgba(245,245,247,0) 70%)",
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#245BDB]">
              {c.servicesLabel}
            </p>
            <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.08] tracking-editorial">
              {dict.home.services.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {dict.home.services.items.map((s, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              // Top row: 2 wide flagship tiles (col-span-3); bottom row: 3 tiles (col-span-2)
              const spanClass = idx < 2 ? "md:col-span-3" : "md:col-span-2";
              const isFeatured = idx === 0;

              return (
                <Link
                  key={s.index}
                  href={getLocalizedPath(s.href, locale)}
                  className={`${spanClass} group relative rounded-[26px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                    isFeatured
                      ? "bg-[#0B1018] text-white border border-white/10 shadow-[0_20px_50px_-20px_rgba(11,16,24,0.45)]"
                      : "apple-glass text-[#111318] hover:bg-white/90 hover:shadow-[0_22px_50px_-16px_rgba(11,16,24,0.16)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-2xl ${
                          isFeatured
                            ? "bg-[#8291EA]/15 text-[#8291EA]"
                            : "bg-[#F5F5F7] text-[#245BDB]"
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span
                        className={`text-xs font-mono ${
                          isFeatured ? "text-white/45" : "text-[#6E6E73]"
                        }`}
                      >
                        {s.index}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-xl sm:text-2xl font-medium tracking-tight mb-3 transition-colors ${
                        isFeatured
                          ? "text-white group-hover:text-[#8291EA]"
                          : "text-[#111318] group-hover:text-[#245BDB]"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-[15px] leading-relaxed ${
                        isFeatured ? "text-white/70" : "text-[#6E6E73]"
                      }`}
                    >
                      {s.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-current/10 flex items-center justify-between text-xs font-medium">
                    <span className={isFeatured ? "text-[#8291EA]" : "text-[#245BDB]"}>
                      {c.exploreService}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK BENTO SHOWCASE */}
      <section id="work" className="bg-white scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#245BDB]">
                {c.workLabel}
              </p>
              <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.08] tracking-editorial max-w-2xl">
                {c.workTitle}
              </h2>
            </div>
            <Link
              href={getLocalizedPath("/work", locale)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/[0.12] bg-[#F5F5F7] text-sm font-medium text-[#111318] hover:bg-[#111318] hover:text-white transition-colors"
            >
              <span>{c.workAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid md:grid-cols-2 gap-5">
            {shown.map((p) => (
              <li key={p.slug}>
                <Link
                  href={getLocalizedPath(`/work/${p.slug}`, locale)}
                  className="group flex h-full flex-col justify-between rounded-[26px] bg-[#F5F5F7] border border-black/[0.06] p-7 sm:p-9 hover:bg-white hover:border-black/[0.14] hover:shadow-[0_18px_45px_-18px_rgba(11,16,24,0.14)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-mono text-[#245BDB]">{p.index}</span>
                      <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-mono uppercase tracking-[0.08em] text-[#6E6E73] border border-black/[0.06]">
                        {p.status[locale]}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-medium text-[#111318] leading-tight group-hover:text-[#245BDB] transition-colors">
                      {p.title[locale]}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">
                      {c.outcomes[p.slug]}
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#111318] group-hover:text-[#245BDB] transition-colors">
                    {dict.home.selectedWork.exploreCase}
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. APPROACH BENTO TILES */}
      <section className="bg-[#F5F5F7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#245BDB]">{c.stepsLabel}</p>
          <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.08] tracking-editorial max-w-2xl">
            {c.stepsTitle}
          </h2>
          <ol className="mt-12 grid md:grid-cols-3 gap-5">
            {c.steps.map((s) => (
              <li
                key={s.n}
                className="rounded-[26px] apple-glass p-7 sm:p-8"
              >
                <span className="inline-flex items-center justify-center rounded-full bg-[#245BDB]/10 text-[#245BDB] px-3 py-1 text-xs font-mono font-medium">
                  {s.n}
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium text-[#111318]">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. ABOUT BENTO SPLIT */}
      <section className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="rounded-[28px] bg-[#F5F5F7] border border-black/[0.06] p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#245BDB]">
                {dict.home.about.label.replace(/^\d+\s—\s/, "")}
              </p>
              <h2 className="mt-4 font-display font-medium text-[#111318] text-[clamp(1.8rem,3.6vw,2.75rem)] leading-[1.1] tracking-editorial">
                {dict.home.about.title}
              </h2>
              <Link
                href={getLocalizedPath("/about", locale)}
                className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111318] text-white text-sm font-medium hover:bg-[#245BDB] transition-colors"
              >
                <span>{dict.home.about.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-[#6E6E73]">
              <p>{dict.home.about.paragraph1}</p>
              <p>{dict.home.about.paragraph2}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINALE KEYNOTE CTA */}
      <section className="relative overflow-hidden bg-[#0B1018] text-[#F5F5F2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(130,145,234,0.45) 0%, rgba(11,16,24,0) 70%)",
          }}
        />
        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-28 sm:py-36 text-center">
          <h2 className="font-display font-medium text-[clamp(2.2rem,6vw,4.75rem)] leading-[1.04] tracking-tightest max-w-4xl mx-auto">
            {c.contactTitle}
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg text-white/65 leading-relaxed">
            {c.contactBody}
          </p>
          <Link
            href={contactHref}
            className="mt-10 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#8291EA] text-[#0B1018] text-sm font-medium tracking-tight hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1018]"
          >
            <span>{c.contactCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
