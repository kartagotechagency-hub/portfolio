"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import type { Dictionary } from "@/lib/dictionaries";

interface ContactFormProps {
  dict: Dictionary["contactPage"]["form"];
  preSelectedService?: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  description: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOTAL_STEPS = 5;

export function ContactForm({ dict, preSelectedService }: ContactFormProps) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({
    ...initialState,
    service: preSelectedService ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submittedMode, setSubmittedMode] = useState<"email" | "development_fallback" | null>(
    null
  );
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const { reducedMotion } = useMediaPreferences();

  useEffect(() => {
    if (preSelectedService) {
      setForm((prev) => ({ ...prev, service: preSelectedService }));
    }
  }, [preSelectedService]);

  useEffect(() => {
    if (step !== 3) {
      const t = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [step]);

  const validateCurrentStep = (idx: number): boolean => {
    setError(null);
    if (idx === 0 && !form.name.trim()) {
      setError(dict.errors.nameRequired);
      requestAnimationFrame(() => inputRef.current?.focus());
      return false;
    }
    if (idx === 1 && !EMAIL_RE.test(form.email.trim())) {
      setError(dict.errors.emailInvalid);
      requestAnimationFrame(() => inputRef.current?.focus());
      return false;
    }
    if (idx === 3 && !form.service.trim()) {
      setError(dict.errors.serviceRequired);
      return false;
    }
    if (idx === 4 && (!form.description.trim() || form.description.trim().length < 10)) {
      setError(dict.errors.descriptionRequired);
      requestAnimationFrame(() => inputRef.current?.focus());
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep(step)) return;
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  };

  const handleSkip = () => {
    setError(null);
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleNext();
    }
  };

  const submitForm = async () => {
    if (submitting) return;
    if (!validateCurrentStep(4)) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          locale: document.documentElement.lang === "fr" ? "fr" : "en",
          ...form,
          website: honeypot,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || dict.errors.genericError);
        return;
      }

      setSubmittedMode(data.mode || "development_fallback");
      setForm({ ...initialState, service: preSelectedService ?? "" });
      setStep(0);
      setError(null);
    } catch {
      setError(dict.errors.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < TOTAL_STEPS - 1) {
      handleNext();
      return;
    }
    void submitForm();
  };

