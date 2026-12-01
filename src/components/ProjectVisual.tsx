"use client";

import React, { useState, useEffect } from "react";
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
  LayoutDashboard,
  Settings,
  BarChart3,
  Copy,
  CheckCircle2,
  Search,
  FolderClosed,
  Clock,
  Mic,
  UtensilsCrossed,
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
      className={`relative w-full sm:aspect-[16/10] rounded-[24px] bg-[#111318]/95 backdrop-blur-2xl border border-white/20 ring-1 ring-black/15 shadow-[0_28px_70px_-22px_rgba(11,16,24,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden group ${
        interactive ? "select-text" : "select-none"
      } ${className}`}
    >
      {/* Apple macOS-style translucent window bar */}
      <div className="relative z-10 flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/12 bg-white/[0.04] backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-white/25 group-hover:bg-[#FF5F57] transition-colors" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/25 group-hover:bg-[#FEBC2E] transition-colors" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/25 group-hover:bg-[#28C840] transition-colors" />
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-white/80">
            {mockupLabel}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 px-2.5 py-0.5 text-[10px] font-mono text-[#8291EA] hidden sm:inline-flex">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8291EA]" />
          {interactive && interactiveHint ? interactiveHint : "KARTAGOTECH // SYSTEM"}
        </span>
      </div>

      {/* Visual Body */}
      <div className="relative z-10 sm:h-[calc(100%-44px)] p-3 sm:p-5 flex items-stretch justify-center">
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

// ─── RESTAURANT ──────────────────────────────────────────────────────────────

type TicketStatus = "NEW" | "PREP" | "READY";
type RestaurantTab = "kds" | "sales";

function RestaurantMockup({ interactive }: { interactive: boolean }) {
  const [tab, setTab] = useState<RestaurantTab>("kds");
  const [ticketStatuses, setTicketStatuses] = useState<Record<string, TicketStatus>>({
    "#104": "PREP",
    "#105": "NEW",
    "#106": "READY",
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
    <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
      {/* Left: sidebar + tab switcher */}
      <div className="sm:col-span-4 rounded-xl bg-[#1A1D24] border border-white/12 flex flex-col text-white overflow-hidden">
        {/* POS Header */}
        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/10 bg-[#111318]">
          <UtensilsCrossed className="w-3 h-3 text-[#8291EA]" strokeWidth={1.75} />
          <span className="text-[10px] font-semibold tracking-tight">Le Jardin</span>
          <span className="ml-auto text-[9px] font-mono text-white/40">POS</span>
        </div>
        {/* Table count */}
        <div className="px-3 py-2 border-b border-white/8">
          <div className="flex justify-between text-[9px] font-mono text-white/50 mb-1">
            <span>TABLES ACTIVES</span><span className="text-[#8291EA]">4 / 12</span>
          </div>
          <div className="flex gap-1 flex-wrap">
            {[4,5,6,8].map(t => (
              <span key={t} className="px-1.5 py-0.5 bg-[#8291EA]/15 border border-[#8291EA]/30 text-[#8291EA] text-[9px] font-mono">T{t.toString().padStart(2,"0")}</span>
            ))}
          </div>
        </div>
        {/* Nav tabs */}
        <div className="flex border-b border-white/10">
          {(["kds", "sales"] as RestaurantTab[]).map(t => (
            <button
              key={t}
              type="button"
              disabled={!interactive}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 text-[9px] font-mono uppercase tracking-wider transition-colors ${
                tab === t
                  ? "bg-[#8291EA]/15 text-[#8291EA] border-b border-[#8291EA]"
                  : "text-white/40 hover:text-white/70"
              } ${interactive ? "cursor-pointer" : "cursor-default"}`}
            >
              {t === "kds" ? "KDS" : "Sales"}
            </button>
          ))}
        </div>
        {/* Sidebar info */}
        <div className="flex-1 px-3 py-2.5 space-y-1.5 text-[9px] font-mono text-white/50">
          <div className="flex justify-between"><span>SHIFT</span><span className="text-white/75">12:00 – 22:00</span></div>
          <div className="flex justify-between"><span>COVERS</span><span className="text-[#8291EA]">37 pax</span></div>
          <div className="flex justify-between"><span>NEXT RES.</span><span className="text-white/75">14:30</span></div>
        </div>
        <div className="px-3 py-2 border-t border-white/10 flex items-center gap-1.5 text-[9px] font-mono text-white/40">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />ORDER SYNC
        </div>
      </div>

      {/* Right: KDS or Sales Dashboard */}
      <div className="sm:col-span-8 rounded-xl bg-[#F5F5F2] text-[#111318] flex flex-col overflow-hidden">
        {tab === "kds" ? (
          <>
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#111318]/10 bg-white">
              <div className="flex items-center gap-2">
                <Printer className="w-3 h-3 text-[#8291EA]" strokeWidth={1.75} />
                <span className="text-[10px] font-semibold">Kitchen Display · KDS</span>
              </div>
              <QrCode className="w-3 h-3 text-[#777]" strokeWidth={1.5} />
            </div>
            <div className="flex-1 p-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(["#104","#105","#106"] as const).map((id) => {
                const status = ticketStatuses[id];
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={!interactive}
                    onClick={() => cycleTicket(id)}
                    className={`text-left border p-2 transition-colors flex flex-col ${
                      interactive ? "cursor-pointer hover:border-[#8291EA]/60" : "cursor-default"
                    } ${
                      status === "READY"
                        ? "border-green-500/50 bg-green-50"
                        : status === "PREP"
                        ? "border-[#8291EA]/40 bg-[#8291EA]/5"
                        : "border-[#111318]/12 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9px] font-mono mb-1">
                      <span className="text-[#777]">TICKET {id}</span>
                      <span className={
                        status === "READY" ? "text-green-600" :
                        status === "PREP" ? "text-[#8291EA]" : "text-[#111318]"
                      }>{status}</span>
                    </div>
                    <div className="text-[9px] text-[#111318] leading-relaxed flex-1">
                      {id === "#104" ? <>2× Entrée Saison<br/>1× Plat Signature</> :
                       id === "#105" ? <>1× QR Takeaway<br/>Thermal queued</> :
                       <>Table 06 · Dine-In<br/>3× Dessert</>}
                    </div>
                    {interactive && (
                      <p className="mt-1.5 text-[8px] font-mono text-[#777]">tap →</p>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#111318]/10 bg-white">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-3 h-3 text-[#8291EA]" strokeWidth={1.75} />
                <span className="text-[10px] font-semibold">Sales Dashboard</span>
              </div>
              <span className="text-[9px] font-mono text-[#777]">SHIFT SUMMARY</span>
            </div>
            <div className="flex-1 p-2.5 flex flex-col gap-2">
              {/* Revenue bars (illustrative, not real data) */}
              <div className="flex items-end gap-1 h-16 mt-1">
                {[55,70,45,80,65,90,72].map((h,i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-[#8291EA]/25 border border-[#8291EA]/30"
                      style={{ height: `${h}%` }}
                    />
                    <span className="text-[8px] font-mono text-[#999]">
                      {["M","T","W","T","F","S","S"][i]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[9px]">
                <div className="p-2 bg-white border border-[#111318]/10">
                  <p className="font-mono text-[#777] mb-0.5">TODAY</p>
                  <p className="font-semibold text-sm">37 covers</p>
                </div>
                <div className="p-2 bg-white border border-[#8291EA]/30 border-l-2 border-l-[#8291EA]">
                  <p className="font-mono text-[#777] mb-0.5">INVENTORY ALERT</p>
                  <p className="font-semibold text-[#8291EA]">Entrée low stock</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── CHATBOTPRO ───────────────────────────────────────────────────────────────

const CHATBOT_PRESETS = [
  {
    name: "Periwinkle",
    accent: "#8291EA",
    tenant: "org_94a2",
    tone: "Concise",
    reply: "Yes. Each tenant has isolated docs, tone, and one-line JS embed.",
    org: "Acme Corp",
  },
  {
    name: "Cobalt",
    accent: "#245BDB",
    tenant: "org_legal_07",
    tone: "Formal",
    reply: "All responses are scoped strictly to your tenant's indexed documents.",
    org: "LexGroup",
  },
];

type ChatbotSection = "bots" | "analytics" | "settings";

function ChatbotProMockup({ interactive }: { interactive: boolean }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [section, setSection] = useState<ChatbotSection>("bots");
  const preset = CHATBOT_PRESETS[presetIdx];

  const navItems: { key: ChatbotSection; label: string; icon: React.ReactNode }[] = [
    { key: "bots", label: "Bots", icon: <Bot className="w-3 h-3" strokeWidth={1.75} /> },
    { key: "analytics", label: "Analytics", icon: <BarChart3 className="w-3 h-3" strokeWidth={1.75} /> },
    { key: "settings", label: "Settings", icon: <Settings className="w-3 h-3" strokeWidth={1.75} /> },
  ];

  return (
    <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
      {/* Left: SaaS Chrome sidebar */}
      <div className="sm:col-span-5 rounded-xl bg-[#1A1D24] border border-white/12 flex flex-col text-white overflow-hidden">
        {/* Tenant switcher */}
        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/10 bg-[#111318]">
          <Code2 className="w-3 h-3 text-[#8291EA]" strokeWidth={1.75} />
          <span className="text-[10px] font-semibold">{preset.org}</span>
          {interactive && (
            <div className="ml-auto flex gap-1">
              {CHATBOT_PRESETS.map((item, idx) => (
                <button
                  key={item.tenant}
                  type="button"
                  onClick={() => setPresetIdx(idx)}
                  className={`px-1.5 py-0.5 text-[8px] font-mono uppercase border transition-colors ${
                    presetIdx === idx
                      ? "border-[#8291EA] bg-[#8291EA]/20 text-white"
                      : "border-white/15 text-white/45 hover:text-white"
                  }`}
                >
                  {item.tone}
                </button>
              ))}
            </div>
          )}
        </div>
        {/* Sidebar nav */}
        <div className="flex flex-col gap-0.5 p-2 border-b border-white/8">
          <p className="text-[8px] font-mono text-white/30 uppercase tracking-widest px-2 mb-1">Menu</p>
          {navItems.map(item => (
            <button
              key={item.key}
              type="button"
              disabled={!interactive}
              onClick={() => setSection(item.key)}
              className={`flex items-center gap-2 px-2 py-1.5 text-[10px] transition-colors text-left ${
                section === item.key
                  ? "bg-[#8291EA]/15 text-[#8291EA]"
                  : "text-white/50 hover:text-white/80"
              } ${interactive ? "cursor-pointer" : "cursor-default"}`}
            >
              {item.icon}<span>{item.label}</span>
            </button>
          ))}
        </div>
        {/* JS embed snippet */}
        <div className="flex-1 px-3 py-3 overflow-hidden">
          <p className="text-[8px] font-mono text-white/35 uppercase mb-1.5">Embed Snippet</p>
          <div className="p-2 border border-white/10 bg-[#111318] font-mono text-[9px] text-white/80 leading-relaxed break-all">
            {`<script src="cdn.chatbotpro.io/w.js"`}
            <br />
            {`  data-tenant="${preset.tenant}" async />`}
          </div>
        </div>
        <div className="border-t border-white/10 px-3 py-2 flex justify-between text-[9px] font-mono text-white/40">
          <span>ISOLATED TENANT</span>
          <span style={{ color: preset.accent }}>HTML/JS</span>
        </div>
      </div>

      {/* Right: chat widget preview */}
      <div className="sm:col-span-7 rounded-xl bg-[#F5F5F2] text-[#111318] flex flex-col overflow-hidden border border-[#111318]/8 shadow-sm">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#111318]/10 bg-white">
          <div className="flex items-center gap-2">
            <Bot className="w-3.5 h-3.5" style={{ color: preset.accent }} strokeWidth={1.75} />
            <span className="text-[10px] font-semibold">ChatbotPro Widget</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono text-[#777]">{preset.tenant}</span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#111318] text-white">LIVE</span>
          </div>
        </div>

        <div className="flex-1 px-3 py-3 flex flex-col gap-2.5 overflow-hidden">
          {/* Chat thread */}
          <div className="bg-white border border-[#111318]/10 p-2 ml-6 text-[10px]">
            Can we customize the assistant per domain?
          </div>
          <div
            className="text-white p-2.5 mr-4 border-l-2 text-[10px] leading-relaxed"
            style={{ backgroundColor: "#111318", borderLeftColor: preset.accent }}
          >
            <p className="text-white/90">{preset.reply}</p>
          </div>
        </div>

        <div className="border-t border-[#111318]/10 px-3 py-2 flex justify-between text-[9px] font-mono text-[#777]">
          <span>MULTI-TENANT SAAS</span>
          <span className="text-[#111318]">EMBEDDED</span>
        </div>
      </div>
    </div>
  );
}

// ─── LEXASSIST ────────────────────────────────────────────────────────────────

const LEX_DOCS = [
  {
    tag: "CLIENT DOSSIER",
    name: "Commercial Lease §4.2",
    folder: "Contracts / 2026",
    answer: "Notice period requires 90 days written delivery prior to renewal.",
    cite: "CITE: Lease_Agreement.pdf · Page 12, Clause 4.2",
    confidence: 97,
  },
  {
    tag: "LOCAL RAG INDEX",
    name: "Case_Brief_2026.pdf",
    folder: "Litigation / Active",
    answer: "Indemnity cap is limited to 12 months of recurring service fees.",
    cite: "CITE: Case_Brief_2026.pdf · Page 4, Section 2.1",
    confidence: 92,
  },
];

function LexAssistMockup({ interactive }: { interactive: boolean }) {
  const [docIdx, setDocIdx] = useState(0);
  const [webSearch, setWebSearch] = useState(false);
  const [copied, setCopied] = useState(false);
  const doc = LEX_DOCS[docIdx];

  function handleCopy() {
    if (!interactive) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
      {/* Left: file tree sidebar */}
      <div className="sm:col-span-4 rounded-xl bg-[#1A1D24] border border-white/12 flex flex-col text-white overflow-hidden">
        {/* Search bar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-[#111318]">
          <Search className="w-3 h-3 text-white/40" strokeWidth={1.5} />
          <span className="text-[9px] font-mono text-white/35 flex-1">Search documents…</span>
        </div>
        {/* Stats */}
        <div className="px-3 py-2 border-b border-white/8 flex justify-between items-center">
          <span className="text-[9px] font-mono text-white/40">INDEXED</span>
          <span className="text-[9px] font-mono text-[#8291EA]">47 docs</span>
        </div>
        {/* Folder tree */}
        <div className="px-2 py-2 space-y-0.5 border-b border-white/8">
          {["Contracts / 2026","Litigation / Active","Templates"].map(folder => (
            <div key={folder} className="flex items-center gap-1.5 px-1 py-0.5">
              <FolderClosed className="w-2.5 h-2.5 text-white/35" strokeWidth={1.5} />
              <span className="text-[9px] text-white/50">{folder}</span>
            </div>
          ))}
        </div>
        {/* Document list */}
        <div className="flex-1 p-2 space-y-1 overflow-hidden">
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
                <p className={`font-mono text-[8px] mb-0.5 ${active ? "text-[#8291EA]" : "text-white/40"}`}>
                  {item.tag}
                </p>
                <p className="text-[9px] text-white/90 truncate">{item.name}</p>
              </button>
            );
          })}
        </div>
        <div className="border-t border-white/10 px-3 py-2 flex justify-between text-[9px] font-mono text-white/40">
          <span>ON-DEVICE</span>
          <span className="text-[#8291EA]">PRIVATE</span>
        </div>
      </div>

      {/* Right: answer panel */}
      <div className="sm:col-span-8 rounded-xl bg-[#F5F5F2] text-[#111318] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#111318]/10 bg-white">
          <div className="flex items-center gap-2">
            <FileSearch className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-[10px] font-semibold">LexAssist Desktop</span>
          </div>
          <button
            type="button"
            disabled={!interactive}
            onClick={() => setWebSearch((v) => !v)}
            className={`inline-flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 border transition-colors ${
              webSearch
                ? "border-[#245BDB] bg-[#245BDB]/10 text-[#245BDB]"
                : "border-[#111318]/20 text-[#777]"
            } ${interactive ? "cursor-pointer" : "cursor-default"}`}
          >
            <Globe className="w-2.5 h-2.5" /> WEB: {webSearch ? "ON" : "OPT"}
          </button>
        </div>

        {/* RAG Answer card */}
        <div className="flex-1 p-3 flex flex-col gap-2.5 overflow-hidden">
          <p className="text-[9px] font-mono text-[#777] uppercase">
            {doc.folder} · {doc.name}
          </p>
          <div className="bg-white border border-[#111318]/10 p-2.5 flex flex-col gap-2">
            <p className="text-[10px] text-[#111318] leading-relaxed">{doc.answer}</p>
            <p className="text-[9px] font-mono text-[#8291EA]">{doc.cite}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#111318]/8">
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-mono text-[#777]">CONFIDENCE</span>
                <div className="w-20 h-1.5 bg-[#111318]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8291EA] rounded-full transition-all duration-500"
                    style={{ width: `${doc.confidence}%` }}
                  />
                </div>
                <span className="text-[9px] font-mono text-[#8291EA]">{doc.confidence}%</span>
              </div>
              <button
                type="button"
                disabled={!interactive}
                onClick={handleCopy}
                className={`flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 border border-[#111318]/12 transition-colors ${
                  interactive ? "cursor-pointer hover:bg-[#8291EA]/8" : "cursor-default"
                }`}
              >
                {copied ? (
                  <CheckCircle2 className="w-2.5 h-2.5 text-green-600" />
                ) : (
                  <Copy className="w-2.5 h-2.5" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#111318]/10 px-3 py-2 flex justify-between text-[9px] font-mono text-[#777]">
          <span>SOURCE CITATIONS</span>
          <span className="text-[#111318]">VERIFIED</span>
        </div>
      </div>
    </div>
  );
}

// ─── ELEARNING ────────────────────────────────────────────────────────────────

const ELEARNING_STEPS = [
  { label: "01. Social Inquiry", tag: "MANYCHAT", detail: "Auto-qualify lead → Send course registration link" },
  { label: "02. Course Onboarding", tag: "WP LMS", detail: "Learner enrolled → Unlock Modules 01–06 & quizzes" },
];

const CHAT_MSGS = [
  { from: "user", text: "Bonjour ! Je veux m'inscrire au cours." },
  { from: "bot", text: "Super ! Envoyez COURS pour recevoir le lien d'inscription." },
  { from: "user", text: "COURS" },
];

function ElearningMockup({ interactive }: { interactive: boolean }) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = ELEARNING_STEPS[stepIdx];

  return (
    <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
      {/* Left: Course portal */}
      <div className="sm:col-span-5 rounded-xl bg-[#F5F5F2] text-[#111318] flex flex-col overflow-hidden">
        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-[#111318]/10 bg-white">
          <Globe className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          <span className="text-[10px] font-semibold">Learner Portal</span>
        </div>

        {/* Progress bar */}
        <div className="px-3 py-2.5 border-b border-[#111318]/8">
          <div className="flex justify-between text-[9px] font-mono text-[#777] mb-1.5">
            <span>Module 3 of 6</span>
            <span className="text-[#8291EA]">48%</span>
          </div>
          <div className="h-1.5 bg-[#111318]/10 rounded-full overflow-hidden">
            <div className="h-full bg-[#8291EA] rounded-full" style={{ width: "48%" }} />
          </div>
        </div>

        <div className="flex-1 p-2.5 space-y-2 overflow-hidden">
          <p className="text-[9px] font-mono text-[#777] uppercase mb-1">Course Catalog</p>
          <div className="p-2 bg-white border border-[#111318]/10">
            <p className="text-[10px] font-medium">WordPress LMS Plugin</p>
            <p className="text-[8px] font-mono text-[#777] mt-0.5">MODULES · QUIZZES</p>
          </div>
          <div className="p-2 bg-white border border-[#8291EA]/30 border-l-2 border-l-[#8291EA]">
            <p className="text-[10px] font-medium">Module 03 — Strategy</p>
            <p className="text-[8px] font-mono text-[#8291EA] mt-0.5">IN PROGRESS</p>
          </div>

          {/* Learner avatars */}
          <div className="flex items-center gap-1.5 pt-1">
            <div className="flex -space-x-1.5">
              {["#8291EA","#245BDB","#4A5568"].map((c,i) => (
                <span key={i} className="w-5 h-5 rounded-full border border-white/60 flex items-center justify-center text-[7px] font-bold text-white" style={{ backgroundColor: c }}>
                  {["A","B","C"][i]}
                </span>
              ))}
            </div>
            <span className="text-[9px] text-[#777]">+12 learners</span>
          </div>
        </div>

        <div className="border-t border-[#111318]/10 px-3 py-2 flex justify-between text-[9px] font-mono text-[#777]">
          <span>CMS + PLUGINS</span>
          <span className="text-[#111318]">WORDPRESS</span>
        </div>
      </div>

      {/* Right: ManyChat automation */}
      <div className="sm:col-span-7 rounded-xl bg-[#1A1D24] border border-white/12 flex flex-col text-white overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-[#111318]">
          <div className="flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-[10px] font-semibold">ManyChat Automation</span>
          </div>
          <span className="text-[9px] font-mono text-[#8291EA]">ACTIVE FLOW</span>
        </div>

        {/* Chat thread */}
        <div className="flex-1 px-3 py-3 flex flex-col gap-2 overflow-hidden">
          {CHAT_MSGS.map((msg, i) => (
            <div
              key={i}
              className={`text-[10px] leading-relaxed p-2 max-w-[85%] ${
                msg.from === "user"
                  ? "self-end bg-[#8291EA]/20 border border-[#8291EA]/30 text-white/90"
                  : "self-start bg-[#F5F5F2]/10 border border-white/10 text-white/80"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Step selector */}
        <div className="border-t border-white/10 p-2.5 space-y-1">
          {ELEARNING_STEPS.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              disabled={!interactive}
              onClick={() => setStepIdx(idx)}
              className={`w-full flex justify-between px-2 py-1.5 text-[9px] transition-colors ${
                interactive ? "cursor-pointer hover:bg-white/5" : "cursor-default"
              } ${stepIdx === idx ? "bg-white/5 text-white" : "text-white/50"}`}
            >
              <span>{s.label}</span>
              <span className="font-mono text-[#8291EA]">{s.tag}</span>
            </button>
          ))}
        </div>

        <div className="border-t border-white/10 px-3 py-2 flex justify-between text-[9px] font-mono text-white/40">
          <span>SOCIAL FUNNEL</span>
          <span className="text-[#8291EA]">AUTOMATED</span>
        </div>
      </div>
    </div>
  );
}

// ─── VOICE AGENT ─────────────────────────────────────────────────────────────

const VOICE_STATES = ["LISTENING", "BARGE-IN", "RESPONDING"] as const;

const TRANSCRIPT_LINES = [
  { speaker: "CALLER", text: "Bonjour, je souhaite prendre un rendez-vous pour demain." },
  { speaker: "AGENT", text: "Bien sûr. Quel est votre nom et l'heure souhaitée ?" },
  { speaker: "CALLER", text: "Yessine, vers 14h si possible." },
];

function VoiceAgentMockup({ interactive }: { interactive: boolean }) {
  const [stateIdx, setStateIdx] = useState(0);
  const [tick, setTick] = useState(0);
  const stateLabel = VOICE_STATES[stateIdx];

  // Animate waveform bars continuously
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 120);
    return () => clearInterval(id);
  }, []);

  const baseHeights = [35, 70, 45, 90, 60, 80, 40, 65, 85, 50, 75, 35];
  const getBarHeight = (base: number, i: number) => {
    if (stateLabel === "RESPONDING") {
      return Math.max(15, base + Math.sin((tick + i * 1.7) * 0.9) * 22);
    }
    if (stateLabel === "LISTENING") {
      return Math.max(15, base + Math.sin((tick + i * 2.3) * 0.5) * 14);
    }
    // BARGE-IN: very active
    return Math.max(10, Math.min(95, base + Math.sin((tick + i * 1.1) * 1.5) * 35));
  };

  return (
    <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
      {/* Left: SIP telephony stack */}
      <div className="sm:col-span-4 rounded-xl bg-[#1A1D24] border border-white/12 flex flex-col text-white overflow-hidden">
        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/10 bg-[#111318]">
          <PhoneCall className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
          <span className="text-[10px] font-semibold">SIP Telephony</span>
        </div>
        <div className="flex-1 p-2.5 space-y-2">
          {[
            { label: "Asterisk Trunk", badge: "RTP", active: true },
            { label: "FastAPI Bridge", badge: "WS", active: false },
            { label: "OpenAI Realtime", badge: "STREAM", active: true },
          ].map(item => (
            <div
              key={item.label}
              className={`p-2 border flex items-center justify-between text-[9px] ${
                item.active
                  ? "border-[#8291EA]/40 bg-[#8291EA]/8"
                  : "border-white/10 bg-[#111318]"
              }`}
            >
              <span className={item.active ? "text-white/90" : "text-white/60"}>{item.label}</span>
              <span className={`font-mono ${item.active ? "text-[#8291EA]" : "text-white/50"}`}>{item.badge}</span>
            </div>
          ))}
        </div>
        {/* Quality indicators */}
        <div className="px-3 pb-2.5 space-y-1">
          <div className="flex justify-between text-[9px] font-mono text-white/40">
            <span>LATENCY</span><span className="text-[#8291EA]">~210ms</span>
          </div>
          <div className="flex justify-between text-[9px] font-mono text-white/40">
            <span>QUALITY</span><span className="text-[#8291EA]">HD</span>
          </div>
        </div>
        <div className="border-t border-white/10 px-3 py-2 flex justify-between text-[9px] font-mono text-white/40">
          <span>AUDIO BRIDGE</span>
          <span className="text-[#8291EA]">FULL-DUPLEX</span>
        </div>
      </div>

      {/* Right: live call view */}
      <div className="sm:col-span-8 rounded-xl bg-[#F5F5F2] text-[#111318] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#111318]/10 bg-white">
          <div className="flex items-center gap-2">
            <AudioLines className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-[10px] font-semibold">Realtime Voice Session</span>
          </div>
          {interactive ? (
            <button
              type="button"
              onClick={() => setStateIdx((i) => (i + 1) % VOICE_STATES.length)}
              className="text-[9px] font-mono px-2 py-0.5 bg-[#111318] text-white hover:bg-[#8291EA] transition-colors cursor-pointer"
            >
              {stateLabel}
            </button>
          ) : (
            <span className="flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 bg-[#111318] text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              ACTIVE CALL
            </span>
          )}
        </div>

        {/* Animated waveform */}
        <div className="mx-3 mt-2.5 p-3 bg-[#111318] flex items-end justify-center gap-1 h-14">
          {baseHeights.map((h, i) => (
            <span
              key={i}
              style={{ height: `${getBarHeight(h, i)}%` }}
              className={`w-1.5 transition-none ${i % 3 === 0 ? "bg-[#8291EA]" : "bg-white/50"}`}
            />
          ))}
        </div>

        {/* Live transcript */}
        <div className="flex-1 px-3 py-2 space-y-1.5 overflow-hidden">
          <div className="flex items-center gap-1.5 mb-1">
            <Mic className="w-2.5 h-2.5 text-[#8291EA]" strokeWidth={1.5} />
            <span className="text-[9px] font-mono text-[#777] uppercase">Live Transcript</span>
          </div>
          {TRANSCRIPT_LINES.map((line, i) => (
            <div key={i} className="text-[9px] leading-relaxed">
              <span className="font-mono text-[#8291EA] mr-1">{line.speaker}:</span>
              <span className="text-[#444]">{line.text}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#111318]/10 px-3 py-2 flex justify-between text-[9px] font-mono text-[#777]">
          <span>VAD + BARGE-IN</span>
          <span className="text-[#111318]">ENABLED</span>
        </div>
      </div>
    </div>
  );
}

// ─── RPA WORKFLOW ─────────────────────────────────────────────────────────────

const RPA_STEPS = [
  { label: "01. Browser Automation", tag: "DOM", icon: Globe },
  { label: "02. Document Processing", tag: "PDF/XLS", icon: FileSpreadsheet },
  { label: "03. Automated Data Entry", tag: "VERIFIED", icon: CheckCircle2 },
];

const LOG_LINES = [
  "[09:00:03] STEP 01 — Browser session started",
  "[09:00:11] STEP 02 — 143 invoices extracted",
  "[09:00:28] STEP 03 — ERP sync complete",
];

function RpaWorkflowMockup({ interactive }: { interactive: boolean }) {
  const [activeStep, setActiveStep] = useState(2);

  return (
    <div className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
      {/* Left: pipeline */}
      <div className="sm:col-span-5 rounded-xl bg-[#1A1D24] border border-white/12 flex flex-col text-white overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-[#111318]">
          <div className="flex items-center gap-2">
            <Workflow className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-[10px] font-semibold">RPA Pipeline</span>
          </div>
          <span className="text-[9px] font-mono text-[#8291EA]">RUNNING</span>
        </div>

        {/* Schedule */}
        <div className="px-3 py-2 border-b border-white/8">
          <div className="flex justify-between text-[9px] font-mono text-white/50 mb-0.5">
            <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />NEXT RUN</span>
            <span className="text-white/75">14:30</span>
          </div>
          <div className="flex justify-between text-[9px] font-mono text-white/50">
            <span>LAST RUN</span>
            <span className="text-white/75">09:00 · 143 items</span>
          </div>
        </div>

        {/* Pipeline steps with connector lines */}
        <div className="flex-1 p-2.5 flex flex-col gap-0">
          {RPA_STEPS.map((step, idx) => {
            const isSelected = activeStep === idx;
            const StepIcon = step.icon;
            return (
              <div key={step.label} className="relative flex flex-col">
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => setActiveStep(idx)}
                  className={`flex items-center gap-2 p-2 border text-left transition-colors ${
                    interactive ? "cursor-pointer" : "cursor-default"
                  } ${
                    isSelected
                      ? "border-[#8291EA]/60 bg-[#8291EA]/12"
                      : idx < activeStep
                      ? "border-green-500/30 bg-green-500/5"
                      : "border-white/10 bg-[#111318]"
                  }`}
                >
                  <StepIcon
                    className={`w-3 h-3 shrink-0 ${
                      isSelected ? "text-[#8291EA]" : idx < activeStep ? "text-green-400" : "text-white/40"
                    }`}
                    strokeWidth={1.75}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] text-white/80 truncate">{step.label}</span>
                    <span className={`text-[8px] font-mono ${isSelected ? "text-[#8291EA]" : "text-white/35"}`}>{step.tag}</span>
                  </div>
                </button>
                {/* Connector line */}
                {idx < RPA_STEPS.length - 1 && (
                  <div className="ml-4 w-px h-2 bg-white/15" />
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-white/10 px-3 py-2 flex justify-between text-[9px] font-mono text-white/40">
          <span>REPETITIVE TASKS</span>
          <span className="text-[#8291EA]">AUTOMATED</span>
        </div>
      </div>

      {/* Right: reporting + log */}
      <div className="col-span-7 bg-[#F5F5F2] text-[#111318] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#111318]/10 bg-white">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#8291EA]" strokeWidth={1.75} />
            <span className="text-[10px] font-semibold">Workflow & Reporting</span>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#111318] text-white">
            STEP 0{activeStep + 1}
          </span>
        </div>

        <div className="flex-1 p-2.5 flex flex-col gap-2.5 overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-2 bg-white border border-[#111318]/10 flex justify-between items-center">
              <span className="text-[9px]">Invoice Extraction</span>
              <span className={`text-[9px] font-mono ${activeStep >= 1 ? "text-[#8291EA]" : "text-[#777]"}`}>
                {activeStep >= 1 ? "DONE" : "QUEUED"}
              </span>
            </div>
            <div className="p-2 bg-white border border-[#111318]/10 flex justify-between items-center">
              <span className="text-[9px]">Report Export</span>
              <span className={`text-[9px] font-mono ${activeStep === 2 ? "text-[#8291EA]" : "text-[#777]"}`}>
                {activeStep === 2 ? "SYNCED" : "CSV / PDF"}
              </span>
            </div>
          </div>

          {/* Mini log output */}
          <div className="flex-1 bg-[#111318] p-2.5 overflow-hidden">
            <p className="text-[8px] font-mono text-white/35 uppercase mb-1.5">Execution Log</p>
            <div className="space-y-1">
              {LOG_LINES.slice(0, activeStep + 1).map((line, i) => (
                <p key={i} className="text-[8px] font-mono text-green-400/80 leading-relaxed">{line}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#111318]/10 px-3 py-2 flex justify-between text-[9px] font-mono text-[#777]">
          <span>WORKFLOW BOT</span>
          <span className="text-[#111318]">SCHEDULED</span>
        </div>
      </div>
    </div>
  );
}
