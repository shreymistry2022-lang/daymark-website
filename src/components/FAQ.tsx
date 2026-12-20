"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Do I need to create an account?",
    answer:
      "No. Daymark works locally on your device immediately after you open it. There is no sign-up screen, no email required, and no personal data stored on our servers.",
  },
  {
    question: "How does backup work if I switch phones?",
    answer:
      "You can enable optional automatic daily backups to your own private Google Drive appDataFolder, or export and restore your complete history anytime as free JSON or CSV files.",
  },
  {
    question: "What happens after 4 habits?",
    answer:
      "Daymark Free lets you track up to 4 active habits forever with full backups and exports. Whenever you're ready for unlimited habits, Focus Timer, Routines, Goals, Reports, and OLED themes, you can upgrade to Daymark Pro via Monthly ($2.99/mo), Annual ($14.99/yr with a 7-day free trial), or Lifetime ($24.99 one-time).",
  },
  {
    question: "Are subscriptions tied to my store account?",
    answer:
      "Yes. All Daymark Pro subscriptions and Lifetime unlocks are managed directly through your Google Play or Apple App Store account — no Daymark login or password needed.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#E4E4DF] bg-[#F6F6F3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-[#E4E4DF] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#143D2B]">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[22px] border border-[#E4E4DF] bg-white shadow-xs transition-colors hover:border-[#143D2B]/30"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-[#141413]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#5E5E5A] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#143D2B]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#E4E4DF] px-6 pt-3 pb-5 text-sm leading-relaxed text-[#5E5E5A]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
