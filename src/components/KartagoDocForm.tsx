"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  AlertCircle,
  Check,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import { getLocalizedPath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

interface KartagoDocFormProps {
  locale: Locale;
  dict: Dictionary["kartagoDocPage"]["form"];
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOTAL_STEPS = 3;

export function KartagoDocForm({ locale, dict }: KartagoDocFormProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [useCase, setUseCase] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { reducedMotion } = useMediaPreferences();

  useEffect(() => {
    if (step === 0 || step === 1) {
      const t = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [step]);

  const validateStep = (idx: number): boolean => {
    setError(null);
    if (idx === 0 && !name.trim()) {
      setError(dict.errors.nameRequired);
      requestAnimationFrame(() => inputRef.current?.focus());
      return false;
    }
    if (idx === 1 && !EMAIL_RE.test(email.trim())) {
      setError(dict.errors.emailInvalid);
      requestAnimationFrame(() => inputRef.current?.focus());
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (step < TOTAL_STEPS - 1) {
        handleNext();
      } else {
        void submitForm();
      }
    }
  };

  const submitForm = async () => {
    if (submitting) return;
    if (!validateStep(0) || !validateStep(1)) return;

    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "kartagodoc",
          locale,
          name,
          email,
          useCase,
          website: honeypot,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || dict.errors.genericError);
        return;
      }
      setDownloadUrl(data.downloadUrl || "/downloads/KartagoDoc-AI-KartagoTech.zip");
      const rawFirst = name.trim().split(/\s+/)[0] || "";
      const firstName = rawFirst
        ? rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1)
        : undefined;
      window.dispatchEvent(
        new CustomEvent("kartagodoc:unlocked", {
          detail: {
            totalDownloads: data.totalDownloads,
            firstName,
            useCase: useCase.trim() || null,
          },
        })
      );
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

  if (downloadUrl) {
    return (
      <div role="status" aria-live="polite" className="rounded-[28px] apple-glass p-7 sm:p-10 space-y-6">
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#245BDB] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#111318]">
              {dict.unlockedTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#4A5870] mt-1">
              {dict.unlockedSubtitle}
            </p>
          </div>
        </div>

        <a
          href={downloadUrl}
          download="KartagoDoc-AI-KartagoTech.zip"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#111318] text-white font-medium text-sm hover:bg-[#245BDB] transition-colors shadow-[0_14px_34px_-10px_rgba(17,19,24,0.38)]"
        >
          <Download className="w-4 h-4" />
          <span>{dict.downloadButton}</span>
        </a>

        <div className="rounded-2xl bg-white/60 border border-white/80 ring-1 ring-black/[0.05] p-5 space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#245BDB]">
            {dict.stepsTitle}
          </p>
          <ol className="space-y-2.5">
            {dict.setupSteps.map((line, i) => (
              <li key={line} className="flex items-start gap-3 text-sm text-[#111318]">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#245BDB]/10 text-[#245BDB] font-mono text-[11px] shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{line}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="pt-2 border-t border-black/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#111318]">{dict.agencyTitle}</p>
            <p className="text-xs text-[#6E6E73] mt-0.5">{dict.agencyBody}</p>
          </div>
          <Link
            href={getLocalizedPath("/contact", locale)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full apple-glass-pill text-xs font-medium text-[#111318] hover:bg-white transition-colors shrink-0 w-fit"
          >
            <span>{dict.agencyCta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-[28px] apple-glass p-7 sm:p-10 min-h-[320px] flex flex-col justify-between"
    >
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="doc-website">Website</label>
        <input
          id="doc-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center rounded-full apple-glass-pill px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#245BDB]">
            {dict.stepLabel} 0{step + 1} / 0{TOTAL_STEPS}
          </span>
          {step === 2 && (
            <span className="text-xs font-mono text-[#6E6E73]">{dict.useCaseOptional}</span>
          )}
        </div>
        <div className="h-1 w-full rounded-full bg-black/[0.06] overflow-hidden mb-8">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#245BDB] to-[#8291EA] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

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
                  htmlFor="doc-name"
                  className="block font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-5"
                >
                  {dict.nameQuestion}
                </label>
                <input
                  ref={inputRef}
                  id="doc-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={dict.namePlaceholder}
                  aria-invalid={Boolean(error)}
                  aria-required="true"
                  aria-describedby={error ? "doc-step-error" : undefined}
                  className="w-full px-5 py-4 rounded-2xl bg-white/65 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] text-base placeholder:text-[#6E6E73]/80 focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 focus:bg-white/90 transition-all"
                />
              </div>
            )}

            {step === 1 && (
              <div>
                <label
                  htmlFor="doc-email"
                  className="block font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318] mb-5"
                >
                  {dict.emailQuestion}
                </label>
                <input
                  ref={inputRef}
                  id="doc-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={dict.emailPlaceholder}
                  aria-invalid={Boolean(error)}
                  aria-required="true"
                  aria-describedby={error ? "doc-step-error" : undefined}
                  className="w-full px-5 py-4 rounded-2xl bg-white/65 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] text-base placeholder:text-[#6E6E73]/80 focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 focus:bg-white/90 transition-all"
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#111318]">
                  {dict.useCaseQuestion}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {dict.useCaseOptions.map((opt) => {
                    const selected = useCase === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setUseCase(selected ? "" : opt)}
                        className={`text-left px-4 py-3 rounded-2xl text-sm font-medium transition-all flex items-center justify-between gap-2 ${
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
                <input
                  ref={inputRef}
                  type="text"
                  value={dict.useCaseOptions.includes(useCase) ? "" : useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  placeholder={dict.useCaseCustomPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl bg-white/65 border border-white/80 ring-1 ring-black/[0.06] text-[#111318] text-sm placeholder:text-[#6E6E73]/80 focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 focus:bg-white/90 transition-all"
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error && (
          <div
            id="doc-step-error"
            role="alert"
            className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-red-600"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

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

        {step < TOTAL_STEPS - 1 ? (
          <button
            key="doc-btn-next"
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111318] text-white font-medium text-sm tracking-tight hover:bg-[#245BDB] transition-colors shadow-sm"
          >
            <span>{dict.nextButton}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            key="doc-btn-unlock"
            type="button"
            onClick={() => void submitForm()}
            disabled={submitting}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#245BDB] text-white font-medium text-sm tracking-tight hover:bg-[#142B52] disabled:opacity-60 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>{submitting ? dict.submittingButton : dict.unlockButton}</span>
          </button>
        )}
      </div>
    </form>
  );
}
