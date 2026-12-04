"use client";

import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export function KartagoDocStatsPill({
  locale,
  initialCount,
}: {
  locale: Locale;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    setCount(initialCount);
  }, [initialCount]);

  useEffect(() => {
    const onUnlocked = (e: Event) => {
      const detail = (e as CustomEvent<{ totalDownloads?: number }>).detail;
      if (typeof detail?.totalDownloads === "number") {
        setCount(detail.totalDownloads);
      } else {
        setCount((prev) => prev + 1);
      }
    };
    window.addEventListener("kartagodoc:unlocked", onUnlocked);
    return () => window.removeEventListener("kartagodoc:unlocked", onUnlocked);
  }, []);

  if (count < 1) {
    return null;
  }

  const label =
    locale === "fr"
      ? `${count} ${count === 1 ? "téléchargement vérifié" : "téléchargements vérifiés"}`
      : `${count} verified ${count === 1 ? "download" : "downloads"}`;

  return (
    <div className="inline-flex items-center gap-2 rounded-full apple-glass-pill px-3.5 py-1.5 text-xs font-mono text-[#111318]">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
      <Download className="w-3.5 h-3.5 text-[#245BDB]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
