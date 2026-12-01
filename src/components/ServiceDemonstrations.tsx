"use client";

import React, { useState } from "react";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import { motion } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Database,
  FileText,
  CheckCircle2,
  ArrowRight,
  Bot,
  Layers,
  RefreshCw,
  GitBranch,
  Play,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";

interface DemoProps {
  serviceId: string;
  locale: Locale;
}

export function ServiceDemonstration({ serviceId, locale }: DemoProps) {
  switch (serviceId) {
    case "web-development":
      return <WebMobileDemo locale={locale} />;
    case "custom-software":
      return <CustomSoftwareDemo locale={locale} />;
    case "ai-automation":
      return <AiAssistantDemo locale={locale} />;
    case "rpa-automation":
      return <AutomationWorkflowDemo locale={locale} />;
    case "digital-transformation":
      return <DigitalTransformationDemo locale={locale} />;
    default:
      return <WebMobileDemo locale={locale} />;
  }
}

function WebMobileDemo({ locale }: { locale: Locale }) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const isFr = locale === "fr";

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B1018] border border-white/12 ring-1 ring-black/[0.06] shadow-[0_24px_60px_-24px_rgba(11,16,24,0.45)] p-5 sm:p-6 flex flex-col justify-between h-full min-h-[430px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA]">
          {isFr ? "APERÇU RESPONSIVE" : "RESPONSIVE INTERFACE"}
        </span>
        <div className="flex items-center border border-white/15 bg-white/[0.03]">
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            className={`px-2.5 py-1 text-[11px] font-mono flex items-center gap-1.5 transition-colors ${
              viewport === "desktop"
                ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            className={`px-2.5 py-1 text-[11px] font-mono flex items-center gap-1.5 transition-colors ${
              viewport === "mobile"
                ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-2">
        <motion.div
          layout
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={`bg-[#F7F6F2] text-[#111318] border border-white/20 overflow-hidden shadow-xl ${
            viewport === "desktop" ? "w-full" : "w-[220px]"
          }`}
        >
          {/* Browser / App Chrome */}
          <div className="px-3.5 py-2 border-b border-[#111318]/10 bg-white flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#111318]/20" />
              <span className="w-2 h-2 rounded-full bg-[#111318]/20" />
              <span className="w-2 h-2 rounded-full bg-[#8291EA]" />
            </div>
            <span className="text-[9px] font-mono text-[#5F6675]">
              app.client-platform.io
            </span>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#245BDB]">
                {isFr ? "PORTAIL CLIENT" : "CLIENT PORTAL"}
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#111318] text-white">
                EN · FR
              </span>
            </div>

            <div className="font-display text-sm sm:text-base font-medium leading-snug text-[#111318]">
              {isFr
                ? "Architecture web claire, rapide et multilingue."
                : "Clean, fast, multilingual web architecture."}
            </div>

            <div
              className={`grid gap-2 ${
                viewport === "desktop" ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1"
              }`}
            >
              {[
                isFr ? "Catalogue" : "Catalog",
                isFr ? "Commandes" : "Orders",
                isFr ? "Compte" : "Account",
              ].map((card, i) => (
                <div
                  key={card}
                  className="p-2.5 bg-white border border-[#111318]/10"
                >
                  <span className="block text-[9px] font-mono text-[#8291EA] mb-1">
                    0{i + 1}
                  </span>
                  <span className="text-[11px] font-medium text-[#111318]">
                    {card}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/55">
        <span>{isFr ? "WEB & MOBILE ADAPTATIF" : "ADAPTIVE WEB & MOBILE"}</span>
        <span className="text-[#8291EA]">SSR · ACCESSIBLE · SEO</span>
      </div>
    </div>
  );
}

function CustomSoftwareDemo({ locale }: { locale: Locale }) {
  const [tab, setTab] = useState<"ops" | "apis">("ops");
  const isFr = locale === "fr";

  const modules =
    tab === "ops"
      ? [
          {
            code: "MOD-01",
            title: isFr ? "Gestion des Commandes" : "Order Management",
            state: isFr ? "Synchronisé" : "Synced",
          },
          {
            code: "MOD-02",
            title: isFr ? "Planification & Stocks" : "Scheduling & Inventory",
            state: isFr ? "Temps réel" : "Real-time",
          },
          {
            code: "MOD-03",
            title: isFr ? "Facturation & Droits" : "Billing & Permissions",
            state: isFr ? "Contrôlé" : "Role-based",
          },
          {
            code: "MOD-04",
            title: isFr ? "Rapports Direction" : "Executive Reporting",
            state: isFr ? "Structuré" : "Structured",
          },
        ]
      : [
          {
            code: "API-01",
            title: "ERP / Accounting Bridge",
            state: "REST · JSON",
          },
          {
            code: "API-02",
            title: isFr ? "Passerelle Paiement" : "Payment Gateway",
            state: "Webhooks",
          },
          {
            code: "API-03",
            title: isFr ? "Synchronisation CRM" : "CRM Sync Service",
            state: "Bidirectional",
          },
          {
            code: "API-04",
            title: isFr ? "Journal d'Audit" : "Audit & Event Log",
            state: "Immutable",
          },
        ];

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B1018] border border-white/12 ring-1 ring-black/[0.06] shadow-[0_24px_60px_-24px_rgba(11,16,24,0.45)] p-5 sm:p-6 flex flex-col justify-between h-full min-h-[430px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA]">
          {isFr ? "CONSOLE MÉTIER CONNECTÉE" : "CONNECTED OPERATIONS CONSOLE"}
        </span>
        <div className="flex items-center border border-white/15 bg-white/[0.03]">
          <button
            type="button"
            onClick={() => setTab("ops")}
            className={`px-2.5 py-1 text-[11px] font-mono transition-colors ${
              tab === "ops"
                ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            {isFr ? "Opérations" : "Operations"}
          </button>
          <button
            type="button"
            onClick={() => setTab("apis")}
            className={`px-2.5 py-1 text-[11px] font-mono transition-colors ${
              tab === "apis"
                ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            APIs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto">
        {modules.map((mod) => (
          <motion.div
            key={mod.code}
            initial={{ opacity: 0.6, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="p-4 bg-[#111520] border border-white/10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono text-[#8291EA]">
                {mod.code}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-white/5 border border-white/10 text-white/75">
                {mod.state}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#8291EA] shrink-0" />
              <p className="text-sm font-medium text-white">{mod.title}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pt-3 mt-5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/55">
        <span>{isFr ? "PLATEFORME SUR MESURE" : "CUSTOM PLATFORM CORE"}</span>
        <span className="text-[#8291EA]">MULTI-TENANT · ROLE-BASED</span>
      </div>
    </div>
  );
}

function AiAssistantDemo({ locale }: { locale: Locale }) {
  const isFr = locale === "fr";
  const prompts = isFr
    ? [
        {
          q: "Résumer les clauses de confidentialité du dossier client",
          a: "L'article 4.2 limite le partage des données aux sous-traitants agréés et impose une conservation locale chiffrée.",
          source: "Contrat_Cadre_2025.pdf — p. 12, § 4.2",
        },
        {
          q: "Comment intégrer l'assistant sur notre portail client ?",
          a: "L'assistant s'intègre via un extrait HTML/JS isolé par locataire, connecté uniquement à votre base documentaire vérifiée.",
          source: "Architecture_ChatbotPro.md — Section Embed",
        },
      ]
    : [
        {
          q: "Summarize confidentiality clauses in the client file",
          a: "Clause 4.2 restricts data sharing to approved processors and requires encrypted local retention with explicit audit logging.",
          source: "Master_Agreement_2025.pdf — p. 12, § 4.2",
        },
        {
          q: "How is the assistant embedded on our client portal?",
          a: "The assistant deploys via a tenant-isolated HTML/JS snippet, grounded strictly in your verified knowledge base.",
          source: "ChatbotPro_Architecture.md — Embed Spec",
        },
      ];

  const [selected, setSelected] = useState(0);
  const current = prompts[selected];

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B1018] border border-white/12 ring-1 ring-black/[0.06] shadow-[0_24px_60px_-24px_rgba(11,16,24,0.45)] p-5 sm:p-6 flex flex-col justify-between h-full min-h-[430px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA] flex items-center gap-2">
          <Bot className="w-3.5 h-3.5" />
          <span>{isFr ? "ASSISTANT IA ANCRÉ RAG" : "RAG-GROUNDED AI ASSISTANT"}</span>
        </span>
        <span className="text-[10px] font-mono px-2 py-0.5 bg-[#8291EA]/15 text-[#8291EA] border border-[#8291EA]/30">
          {isFr ? "SOURCES VÉRIFIÉES" : "VERIFIED CITATIONS"}
        </span>
      </div>

      {/* Clickable Prompt Selector */}
      <div className="space-y-2 mb-4">
        <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-white/45">
          {isFr ? "Sélectionner une requête :" : "Select a query:"}
        </p>
        <div className="grid grid-cols-1 gap-2">
          {prompts.map((item, idx) => (
            <button
              key={item.q}
              type="button"
              onClick={() => setSelected(idx)}
              className={`text-left px-3.5 py-2.5 text-xs border transition-colors ${
                selected === idx
                  ? "bg-[#8291EA]/15 border-[#8291EA] text-white"
                  : "bg-[#111520] border-white/10 text-white/65 hover:text-white"
              }`}
            >
              “{item.q}”
            </button>
          ))}
        </div>
      </div>

      {/* Assistant Output + Citation */}
      <motion.div
        key={selected}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="p-4 bg-[#111520] border border-white/12 space-y-3 my-auto"
      >
        <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
          {current.a}
        </p>
        <div className="pt-2.5 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-[#8291EA]">
          <FileText className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{current.source}</span>
        </div>
      </motion.div>

      <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/55">
        <span>{isFr ? "GARDE-FOUS & CONFIDENTIALITÉ" : "GUARDRAILS & PRIVACY"}</span>
        <span className="text-[#8291EA]">RAG · LOCAL / CLOUD</span>
      </div>
    </div>
  );
}

function AutomationWorkflowDemo({ locale }: { locale: Locale }) {
  const isFr = locale === "fr";
  const { reducedMotion: shouldReduceMotion } = useMediaPreferences();
  const [activeStep, setActiveStep] = useState(0);

  const steps = isFr
    ? [
        { code: "01", name: "Portail Web", detail: "Capture formulaire & pièces" },
        { code: "02", name: "Extraction PDF", detail: "Parsing & contrôle champs" },
        { code: "03", name: "Validation", detail: "Règles métier & déduplication" },
        { code: "04", name: "ERP & Rapport", detail: "Saisie & diffusion planifiée" },
      ]
    : [
        { code: "01", name: "Web Portal", detail: "Form & attachment capture" },
        { code: "02", name: "Document Parse", detail: "Structured field extraction" },
        { code: "03", name: "Validation", detail: "Business rules & deduplication" },
        { code: "04", name: "ERP & Report", detail: "Sync & scheduled distribution" },
      ];

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B1018] border border-white/12 ring-1 ring-black/[0.06] shadow-[0_24px_60px_-24px_rgba(11,16,24,0.45)] p-5 sm:p-6 flex flex-col justify-between h-full min-h-[430px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA] flex items-center gap-2">
          <GitBranch className="w-3.5 h-3.5" />
          <span>{isFr ? "PIPELINE D'AUTOMATISATION" : "AUTOMATION PIPELINE"}</span>
        </span>
        <button
          type="button"
          onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
          className="px-2.5 py-1 text-[11px] font-mono bg-[#8291EA] text-[#0B1018] font-semibold flex items-center gap-1.5 hover:bg-[#9aa6f0] transition-colors"
        >
          <Play className="w-3 h-3" />
          <span>{isFr ? "Étape suivante" : "Advance step"}</span>
        </button>
      </div>

      <div className="space-y-3 my-auto">
        {steps.map((step, idx) => {
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <button
              key={step.code}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`w-full text-left p-3.5 border transition-all flex items-center justify-between gap-3 ${
                isCurrent
                  ? "bg-[#8291EA]/15 border-[#8291EA]"
                  : "bg-[#111520] border-white/10 hover:border-white/25"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`text-xs font-mono px-2 py-0.5 shrink-0 ${
                    isCurrent
                      ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                      : "bg-white/5 text-white/60"
                  }`}
                >
                  {step.code}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {step.name}
                  </p>
                  <p className="text-xs text-white/55 truncate">{step.detail}</p>
                </div>
              </div>
              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-[#8291EA]" />
                ) : isCurrent ? (
                  <motion.span
                    animate={shouldReduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="text-[10px] font-mono text-[#8291EA]"
                  >
                    ACTIVE
                  </motion.span>
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 text-white/30" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/55">
        <span>{isFr ? "EXÉCUTION DÉTERMINISTE" : "DETERMINISTIC EXECUTION"}</span>
        <span className="text-[#8291EA]">IDEMPOTENT · AUDIT LOGGED</span>
      </div>
    </div>
  );
}

function DigitalTransformationDemo({ locale }: { locale: Locale }) {
  const isFr = locale === "fr";
  const [mode, setMode] = useState<"before" | "after">("after");

  const nodes = isFr
    ? ["Tableurs", "E-mails", "Outils Métier", "Portail Client"]
    : ["Spreadsheets", "Emails", "Back-Office", "Client Portal"];

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B1018] border border-white/12 ring-1 ring-black/[0.06] shadow-[0_24px_60px_-24px_rgba(11,16,24,0.45)] p-5 sm:p-6 flex flex-col justify-between h-full min-h-[430px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8291EA] flex items-center gap-2">
          <Layers className="w-3.5 h-3.5" />
          <span>{isFr ? "ÉCOSYSTÈME CONNECTÉ" : "CONNECTED ECOSYSTEM"}</span>
        </span>
        <div className="flex items-center border border-white/15 bg-white/[0.03]">
          <button
            type="button"
            onClick={() => setMode("before")}
            className={`px-2.5 py-1 text-[11px] font-mono transition-colors ${
              mode === "before"
                ? "bg-white text-[#0B1018] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            {isFr ? "Avant" : "Before"}
          </button>
          <button
            type="button"
            onClick={() => setMode("after")}
            className={`px-2.5 py-1 text-[11px] font-mono transition-colors ${
              mode === "after"
                ? "bg-[#8291EA] text-[#0B1018] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            {isFr ? "Après" : "After"}
          </button>
        </div>
      </div>

      <div className="my-auto space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {nodes.map((node, idx) => (
            <motion.div
              key={node}
              layout
              transition={{ duration: 0.3 }}
              className={`p-3.5 border ${
                mode === "after"
                  ? "bg-[#111520] border-[#8291EA]/45"
                  : "bg-[#111520]/50 border-dashed border-white/20"
              }`}
            >
              <span className="block text-[10px] font-mono text-white/45 mb-1">
                0{idx + 1}
              </span>
              <p className="text-xs sm:text-sm font-medium text-white">
                {node}
              </p>
              <p className="text-[10px] font-mono mt-1.5 text-[#8291EA]">
                {mode === "after"
                  ? isFr
                    ? "● Synchronisé"
                    : "● Connected"
                  : isFr
                  ? "○ Silo manuel"
                  : "○ Manual silo"}
              </p>
            </motion.div>
          ))}
        </div>

        <div
          className={`p-4 border text-center transition-colors ${
            mode === "after"
              ? "bg-[#8291EA]/15 border-[#8291EA] text-white"
              : "bg-white/[0.02] border-white/10 text-white/45"
          }`}
        >
          <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-[0.12em]">
            <RefreshCw className="w-3.5 h-3.5 text-[#8291EA]" />
            <span>
              {mode === "after"
                ? isFr
                  ? "Source de Vérité Unique — Flux Unifiés"
                  : "Single Source of Truth — Unified Workflows"
                : isFr
                ? "Saisies manuelles dispersées entre outils"
                : "Fragmented manual handoffs across tools"}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/55">
        <span>{isFr ? "MODERNISATION PROGRESSIVE" : "PHASED MODERNIZATION"}</span>
        <span className="text-[#8291EA]">ZERO DISRUPTION</span>
      </div>
    </div>
  );
}