  if (submittedMode) {
    return (
      <div role="status" aria-live="polite" className="rounded-[28px] apple-glass p-8 sm:p-10">
        <div className="flex items-start gap-4 mb-6">
          <CheckCircle2 className="w-6 h-6 text-[#245BDB] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-2xl font-medium text-[#111318] mb-2">
              {dict.successTitle}
            </h2>
            <p className="text-[#4A5870] text-base leading-relaxed">
              {dict.successMessage}
            </p>
          </div>
        </div>

        {submittedMode === "development_fallback" && (
          <p className="rounded-xl text-xs font-mono text-[#4A5870] bg-white/60 border border-black/[0.07] p-3.5 mb-6">
            {dict.devNote}
          </p>
        )}

        <button
          type="button"
          onClick={() => setSubmittedMode(null)}
          className="px-6 py-3 rounded-full apple-glass-pill text-[#111318] text-sm font-medium hover:bg-white transition-colors"
        >
          {dict.resetButton}
        </button>
      </div>
    );
  }

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-[28px] apple-glass p-7 sm:p-10 min-h-[340px] flex flex-col justify-between"
    >
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Top step indicator & thin liquid glass progress track */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center rounded-full apple-glass-pill px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#245BDB]">
            {dict.stepLabel} 0{step + 1} / 0{TOTAL_STEPS}
          </span>
          {step === 2 && (
            <span className="text-xs font-mono text-[#6E6E73]">{dict.optionalTag}</span>
          )}
        </div>
        <div className="h-1 w-full rounded-full bg-black/[0.06] overflow-hidden mb-8">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#245BDB] to-[#8291EA] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* One Question At A Time Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {step === 0 && (
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-5"
                >
                  {dict.nameLabel}
                </label>
                <input
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (error) setError(null);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={dict.namePlaceholder}
                  aria-invalid={Boolean(error)}
                  aria-required="true"
                  aria-describedby={error ? "contact-step-error" : undefined}
                  className="w-full px-5 py-4 rounded-2xl bg-white/65 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] text-base placeholder:text-[#6E6E73]/80 focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 focus:bg-white/90 transition-all"
                />
              </div>
            )}

            {step === 1 && (
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-5"
                >
                  {dict.emailLabel}
                </label>
                <input
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (error) setError(null);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={dict.emailPlaceholder}
                  aria-invalid={Boolean(error)}
                  aria-required="true"
                  aria-describedby={error ? "contact-step-error" : undefined}
                  className="w-full px-5 py-4 rounded-2xl bg-white/65 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] text-base placeholder:text-[#6E6E73]/80 focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 focus:bg-white/90 transition-all"
                />
              </div>
            )}

            {step === 2 && (
              <div>
                <label
                  htmlFor="contact-company"
                  className="block font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-5"
                >
                  {dict.companyLabel}
                </label>
                <input
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  onKeyDown={handleKeyDown}
                  placeholder={dict.companyPlaceholder}
                  className="w-full px-5 py-4 rounded-2xl bg-white/65 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] text-base placeholder:text-[#6E6E73]/80 focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 focus:bg-white/90 transition-all"
                />
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-5">
                  {dict.serviceLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="radiogroup" aria-label={dict.serviceLabel}>
                  {dict.serviceOptions.map((opt) => {
                    const selected = form.service === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => {
                          setForm({ ...form, service: opt });
                          setError(null);
                          setStep(4);
                        }}
                        className={`text-left px-4 py-3.5 rounded-2xl text-sm font-medium transition-all flex items-center justify-between gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                          selected
                            ? "bg-[#111318] text-white shadow-sm"
                            : "bg-white/60 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] hover:bg-white/90"
                        }`}
                      >
                        <span>{opt}</span>
                        {selected && <Check className="w-4 h-4 text-[#8291EA] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-description"
                    className="block font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-4"
                  >
                    {dict.descriptionLabel}
                  </label>
                  <textarea
                    ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                    id="contact-description"
                    name="description"
                    rows={4}
                    value={form.description}
                    onChange={(e) => {
                      setForm({ ...form, description: e.target.value });
                      if (error) setError(null);
                    }}
                    placeholder={dict.descriptionPlaceholder}
                    aria-invalid={Boolean(error)}
                    aria-required="true"
                    aria-describedby={error ? "contact-step-error" : undefined}
                    className="w-full px-5 py-4 rounded-2xl bg-white/65 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] text-sm sm:text-base placeholder:text-[#6E6E73]/80 focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 focus:bg-white/90 transition-all resize-y"
                  />
                </div>

                {/* Optional quick budget pills */}
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#4A5870] mb-2.5">
                    {dict.budgetLabel}{" "}
                    <span className="normal-case tracking-normal text-[#6E6E73]">{dict.budgetOptional}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {dict.budgetOptions.map((opt) => {
                      const active = form.budget === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm({ ...form, budget: active ? "" : opt })}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                            active
                              ? "bg-[#111318] text-white"
                              : "apple-glass-pill text-[#4A5870] hover:text-[#111318]"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error && (
          <div
            id="contact-step-error"
            role="alert"
            className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-red-600"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="mt-8 pt-6 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-3">
        <div>
          {step > 0 && (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full apple-glass-pill text-xs sm:text-sm font-medium text-[#4A5870] hover:text-[#111318] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{dict.backButton}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {step === 2 && (
            <button
              type="button"
              onClick={handleSkip}
              className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-[#6E6E73] hover:text-[#111318] transition-colors"
            >
              {dict.skipButton}
            </button>
          )}

          {step < TOTAL_STEPS - 1 ? (
            <button
              key="contact-btn-next"
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111318] text-white font-medium text-sm tracking-tight hover:bg-[#245BDB] transition-colors shadow-sm"
            >
              <span>{dict.nextButton}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              key="contact-btn-submit"
              type="button"
              onClick={() => void submitForm()}
              disabled={submitting}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#245BDB] text-white font-medium text-sm tracking-tight hover:bg-[#142B52] disabled:opacity-60 transition-colors shadow-sm"
            >
              <span>{submitting ? dict.submittingButton : dict.submitButton}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
