"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { DaymarkLogo } from "./DaymarkLogo";

const NAV_LINKS = [
  { label: "Live Demo", href: "/#live-demo" },
  { label: "Features", href: "/#features" },
  { label: "Pre-Register", href: "/#pre-register" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#232632]/80 bg-[#0D0E12]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <DaymarkLogo size={32} />
          <span className="text-lg font-semibold tracking-tight">Daymark</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#9CA3AF] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#pre-register"
            className="inline-flex items-center gap-2 rounded-full bg-[#7C83FF] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#7C83FF]/20 transition-all hover:bg-[#6B73FF] hover:shadow-[#7C83FF]/35 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            <span>Download App</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
              Coming Soon
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#232632] bg-[#15171E] p-2 text-[#9CA3AF] transition-colors hover:text-white md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#232632] bg-[#0D0E12]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#9CA3AF] transition-colors hover:bg-[#15171E] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#pre-register"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#7C83FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6B73FF]"
            >
              <Download className="h-4 w-4" />
              <span>Download App</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                Coming Soon
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
