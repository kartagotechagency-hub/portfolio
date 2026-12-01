"use client";

import React, { useState } from "react";
import { Mail, Globe, Languages } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";
import { ContactForm } from "@/components/ContactForm";
import {
  FadeIn,
  ScrollHero,
  ScrollParallax,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { motion, AnimatePresence } from "framer-motion";

function ProjectTypeSelector({
  types,
  label,
  introText,
  onSelect,
}: {
  types: { icon: string; label: string; description: string }[];
  label: string;
  introText: string;
  onSelect: (label: string) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  function handleSelect(idx: number) {
    setSelected(idx);
    onSelect(types[idx].label);
  }

  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-3">
        {label}
      </p>
      <p className="text-sm text-[#555] leading-relaxed mb-7 max-w-2xl">
        {introText}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
        {types.map((type, idx) => {
          const isActive = selected === idx;
          return (
            <motion.button
              key={type.label}
              onClick={() => handleSelect(idx)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={[
                "relative text-left rounded-2xl border px-5 py-5 transition-all duration-200 group",
                isActive
                  ? "border-[#245BDB] bg-white shadow-[0_12px_32px_-12px_rgba(36,91,219,0.22)] ring-2 ring-[#245BDB]/20"
                  : "border-black/[0.07] bg-white hover:border-black/20 hover:shadow-sm",
              ].join(" ")}
              aria-pressed={isActive}
            >
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    key="dot"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#8291EA]"
                  />
                )}
              </AnimatePresence>
              <span className="text-2xl block mb-2.5" aria-hidden>
                {type.icon}
              </span>
              <span
                className={[
                  "block text-sm font-semibold mb-1 transition-colors",
                  isActive
                    ? "text-[#8291EA]"
                    : "text-[#111318] group-hover:text-[#8291EA]",
                ].join(" ")}
              >
                {type.label}
              </span>
              <span className="block text-xs text-[#666] leading-snug">
                {type.description}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default function ContactPageClient({ dict }: { dict: Dictionary }) {
  const [preSelectedService, setPreSelectedService] = useState<
    string | undefined
  >();

  // Map project type card labels → form service-dropdown option text
  const serviceMap: Record<string, string> = {
    // EN
    "Web & Mobile App": dict.contactPage.form.serviceOptions[0],
    "Custom Software": dict.contactPage.form.serviceOptions[1],
    "AI & Automation": dict.contactPage.form.serviceOptions[2],
    "Digital Transformation": dict.contactPage.form.serviceOptions[4],
    "Advisory / Multiple": dict.contactPage.form.serviceOptions[5],
    // FR
    "Application Web & Mobile": dict.contactPage.form.serviceOptions[0],
    "Logiciel sur Mesure": dict.contactPage.form.serviceOptions[1],
    "IA & Automatisation": dict.contactPage.form.serviceOptions[2],
    "Transformation Digitale": dict.contactPage.form.serviceOptions[4],
    "Conseil / Multiple": dict.contactPage.form.serviceOptions[5],
  };

  function handleProjectTypeSelect(label: string) {
    const mapped = serviceMap[label] ?? label;
    setPreSelectedService(mapped);
    setTimeout(() => {
      document
        .getElementById("contact-form-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 320);
  }

  return (
    <>
      <ScrollProgressBar />

      <ScrollHero variant="finale" chapter={dict.chapters.contactHeroChapter}>
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8291EA] mb-4">
          {dict.contactPage.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tightest leading-[1.06] text-white max-w-4xl mb-8">
          {dict.contactPage.title}
        </h1>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
          {dict.contactPage.subtitle}
        </p>
      </ScrollHero>

      {/* Project type selector — Apple Bento surface */}
      <section className="bg-[#F5F5F7] border-b border-black/[0.08]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <FadeIn>
            <ProjectTypeSelector
              types={dict.contactPage.projectTypes}
              label={dict.contactPage.projectIntroLabel}
              introText={dict.contactPage.projectIntroText}
              onSelect={handleProjectTypeSelect}
            />
          </FadeIn>
        </div>
      </section>

      {/* Contact info + form */}
      <section
        id="contact-form-section"
        className="py-16 sm:py-24 bg-[#F5F5F7]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Contact Info */}
          <FadeIn className="lg:col-span-4 rounded-[26px] bg-white border border-black/[0.07] p-7 sm:p-8 shadow-[0_10px_30px_-16px_rgba(11,16,24,0.08)] space-y-6">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-5">
                {dict.contactPage.directContactLabel}
              </h2>

              <div className="space-y-5 divide-y divide-black/[0.08]">
                <div className="pt-6 pb-2 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#8291EA] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#5F6675] mb-1">
                      {dict.contactPage.emailLabel}
                    </p>
                    <a
                      href={`mailto:${dict.contactPage.emailValue}`}
                      className="text-base font-medium text-[#111318] hover:text-[#8291EA] transition-colors break-all"
                    >
                      {dict.contactPage.emailValue}
                    </a>
                  </div>
                </div>

                <div className="pt-6 pb-2 flex items-start gap-3.5">
                  <Globe className="w-4 h-4 text-[#8291EA] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#5F6675] mb-1">
                      {dict.contactPage.presenceLabel}
                    </p>
                    <p className="text-base font-medium text-[#111318]">
                      {dict.contactPage.presenceValue}
                    </p>
                  </div>
                </div>

                <div className="pt-6 pb-6 flex items-start gap-3.5">
                  <Languages className="w-4 h-4 text-[#8291EA] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#5F6675] mb-1">
                      {dict.contactPage.responseLabel}
                    </p>
                    <p className="text-base font-medium text-[#111318]">
                      {dict.contactPage.responseValue}
                    </p>
                  </div>
                </div>
              </div>

              {/* Selection badge — appears after a type is chosen */}
              <AnimatePresence>
                {preSelectedService && (
                  <motion.div
                    key="badge"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#8291EA]/40 bg-[#8291EA]/8 px-4 py-2 text-xs font-mono text-[#8291EA]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8291EA] animate-pulse" />
                    {preSelectedService}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>

          {/* Right: Inquiry Form */}
          <ScrollParallax offset={14} className="lg:col-span-8">
            <ContactForm
              dict={dict.contactPage.form}
              preSelectedService={preSelectedService}
            />
          </ScrollParallax>
        </div>
      </section>
    </>
  );
}
