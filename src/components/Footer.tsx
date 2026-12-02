import React from "react";
import Link from "next/link";
import { DaymarkLogo } from "./DaymarkLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#232632] bg-[#0D0E12] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <DaymarkLogo size={28} />
            <span className="text-base font-semibold tracking-tight">
              Daymark
            </span>
          </Link>
          <p className="text-xs text-[#9CA3AF]">
            Build Habits That Actually Stick · Indie privacy-first habit tracker.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#9CA3AF]">
          <Link
            href="/privacy"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="transition-colors hover:text-white"
          >
            Terms of Service
          </Link>
          <span className="text-[#9CA3AF]/70">
            © 2026 Daymark. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
