"use client";

import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export function KartagoDocStatsPill({ locale }: { locale: Locale }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const load = () => {
      fetch("/api/kartagodoc/stats")
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (active && data && typeof data.count === "number") {
            setCount(data.count);
          }
        })
        .catch(() => {});
    };

    load();
    const onUnlocked = (e: Event) => {
      const detail = (e as CustomEvent<{ totalDownloads?: number }>).detail;
      if (typeof detail?.totalDownloads === "number") {
        setCount(detail.totalDownloads);
      } else {
        load();
      }
    };
    window.addEventListener("kartagodoc:unlocked", onUnlocked);
    return () => {
      active = false;
      window.removeEventListener("kartagodoc:unlocked", onUnlocked);
    };
  }, []);

  if (!count || count < 1) {
    return null;
  }

  const label =
    locale === "fr"
      ? `${count} ${count === 1 ? "téléchargement vérifié" : "téléchargements vérifiés"}`
      : `${count} verified ${count === 1 ? "download" : "downloads"}`;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-mono text-white/85 backdrop-blur-md">
      <Download className="w-3.5 h-3.5 text-[#8291EA]" />
      <span>{label}</span>
    </div>
  );
}
