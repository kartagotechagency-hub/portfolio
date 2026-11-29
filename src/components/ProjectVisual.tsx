"use client";

import React, { useState } from "react";
import {
  QrCode,
  Printer,
  Bot,
  Code2,
  Scale,
  FileSearch,
  Globe,
  BookOpen,
  PhoneCall,
  AudioLines,
  Workflow,
  FileSpreadsheet,
} from "lucide-react";

interface ProjectVisualProps {
  type:
    | "restaurant"
    | "chatbotpro"
    | "lexassist"
    | "elearning"
    | "voice-agent"
    | "rpa-workflow";
  mockupLabel: string;
  interactive?: boolean;
  interactiveHint?: string;
  className?: string;
}

/**
 * Editorial, Swiss-styled system previews for KartagoTech's portfolio projects.
 * Supports an interactive mode for case study pages so visitors can explore
 * live product states without leaving the walkthrough.
 */
export function ProjectVisual({
  type,
  mockupLabel,
  interactive = false,
  interactiveHint,
  className = "",
}: ProjectVisualProps) {
  return (
    <div
      className={`relative w-full aspect-[16/10] bg-[#111318] border border-[#111318]/15 overflow-hidden group ${
        interactive ? "select-text" : "select-none"
      } ${className}`}
    >
      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#111318]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8291EA]" />
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-white/75">
            {mockupLabel}
          </span>
        </div>
        <span className="text-[10px] font-mono text-[#8291EA]/90 hidden sm:inline">
          {interactive && interactiveHint ? interactiveHint : "KARTAGOTECH // SYSTEM"}
        </span>
      </div>

      {/* Visual Body */}
      <div className="relative z-10 h-[calc(100%-41px)] p-4 sm:p-6 md:p-8 flex items-center justify-center">
        {type === "restaurant" && <RestaurantMockup interactive={interactive} />}
        {type === "chatbotpro" && <ChatbotProMockup interactive={interactive} />}
        {type === "lexassist" && <LexAssistMockup interactive={interactive} />}
        {type === "elearning" && <ElearningMockup interactive={interactive} />}
        {type === "voice-agent" && <VoiceAgentMockup interactive={interactive} />}
        {type === "rpa-workflow" && <RpaWorkflowMockup interactive={interactive} />}
      </div>
    </div>
  );
}

type TicketStatus = "NEW" | "PREP" | "READY";

