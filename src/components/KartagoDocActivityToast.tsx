"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMediaPreferences } from "@/lib/useMediaPreferences";
import type { Locale } from "@/lib/i18n";
import type { KartagoDocActivityItem } from "@/lib/db";

function formatRelativeTime(minutesAgo: number, locale: Locale): string {
  const isFr = locale === "fr";
  if (minutesAgo < 2) return isFr ? "à l'instant" : "just now";
  if (minutesAgo < 60) return isFr ? `il y a ${minutesAgo} min` : `${minutesAgo}m ago`;
  const hours = Math.floor(minutesAgo / 60);
  if (hours < 24) return isFr ? `il y a ${hours} h` : `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return isFr ? `il y a ${days} j` : `${days}d ago`;
}

/**
 * Floating Apple Liquid Glass social-proof toast backed strictly by real
 * first names recorded in kartagodoc_leads. Optional `href` makes it
 * clickable (used on the homepage to route curious visitors to /kartagodoc).
 */
export function KartagoDocActivityToast({
  locale,
  initialItems,
  href,
}: {
  locale: Locale;
  initialItems: KartagoDocActivityItem[];
  href?: string;
}) {
  const [items, setItems] = useState<KartagoDocActivityItem[]>(initialItems);
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);
  const { reducedMotion } = useMediaPreferences();

  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  // Show smoothly shortly after arrival
  useEffect(() => {
    if (items.length === 0 || dismissed) return;
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, [items.length, dismissed]);

  // Rotate through real downloads when multiple exist
  useEffect(() => {
    if (!visible || dismissed || items.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(id);
  }, [visible, dismissed, items.length]);

  // Immediately feature a newly unlocked download
  useEffect(() => {
    const onUnlocked = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          firstName?: string;
          useCase?: string | null;
        }>
      ).detail;
      if (detail?.firstName) {
        const fresh: KartagoDocActivityItem = {
          firstName: detail.firstName,
          useCase: detail.useCase || null,
          minutesAgo: 0,
        };
        setItems((prev) => [fresh, ...prev]);
        setIndex(0);
        setDismissed(false);
        setVisible(true);
      }
    };
    window.addEventListener("kartagodoc:unlocked", onUnlocked);
    return () => window.removeEventListener("kartagodoc:unlocked", onUnlocked);
  }, []);

  if (dismissed || !visible || items.length === 0) {
    return null;
  }

  const current = items[index % items.length];
  const isFr = locale === "fr";
  const timeText = formatRelativeTime(current.minutesAgo, locale);

  const innerContent = (
    <>
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#245BDB]/12 text-[#245BDB] shrink-0">
        <Download className="w-4 h-4" strokeWidth={1.9} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs sm:text-[13px] font-medium text-[#111318] leading-snug truncate">
          <span className="font-semibold text-[#245BDB]">{current.firstName}</span>{" "}
          {isFr
            ? "vient de débloquer KartagoDoc AI"
            : "got KartagoDoc AI for free"}
        </p>
        <p className="text-[11px] font-mono text-[#6E6E73] truncate mt-0.5 flex items-center gap-1.5">
          <span className="truncate">
            {current.useCase ? `${current.useCase} · ` : ""}
            {timeText}
          </span>
          {href && (
            <ArrowUpRight className="w-3 h-3 text-[#245BDB] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          )}
        </p>
      </div>
    </>
  );

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-[150] sm:max-w-sm pointer-events-none"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${current.firstName}-${index}`}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto relative rounded-2xl apple-glass pr-9 shadow-[0_20px_50px_-18px_rgba(20,43,82,0.28)] group"
        >
          {href ? (
            <Link
              href={href}
              className="flex items-center gap-3 p-3.5 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
            >
              {innerContent}
            </Link>
          ) : (
            <div className="flex items-center gap-3 p-3.5">{innerContent}</div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            aria-label={isFr ? "Fermer la notification" : "Dismiss notification"}
            className="absolute top-2.5 right-2.5 p-1 rounded-full text-[#6E6E73] hover:text-[#111318] hover:bg-black/[0.06] transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
