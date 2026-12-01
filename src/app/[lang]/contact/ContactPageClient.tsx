"use client";

import React from "react";
import { Mail, Globe, Languages } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";
import { ContactForm } from "@/components/ContactForm";
import {
  FadeIn,
  ScrollHero,
  ScrollParallax,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";

export default function ContactPageClient({ dict }: { dict: Dictionary }) {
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

      {/* Contact info + form over subtle studio ambient light for frosted glass refraction */}
      <section
        id="contact-form-section"
        className="relative overflow-hidden py-16 sm:py-24 bg-[#F5F5F7]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 w-[620px] h-[420px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(130,145,234,0.28) 0%, rgba(245,245,247,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/5 w-[560px] h-[380px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(36,91,219,0.16) 0%, rgba(245,245,247,0) 70%)",
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Contact Info (Apple frosted glass) */}
          <FadeIn className="lg:col-span-4 rounded-[28px] apple-glass p-7 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#245BDB] mb-5">
                {dict.contactPage.directContactLabel}
              </h2>

              <div className="space-y-5 divide-y divide-black/[0.08]">
                <div className="pt-4 pb-2 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#245BDB] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E6E73] mb-1">
                      {dict.contactPage.emailLabel}
                    </p>
                    <a
                      href={`mailto:${dict.contactPage.emailValue}`}
                      className="text-base font-medium text-[#111318] hover:text-[#245BDB] transition-colors break-all"
                    >
                      {dict.contactPage.emailValue}
                    </a>
                  </div>
                </div>

                <div className="pt-5 pb-2 flex items-start gap-3.5">
                  <Globe className="w-4 h-4 text-[#245BDB] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E6E73] mb-1">
                      {dict.contactPage.presenceLabel}
                    </p>
                    <p className="text-base font-medium text-[#111318]">
                      {dict.contactPage.presenceValue}
                    </p>
                  </div>
                </div>

                <div className="pt-5 pb-2 flex items-start gap-3.5">
                  <Languages className="w-4 h-4 text-[#245BDB] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E6E73] mb-1">
                      {dict.contactPage.responseLabel}
                    </p>
                    <p className="text-base font-medium text-[#111318]">
                      {dict.contactPage.responseValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right: Inquiry Form */}
          <ScrollParallax offset={14} className="lg:col-span-8">
            <ContactForm dict={dict.contactPage.form} />
          </ScrollParallax>
        </div>
      </section>
    </>
  );
}