function RestaurantMockup({ interactive }: { interactive: boolean }) {
  const [ticketStatuses, setTicketStatuses] = useState<Record<string, TicketStatus>>({
    "#104": "PREP",
    "#105": "NEW",
  });

  function cycleTicket(id: string) {
    if (!interactive) return;
    setTicketStatuses((prev) => {
      const current = prev[id];
      const next: TicketStatus =
        current === "NEW" ? "PREP" : current === "PREP" ? "READY" : "NEW";
      return { ...prev, [id]: next };
    });
  }

  return (
    <div className="w-full h-full grid grid-cols-12 gap-3 sm:gap-4 transition-transform duration-500 group-hover:scale-[1.01]">
      <div className="col-span-5 bg-[#F5F5F2] text-[#111318] p-3 sm:p-4 flex flex-col justify-between border border-white/10">
        <div>
          <div className="flex items-center justify-between border-b border-[#111318]/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#777777]">
              QR Table · 08
            </span>
            <QrCode className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>
          <p className="text-xs sm:text-sm font-semibold tracking-tight mb-2">
            Order Management
          </p>
          <div className="space-y-1.5 text-[10px] sm:text-[11px]">
            <div className="flex justify-between py-1 border-b border-[#111318]/8">
              <span>2x Entrée Saison</span>
              <span className="font-mono text-[#777777]">{ticketStatuses["#104"]}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#111318]/8">
              <span>1x Plat Signature</span>
              <span className="font-mono text-[#8291EA]">KDS</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Table 08 · Dine-In</span>
              <span className="font-mono text-[#111318]">PAID</span>
            </div>
          </div>
        </div>
        <div className="pt-2 border-t border-[#111318]/10 flex items-center justify-between text-[10px] font-mono text-[#777777]">
          <span>ORDER SYNC</span>
          <span className="text-[#111318] font-medium">ACTIVE</span>
        </div>
      </div>

      <div className="col-span-7 bg-[#1A1D24] border border-white/12 p-3 sm:p-4 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
              Kitchen Display (KDS)
            </span>
            <Printer className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {(["#104", "#105"] as const).map((id) => {
              const status = ticketStatuses[id];
              const isReady = status === "READY";
              return (
                <button
                  key={id}
                  type="button"
                  disabled={!interactive}
                  onClick={() => cycleTicket(id)}
                  className={`text-left border p-2.5 transition-colors ${
                    interactive
                      ? "cursor-pointer hover:border-[#8291EA]/60"
                      : "cursor-default"
                  } ${
                    isReady
                      ? "border-[#8291EA] bg-[#8291EA]/12"
                      : "border-white/10 bg-[#111318]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#8291EA] mb-1.5">
                    <span>TICKET {id}</span>
                    <span>{status}</span>
                  </div>
                  <div className="space-y-1 text-[10px] text-white/80">
                    <p>{id === "#104" ? "• Table 04 — Main" : "• QR Takeaway"}</p>
                    <p>{id === "#104" ? "• Table 04 — Side" : "• Thermal queued"}</p>
                  </div>
                  {interactive && (
                    <p className="mt-2 text-[9px] font-mono text-white/45">
                      Click to advance →
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] font-mono">
          <span className="text-white/50">SALES REPORTING</span>
          <span className="px-2 py-0.5 bg-[#8291EA]/15 text-[#8291EA] border border-[#8291EA]/30">
            SHIFT SUMMARY
          </span>
        </div>
      </div>
    </div>
  );
}

const CHATBOT_PRESETS = [
  {
    name: "Periwinkle",
    accent: "#8291EA",
    tenant: "org_94a2",
    tone: "Concise",
    reply: "Yes. Each tenant has isolated docs, tone, and one-line JS embed.",
  },
  {
    name: "Cobalt",
    accent: "#245BDB",
    tenant: "org_legal_07",
    tone: "Formal",
    reply: "All responses are scoped strictly to your tenant's indexed documents.",
  },
];

function ChatbotProMockup({ interactive }: { interactive: boolean }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = CHATBOT_PRESETS[presetIdx];

  return (
    <div className="w-full h-full grid grid-cols-12 gap-3 sm:gap-4 transition-transform duration-500 group-hover:scale-[1.01]">
      <div className="col-span-6 bg-[#1A1D24] border border-white/12 p-3 sm:p-4 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
              Tenant Workspace
            </span>
            <Code2 className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>

          {interactive && (
            <div className="flex items-center gap-1.5 mb-2.5">
              {CHATBOT_PRESETS.map((item, idx) => (
                <button
                  key={item.tenant}
                  type="button"
                  onClick={() => setPresetIdx(idx)}
                  className={`px-2 py-1 text-[9px] font-mono uppercase border transition-colors ${
                    presetIdx === idx
                      ? "border-[#8291EA] bg-[#8291EA]/20 text-white"
                      : "border-white/15 text-white/55 hover:text-white"
                  }`}
                >
                  {item.tone}
                </button>
              ))}
            </div>
          )}

          <div className="space-y-2 text-[10px] sm:text-[11px] mb-3">
            <div
              className="flex items-center justify-between p-2 border bg-white/5"
              style={{ borderColor: preset.accent }}
            >
              <span>Brand Accent</span>
              <span className="font-mono" style={{ color: preset.accent }}>
                {preset.accent}
              </span>
            </div>
            <div className="p-2 border border-white/10 bg-[#111318] font-mono text-[9px] sm:text-[10px] text-white/80 leading-relaxed overflow-hidden">
              {`<script src="cdn.chatbotpro.io/w.js"`}
              <br />
              {`  data-tenant="${preset.tenant}" async />`}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[10px] font-mono text-white/50">
          <span>ISOLATED TENANT</span>
          <span className="text-[#8291EA]">HTML/JS SNIPPET</span>
        </div>
      </div>

      <div className="col-span-6 bg-[#F5F5F2] text-[#111318] p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#111318]/10 pb-2">
          <div className="flex items-center gap-2">
            <Bot className="w-3.5 h-3.5" style={{ color: preset.accent }} strokeWidth={1.75} />
            <span className="text-xs font-semibold">ChatbotPro Widget</span>
          </div>
          <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-[#111318] text-white">
            LIVE
          </span>
        </div>

        <div className="space-y-2.5 my-2 text-[10px] sm:text-[11px]">
          <div className="bg-white border border-[#111318]/10 p-2 ml-6">
            <p>Can we customize the assistant per domain?</p>
          </div>
          <div
            className="text-white p-2.5 mr-4 border-l-2"
            style={{ backgroundColor: "#111318", borderLeftColor: preset.accent }}
          >
            <p className="text-white/90 leading-relaxed">{preset.reply}</p>
          </div>
        </div>

        <div className="border-t border-[#111318]/10 pt-2 flex items-center justify-between text-[10px] font-mono text-[#777777]">
          <span>MULTI-TENANT SAAS</span>
          <span className="text-[#111318]">EMBEDDED</span>
        </div>
      </div>
    </div>
  );
}

const LEX_DOCS = [
  {
    tag: "CLIENT DOSSIER",
    name: "Commercial Lease §4.2",
    answer: "Notice period requires 90 days written delivery prior to renewal.",
    cite: "CITE: Lease_Agreement.pdf · Page 12, Clause 4.2",
  },
  {
    tag: "LOCAL RAG INDEX",
    name: "Case_Brief_2026.pdf",
    answer: "Indemnity cap is limited to 12 months of recurring service fees.",
    cite: "CITE: Case_Brief_2026.pdf · Page 4, Section 2.1",
  },
];

function LexAssistMockup({ interactive }: { interactive: boolean }) {
  const [docIdx, setDocIdx] = useState(0);
  const [webSearch, setWebSearch] = useState(false);
  const doc = LEX_DOCS[docIdx];

  return (
    <div className="w-full h-full grid grid-cols-12 gap-3 sm:gap-4 transition-transform duration-500 group-hover:scale-[1.01]">
      <div className="col-span-5 bg-[#1A1D24] border border-white/12 p-3 sm:p-4 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
              Local Vault
            </span>
            <Scale className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>
          <div className="space-y-2 text-[10px] sm:text-[11px]">
            {LEX_DOCS.map((item, idx) => {
              const active = docIdx === idx;
              return (
                <button
                  key={item.name}
                  type="button"
                  disabled={!interactive}
                  onClick={() => setDocIdx(idx)}
                  className={`w-full text-left p-2 border transition-colors ${
                    interactive ? "cursor-pointer" : "cursor-default"
                  } ${
                    active
                      ? "border-[#8291EA]/60 bg-[#8291EA]/12"
                      : "border-white/10 bg-[#111318] hover:border-white/25"
                  }`}
                >
                  <p
                    className={`font-mono text-[9px] mb-0.5 ${
                      active ? "text-[#8291EA]" : "text-white/40"
                    }`}
                  >
                    {item.tag}
                  </p>
                  <p className="text-white/90 truncate">{item.name}</p>
                </button>
              );
            })}
          </div>
        </div>
        <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[10px] font-mono text-white/50">
          <span>ON-DEVICE</span>
          <span className="text-[#8291EA]">PRIVATE</span>
        </div>
      </div>

      <div className="col-span-7 bg-[#F5F5F2] text-[#111318] p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#111318]/10 pb-2">
          <div className="flex items-center gap-2">
            <FileSearch className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-xs font-semibold">LexAssist Desktop</span>
          </div>
          <button
            type="button"
            disabled={!interactive}
            onClick={() => setWebSearch((v) => !v)}
            className={`inline-flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 border transition-colors ${
              webSearch
                ? "border-[#245BDB] bg-[#245BDB]/10 text-[#245BDB]"
                : "border-[#111318]/20 text-[#777777]"
            }`}
          >
            <Globe className="w-2.5 h-2.5" /> WEB: {webSearch ? "ON" : "OPT"}
          </button>
        </div>

        <div className="space-y-2 my-2 text-[10px] sm:text-[11px]">
          <div className="bg-white border border-[#111318]/10 p-2.5">
            <p className="text-[#111318] leading-relaxed">{doc.answer}</p>
            <p className="mt-1.5 text-[9px] font-mono text-[#8291EA]">
              {doc.cite}
            </p>
          </div>
        </div>

        <div className="border-t border-[#111318]/10 pt-2 flex items-center justify-between text-[10px] font-mono text-[#777777]">
          <span>SOURCE CITATIONS</span>
          <span className="text-[#111318]">VERIFIED</span>
        </div>
      </div>
    </div>
  );
}

const ELEARNING_STEPS = [
  { label: "01. Social Inquiry", tag: "MANYCHAT", detail: "Auto-qualify lead → Send course registration link" },
  { label: "02. Course Onboarding", tag: "WP LMS", detail: "Learner enrolled → Unlock Modules 01–06 & quizzes" },
];

function ElearningMockup({ interactive }: { interactive: boolean }) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = ELEARNING_STEPS[stepIdx];

  return (
    <div className="w-full h-full grid grid-cols-12 gap-3 sm:gap-4 transition-transform duration-500 group-hover:scale-[1.01]">
      <div className="col-span-5 bg-[#F5F5F2] text-[#111318] p-3 sm:p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#111318]/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#777777]">
              WordPress + LMS
            </span>
            <Globe className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>
          <p className="text-xs sm:text-sm font-semibold tracking-tight mb-2">
            Course Catalog
          </p>
          <div className="space-y-2 text-[10px] sm:text-[11px]">
            <div className="p-2 bg-white border border-[#111318]/10">
              <p className="font-medium">WordPress LMS Plugin</p>
              <p className="text-[#777777] text-[9px] font-mono mt-0.5">
                MODULES · QUIZZES
              </p>
            </div>
            <div className="p-2 bg-white border border-[#111318]/10">
              <p className="font-medium">Learner Portal</p>
              <p className="text-[#777777] text-[9px] font-mono mt-0.5">
                ENROLLMENT · ACCESS
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-[#111318]/10 pt-2 flex items-center justify-between text-[10px] font-mono text-[#777777]">
          <span>CMS + PLUGINS</span>
          <span className="text-[#111318]">WORDPRESS</span>
        </div>
      </div>

      <div className="col-span-7 bg-[#1A1D24] border border-white/12 p-3 sm:p-4 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
              ManyChat Social Automation
            </span>
            <BookOpen className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>
          <div className="border border-[#8291EA]/40 bg-[#8291EA]/10 p-3 mb-2.5">
            <p className="text-[9px] font-mono text-[#8291EA] mb-1">
              TRIGGER // {current.tag}
            </p>
            <p className="text-xs text-white/90">{current.detail}</p>
          </div>
          <div className="space-y-1.5 text-[10px] text-white/75">
            {ELEARNING_STEPS.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                disabled={!interactive}
                onClick={() => setStepIdx(idx)}
                className={`w-full flex justify-between px-2 py-1 transition-colors ${
                  interactive ? "cursor-pointer hover:bg-white/5" : "cursor-default"
                } ${stepIdx === idx ? "bg-white/5 text-white" : "text-white/60"}`}
              >
                <span>{s.label}</span>
                <span className="font-mono text-[#8291EA]">{s.tag}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[10px] font-mono">
          <span className="text-white/50">SOCIAL FUNNEL</span>
          <span className="text-[#8291EA]">AUTOMATED</span>
        </div>
      </div>
    </div>
  );
}

const VOICE_STATES = ["LISTENING", "BARGE-IN", "RESPONDING"] as const;

function VoiceAgentMockup({ interactive }: { interactive: boolean }) {
  const [stateIdx, setStateIdx] = useState(0);
  const stateLabel = VOICE_STATES[stateIdx];

  return (
    <div className="w-full h-full grid grid-cols-12 gap-3 sm:gap-4 transition-transform duration-500 group-hover:scale-[1.01]">
      <div className="col-span-5 bg-[#1A1D24] border border-white/12 p-3 sm:p-4 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
              SIP Telephony
            </span>
            <PhoneCall className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>
          <div className="space-y-2 text-[10px] sm:text-[11px]">
            <div className="p-2 border border-white/10 bg-[#111318] flex items-center justify-between">
              <span>Asterisk Trunk</span>
              <span className="font-mono text-[#8291EA]">RTP</span>
            </div>
            <div className="p-2 border border-white/10 bg-[#111318] flex items-center justify-between">
              <span>FastAPI Bridge</span>
              <span className="font-mono text-white/70">WS</span>
            </div>
            <div className="p-2 border border-[#8291EA]/40 bg-[#8291EA]/10 flex items-center justify-between">
              <span>OpenAI Realtime</span>
              <span className="font-mono text-[#8291EA]">STREAM</span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[10px] font-mono text-white/50">
          <span>AUDIO BRIDGE</span>
          <span className="text-[#8291EA]">FULL-DUPLEX</span>
        </div>
      </div>

      <div className="col-span-7 bg-[#F5F5F2] text-[#111318] p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#111318]/10 pb-2">
          <div className="flex items-center gap-2">
            <AudioLines className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-xs font-semibold">Realtime Voice Session</span>
          </div>
          {interactive ? (
            <button
              type="button"
              onClick={() => setStateIdx((i) => (i + 1) % VOICE_STATES.length)}
              className="text-[9px] font-mono uppercase px-2 py-0.5 bg-[#111318] text-white hover:bg-[#245BDB] transition-colors"
            >
              CYCLE STATE
            </button>
          ) : (
            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-[#111318] text-white">
              ACTIVE CALL
            </span>
          )}
        </div>

        <div className="my-2 p-3 bg-[#111318] flex items-center justify-center gap-1.5 h-16">
          {[35, 70, 45, 90, 60, 80, 40, 65, 85, 50, 75, 35].map((h, i) => (
            <span
              key={i}
              style={{
                height: `${stateIdx === 1 ? Math.min(95, h + 15) : h}%`,
              }}
              className={`w-1.5 transition-all duration-300 ${
                i % 3 === 0 ? "bg-[#8291EA]" : "bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="space-y-1 text-[10px] font-mono text-[#777777]">
          <div className="flex justify-between">
            <span>VAD + BARGE-IN</span>
            <span className="text-[#111318]">ENABLED</span>
          </div>
          <div className="flex justify-between">
            <span>SESSION STATE</span>
            <span className="text-[#8291EA]">{stateLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const RPA_STEPS = [
  { label: "01. Browser Automation", tag: "DOM" },
  { label: "02. Document Processing", tag: "PDF/XLS" },
  { label: "03. Automated Data Entry", tag: "VERIFIED" },
];

function RpaWorkflowMockup({ interactive }: { interactive: boolean }) {
  const [activeStep, setActiveStep] = useState(2);

  return (
    <div className="w-full h-full grid grid-cols-12 gap-3 sm:gap-4 transition-transform duration-500 group-hover:scale-[1.01]">
      <div className="col-span-6 bg-[#1A1D24] border border-white/12 p-3 sm:p-4 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
              RPA Execution Pipeline
            </span>
            <Workflow className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          </div>
          <div className="space-y-2 text-[10px] sm:text-[11px]">
            {RPA_STEPS.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.label}
                  type="button"
                  disabled={!interactive}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full p-2 border flex justify-between text-left transition-colors ${
                    interactive ? "cursor-pointer" : "cursor-default"
                  } ${
                    isSelected
                      ? "border-[#8291EA]/60 bg-[#8291EA]/12 text-white"
                      : "border-white/10 bg-[#111318] text-white/75 hover:border-white/25"
                  }`}
                >
                  <span>{step.label}</span>
                  <span
                    className={`font-mono ${
                      isSelected ? "text-[#8291EA]" : "text-white/55"
                    }`}
                  >
                    {step.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[10px] font-mono text-white/50">
          <span>REPETITIVE TASKS</span>
          <span className="text-[#8291EA]">AUTOMATED</span>
        </div>
      </div>

      <div className="col-span-6 bg-[#F5F5F2] text-[#111318] p-3 sm:p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#111318]/10 pb-2">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-xs font-semibold">Workflow & Reporting</span>
          </div>
          <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-[#111318] text-white">
            STEP 0{activeStep + 1}
          </span>
        </div>

        <div className="space-y-2 my-2 text-[10px] sm:text-[11px]">
          <div className="p-2 bg-white border border-[#111318]/10 flex justify-between">
            <span>Invoice Extraction</span>
            <span className="font-mono text-[#8291EA]">
              {activeStep >= 1 ? "DONE" : "QUEUED"}
            </span>
          </div>
          <div className="p-2 bg-white border border-[#111318]/10 flex justify-between">
            <span>Scheduled Report Export</span>
            <span className="font-mono text-[#111318]">
              {activeStep === 2 ? "SYNCED" : "CSV / PDF"}
            </span>
          </div>
        </div>

        <div className="border-t border-[#111318]/10 pt-2 flex items-center justify-between text-[10px] font-mono text-[#777777]">
          <span>WORKFLOW BOT</span>
          <span className="text-[#111318]">SCHEDULED</span>
        </div>
      </div>
    </div>
  );
}
