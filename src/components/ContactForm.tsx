"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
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

export function ContactForm({ dict, preSelectedService }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    service: preSelectedService ?? "",
    budget: "",
    description: "",
  });

  // Keep service field in sync when parent sends a pre-selection
  useEffect(() => {
    if (preSelectedService) {
      setForm((prev) => ({ ...prev, service: preSelectedService }));
    }
  }, [preSelectedService]);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [submittedMode, setSubmittedMode] = useState<"email" | "development_fallback" | null>(
    null
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = dict.errors.nameRequired;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = dict.errors.emailInvalid;
    }
    if (!form.service.trim()) {
      nextErrors.service = dict.errors.serviceRequired;
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description = dict.errors.descriptionRequired;
    }

    setErrors(nextErrors);
    const firstKey = (Object.keys(nextErrors) as Array<keyof FormState>)[0];
    if (firstKey) {
      const idMap: Record<keyof FormState, string> = {
        name: "contact-name",
        email: "contact-email",
        company: "contact-company",
        service: "contact-service",
        budget: "contact-budget",
        description: "contact-description",
      };
      requestAnimationFrame(() => document.getElementById(idMap[firstKey])?.focus());
    }
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setServerError(data.error || dict.errors.genericError);
        return;
      }

      setSubmittedMode(data.mode || "development_fallback");
      setForm({ ...initialState, service: preSelectedService ?? "" });
      setErrors({});
    } catch {
      setServerError(dict.errors.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedMode) {
    return (
      <div role="status" aria-live="polite" className="rounded-[28px] bg-white border border-black/[0.08] shadow-[0_14px_40px_-18px_rgba(11,16,24,0.10)] p-8 sm:p-10">
        <div className="flex items-start gap-4 mb-6">
          <CheckCircle2 className="w-6 h-6 text-[#245BDB] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-2xl font-medium text-[#111318] mb-2">
              {dict.successTitle}
            </h2>
            <p className="text-[#6E6E73] text-base leading-relaxed">
              {dict.successMessage}
            </p>
          </div>
        </div>

        {submittedMode === "development_fallback" && (
          <p className="rounded-xl text-xs font-mono text-[#6E6E73] bg-[#F5F5F7] border border-black/[0.07] p-3.5 mb-6">
            {dict.devNote}
          </p>
        )}

        <button
          type="button"
          onClick={() => setSubmittedMode(null)}
          className="px-6 py-3 rounded-full border border-[#111318] text-[#111318] text-sm font-medium hover:bg-[#111318] hover:text-white transition-colors"
        >
          {dict.resetButton}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-[28px] bg-white border border-black/[0.08] shadow-[0_14px_40px_-18px_rgba(11,16,24,0.10)] p-7 sm:p-10 space-y-6"
    >
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 text-red-900 text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech, bots fill it */}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono uppercase tracking-[0.12em] text-[#111318] mb-2"
          >
            {dict.nameLabel} *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={dict.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-required="true"
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-black/[0.08] text-[#111318] text-sm placeholder:text-[#6E6E73]/80 focus:outline-none focus:border-[#245BDB] focus:ring-4 focus:ring-[#245BDB]/10 focus:bg-white transition-all"
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-600">{errors.name}</p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono uppercase tracking-[0.12em] text-[#111318] mb-2"
          >
            {dict.emailLabel} *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={dict.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-required="true"
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-black/[0.08] text-[#111318] text-sm placeholder:text-[#6E6E73]/80 focus:outline-none focus:border-[#245BDB] focus:ring-4 focus:ring-[#245BDB]/10 focus:bg-white transition-all"
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Company */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-mono uppercase tracking-[0.12em] text-[#111318] mb-2"
          >
            {dict.companyLabel}
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder={dict.companyPlaceholder}
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-black/[0.08] text-[#111318] text-sm placeholder:text-[#6E6E73]/80 focus:outline-none focus:border-[#245BDB] focus:ring-4 focus:ring-[#245BDB]/10 focus:bg-white transition-all"
          />
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-mono uppercase tracking-[0.12em] text-[#111318] mb-2"
          >
            {dict.serviceLabel} *
          </label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            aria-invalid={Boolean(errors.service)}
            aria-required="true"
            aria-describedby={errors.service ? "contact-service-error" : undefined}
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-black/[0.08] text-[#111318] text-sm focus:outline-none focus:border-[#245BDB] focus:ring-4 focus:ring-[#245BDB]/10 focus:bg-white transition-all"
          >
            <option value="">{dict.servicePlaceholder}</option>
            {dict.serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="contact-service-error" role="alert" className="mt-1.5 text-xs text-red-600">{errors.service}</p>
          )}
        </div>
      </div>

      {/* Estimated Budget (Optional) */}
      <div>
        <label
          htmlFor="contact-budget"
          className="block text-xs font-mono uppercase tracking-[0.12em] text-[#111318] mb-2"
        >
          {dict.budgetLabel}{" "}
          <span className="text-[#5F6675] normal-case tracking-normal">
            {dict.budgetOptional}
          </span>
        </label>
        <select
          id="contact-budget"
          name="budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-black/[0.08] text-[#111318] text-sm focus:outline-none focus:border-[#245BDB] focus:ring-4 focus:ring-[#245BDB]/10 focus:bg-white transition-all"
        >
          <option value="">{dict.budgetPlaceholder}</option>
          {dict.budgetOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="contact-description"
          className="block text-xs font-mono uppercase tracking-[0.12em] text-[#111318] mb-2"
        >
          {dict.descriptionLabel} *
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder={dict.descriptionPlaceholder}
          aria-invalid={Boolean(errors.description)}
            aria-required="true"
            aria-describedby={errors.description ? "contact-description-error" : undefined}
          className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-black/[0.08] text-[#111318] text-sm placeholder:text-[#6E6E73]/80 focus:outline-none focus:border-[#245BDB] focus:ring-4 focus:ring-[#245BDB]/10 focus:bg-white transition-all resize-y"
        />
        {errors.description && (
          <p id="contact-description-error" role="alert" className="mt-1.5 text-xs text-red-600">{errors.description}</p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#111318] text-white font-medium text-sm tracking-tight hover:bg-[#245BDB] disabled:opacity-60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
        >
          <span>{submitting ? dict.submittingButton : dict.submitButton}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
