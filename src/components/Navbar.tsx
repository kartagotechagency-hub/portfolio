"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import type { Locale } from "@/lib/i18n";
import { getLocalizedPath } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes the mobile drawer and returns focus to its toggle
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        document.getElementById("mobile-nav-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const navItems = [
    { label: dict.nav.home, href: getLocalizedPath("/", locale), match: `/${locale}` },
    {
      label: dict.nav.services,
      href: getLocalizedPath("/services", locale),
      match: `/${locale}/services`,
    },
    {
      label: dict.nav.work,
      href: getLocalizedPath("/work", locale),
      match: `/${locale}/work`,
    },
    {
      label: dict.nav.about,
      href: getLocalizedPath("/about", locale),
      match: `/${locale}/about`,
    },
    {
      label: dict.nav.contact,
      href: getLocalizedPath("/contact", locale),
      match: `/${locale}/contact`,
    },
  ];

  const isActive = (match: string) => {
    if (match === `/${locale}`) {
      return pathname === `/${locale}` || pathname === "/";
    }
    return pathname.startsWith(match);
  };

  const [suffix, setSuffix] = useState("");
  useEffect(() => {
    setSuffix(window.location.search + window.location.hash);
  }, [pathname]);
  const enPath = getLocalizedPath(pathname, "en") + suffix;
  const frPath = getLocalizedPath(pathname, "fr") + suffix;

  return (
    <header className="sticky top-0 z-[200] w-full bg-white/45 backdrop-blur-3xl backdrop-saturate-200 border-b border-white/60 shadow-[0_8px_32px_-12px_rgba(20,43,82,0.12),inset_0_1px_0_rgba(255,255,255,0.85)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        {/* Left: Logo */}
        <Link
          href={getLocalizedPath("/", locale)}
          className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
          aria-label="KartagoTech Agency Home"
        >
          <BrandLogo variant="dark" size="sm" />
        </Link>

        {/* Center: Floating Liquid Glass Navigation Capsule */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full apple-glass-pill px-1.5 py-1"
        >
          {navItems.map((item) => {
            const active = isActive(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-1.5 rounded-full text-[13px] tracking-[-0.01em] font-medium transition-colors duration-200 ${
                  active
                    ? "text-[#111318]"
                    : "text-[#4A5870] hover:text-[#111318]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white/95 shadow-[0_2px_10px_rgba(20,43,82,0.12),inset_0_1px_0_rgba(255,255,255,1)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Pill CTA, Segmented Glass Language Switcher & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={getLocalizedPath("/contact", locale)}
            className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-[#111318]/90 text-white text-[12px] font-medium tracking-tight hover:bg-[#245BDB] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
          >
            {dict.nav.startProject}
          </Link>

          <div
            className="flex items-center rounded-full p-0.5 apple-glass-pill text-[11px] font-mono"
            role="group"
            aria-label="Language switcher"
          >
            <Link
              href={enPath}
              className={`px-2.5 py-1 rounded-full transition-all ${
                locale === "en"
                  ? "bg-white text-[#111318] font-semibold shadow-sm"
                  : "text-[#5F6675] hover:text-[#111318]"
              }`}
              aria-current={locale === "en" ? "page" : undefined}
            >
              EN
            </Link>
            <Link
              href={frPath}
              className={`px-2.5 py-1 rounded-full transition-all ${
                locale === "fr"
                  ? "bg-white text-[#111318] font-semibold shadow-sm"
                  : "text-[#5F6675] hover:text-[#111318]"
              }`}
              aria-current={locale === "fr" ? "page" : undefined}
            >
              FR
            </Link>
          </div>

          <button
            id="mobile-nav-toggle"
            type="button"
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-[#111318] border border-black/[0.1] bg-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#F7F6F2]/95 backdrop-blur-2xl border-b border-black/[0.08]"
          >
            <nav
              id="mobile-nav"
              aria-label="Mobile"
              className="px-5 py-6 flex flex-col gap-1.5"
            >
              {navItems.map((item) => {
                const active = isActive(item.match);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-3.5 rounded-2xl text-base font-medium tracking-tight flex items-center justify-between transition-colors ${
                      active
                        ? "bg-[#111318] text-white"
                        : "text-[#4A5870] hover:bg-black/[0.04] hover:text-[#111318]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-2 h-2 rounded-full bg-[#8291EA]" />}
                  </Link>
                );
              })}
              <div className="pt-4">
                <Link
                  href={getLocalizedPath("/contact", locale)}
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#245BDB] text-white font-medium text-sm tracking-tight hover:bg-[#142B52] transition-colors"
                >
                  {dict.nav.startProject}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
