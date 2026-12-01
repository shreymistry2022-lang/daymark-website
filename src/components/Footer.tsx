import React from "react";
import { DaymarkLogo } from "./DaymarkLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#232632] bg-[#0D0E12] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <a href="#" className="flex items-center gap-2.5 text-white">
            <DaymarkLogo size={28} />
            <span className="text-base font-semibold tracking-tight">
              Daymark
            </span>
          </a>
          <p className="text-xs text-[#9CA3AF]">
            Build Habits That Actually Stick · Indie privacy-first habit tracker.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#9CA3AF]">
          <a
            href="https://shreymistry2022-lang.github.io/Daymark/privacy.html"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </a>
          <a
            href="https://shreymistry2022-lang.github.io/Daymark/terms.html"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Terms of Service
          </a>
          <span className="text-[#9CA3AF]/70">
            © 2026 Daymark. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
