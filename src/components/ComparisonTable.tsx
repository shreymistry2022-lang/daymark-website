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
    <section
      id="compare"
      className="border-t border-[#E4E4DF] bg-[#F6F6F3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-[#E4E4DF] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#143D2B]">
            Compare
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-4xl">
            Daymark vs. Basic Habit Trackers
          </h2>
          <p className="mt-3 text-base text-[#5E5E5A]">
            See why privacy-conscious builders and daily achievers switch to
            Daymark.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-10 overflow-hidden rounded-[26px] border border-[#E4E4DF] bg-white shadow-xs"
        >
          <div className="grid grid-cols-12 border-b border-[#E4E4DF] bg-[#FAFAF8] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#5E5E5A] sm:px-7">
            <div className="col-span-6">Feature</div>
            <div className="col-span-3 text-center text-[#143D2B]">Daymark</div>
            <div className="col-span-3 text-center">Basic Trackers</div>
          </div>

          <div className="divide-y divide-[#E4E4DF]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-12 items-center px-5 py-4 transition-colors hover:bg-[#FAFAF8] sm:px-7"
              >
                <div className="col-span-6 text-sm font-medium text-[#141413]">
                  {row.feature}
                </div>
                <div className="col-span-3 flex justify-center">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#143D2B]/12 text-[#143D2B]">
                    <Check className="h-4 w-4" />
                  </span>
                </div>
                <div className="col-span-3 flex justify-center">
                  {row.basic ? (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F6F3] text-[#5E5E5A]">
                      <Check className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F6F3] text-[#5E5E5A]/50">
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
