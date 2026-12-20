"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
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
    <header className="sticky top-3 z-50 mx-auto w-full max-w-5xl px-4 sm:px-6">
      <div className="flex h-14 items-center justify-between rounded-full border border-[#E4E4DF] bg-white/90 px-4 shadow-[0_6px_28px_-10px_rgba(20,20,19,0.12)] backdrop-blur-xl sm:px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#141413] transition-opacity hover:opacity-85"
        >
          <DaymarkLogo size={28} />
          <span className="text-base font-semibold tracking-tight">Daymark</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5E5E5A] transition-colors hover:text-[#141413]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#pre-register"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#143D2B] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#1B5139] active:scale-[0.98]"
          >
            <span>Download App</span>
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide">
              Coming Soon
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-[#E4E4DF] bg-[#F6F6F3] p-2 text-[#5E5E5A] transition-colors hover:text-[#141413] md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mt-2 rounded-3xl border border-[#E4E4DF] bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-3.5 py-2 text-sm font-medium text-[#5E5E5A] transition-colors hover:bg-[#F6F6F3] hover:text-[#141413]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#pre-register"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#143D2B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B5139]"
            >
              <span>Download App</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                Coming Soon
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
