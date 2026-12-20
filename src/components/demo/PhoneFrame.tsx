"use client";

import React from "react";
import { Battery, Signal, Wifi } from "lucide-react";

interface PhoneFrameProps {
  theme: "dark" | "light";
  isHomeScreen?: boolean;
  children: React.ReactNode;
  bottomNav?: React.ReactNode;
  overlay?: React.ReactNode;
}

export function PhoneFrame({
  theme,
  isHomeScreen = false,
  children,
  bottomNav,
  overlay,
}: PhoneFrameProps) {
  const bgColor = isHomeScreen
    ? "#080A12"
    : theme === "dark"
      ? "#0D0E12"
      : "#F8FAFC";
  const statusTextColor =
    isHomeScreen || theme === "dark" ? "text-white" : "text-slate-900";

  return (
    <div className="relative mx-auto w-full max-w-[350px] select-none">
      {/* Side Hardware Buttons */}
      <div
        aria-hidden="true"
        className="absolute top-28 -left-[5px] h-10 w-[4px] rounded-l-md bg-[#2A2D3A]"
      />
      <div
        aria-hidden="true"
        className="absolute top-42 -left-[5px] h-12 w-[4px] rounded-l-md bg-[#2A2D3A]"
      />
      <div
        aria-hidden="true"
        className="absolute top-36 -right-[5px] h-16 w-[4px] rounded-r-md bg-[#2A2D3A]"
      />

      {/* Metallic Rim & Outer Chassis */}
      <div className="rounded-[52px] bg-gradient-to-b from-[#323648] via-[#1C1E28] to-[#272A38] p-[3px] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85)]">
        <div
          className="relative flex h-[640px] w-full flex-col overflow-hidden rounded-[46px] border-[7px] border-[#090A0E]"
          style={{ backgroundColor: bgColor }}
        >
          {/* Dynamic Island / Speaker Cutout */}
          <div className="pointer-events-none absolute top-2.5 left-1/2 z-30 flex h-[24px] w-[104px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-3 shadow-inner">
            <span className="h-2 w-2 rounded-full bg-[#151824]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#11192E] ring-1 ring-[#1E293B]" />
          </div>

          {/* Mobile Status Bar */}
          <div
            className={`relative z-20 flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-[11px] font-semibold ${statusTextColor}`}
          >
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <Battery className="h-4 w-4" />
            </div>
          </div>

          {/* Internal Scrollable App Viewport */}
          <div className="scrollbar-subtle relative flex-1 overflow-y-auto overflow-x-hidden px-4 pb-4">
            {children}
          </div>

          {/* Bottom Tab Navigation (when inside app) */}
          {bottomNav && <div className="relative z-20 shrink-0">{bottomNav}</div>}

          {/* Gesture Home Indicator */}
          <div
            className="flex h-5 shrink-0 items-center justify-center"
            style={{ backgroundColor: isHomeScreen ? "transparent" : bgColor }}
          >
            <span
              className={`h-1 w-28 rounded-full ${
                isHomeScreen || theme === "dark"
                  ? "bg-white/25"
                  : "bg-slate-900/25"
              }`}
            />
          </div>

          {/* In-Phone Overlays / Bottom Sheets / Modals */}
          {overlay}
        </div>
      </div>
    </div>
  );
}
