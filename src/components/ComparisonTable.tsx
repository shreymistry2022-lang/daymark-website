"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const COMPARISON_ROWS = [
  { feature: "No Sign-Up Required", daymark: true, basic: false },
  { feature: "365-Day Heatmap", daymark: true, basic: false },
  { feature: "Google Drive Backup", daymark: true, basic: false },
  { feature: "Focus Timer", daymark: true, basic: false },
  { feature: "Routines", daymark: true, basic: false },
  { feature: "Goals & Milestones", daymark: true, basic: false },
  { feature: "Weekly / Monthly Reports", daymark: true, basic: false },
  { feature: "Home Screen Widget", daymark: true, basic: true },
];

export function ComparisonTable() {
  return (
    <section id="compare" className="border-t border-[#232632]/70 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-[#232632] bg-[#15171E] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#10B981]">
            Compare
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Daymark vs. Basic Habit Trackers
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF]">
            See why privacy-conscious builders and daily achievers switch to
            Daymark.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-10 overflow-hidden rounded-[24px] border border-[#232632] bg-[#15171E]"
        >
          <div className="grid grid-cols-12 border-b border-[#232632] bg-[#0D0E12]/70 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] sm:px-7">
            <div className="col-span-6 sm:col-span-6">Feature</div>
            <div className="col-span-3 text-center text-[#7C83FF]">Daymark</div>
            <div className="col-span-3 text-center">Basic Trackers</div>
          </div>

          <div className="divide-y divide-[#232632]/70">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-12 items-center px-5 py-4 transition-colors hover:bg-[#1B1E28]/60 sm:px-7"
              >
                <div className="col-span-6 text-sm font-medium text-white">
                  {row.feature}
                </div>
                <div className="col-span-3 flex justify-center">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#10B981]/15 text-[#10B981]">
                    <Check className="h-4 w-4" />
                  </span>
                </div>
                <div className="col-span-3 flex justify-center">
                  {row.basic ? (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#232632] text-[#9CA3AF]">
                      <Check className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#232632]/50 text-[#9CA3AF]/60">
                      <X className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
