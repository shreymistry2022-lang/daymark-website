"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Crown, Sparkles } from "lucide-react";

const FREE_FEATURES = [
  "Up to 4 active habits",
  "Instant 1-tap check-ins",
  "Today views (Cards, 5 Days, Month)",
  "Basic calendar & 365-day heatmaps",
  "Google Drive daily backup",
  "Free JSON & CSV export / restore",
];

const PRO_BENEFITS = [
  "Unlimited active habits & routines",
  "Built-in Focus Timer & session logs",
  "Goals, milestones & Daily Journal",
  "Weekly & Monthly reports + achievements",
  "OLED Pure Black & custom themes",
  "Home screen widgets & 1-tap notifications",
];

const PRO_PLANS = [
  {
    name: "Monthly",
    price: "$2.99",
    cadence: "/ month",
    subtext: "Flexible month-to-month access",
    badge: null,
    highlighted: false,
  },
  {
    name: "Annual",
    price: "$14.99",
    cadence: "/ year",
    subtext: "Includes 7-day free trial",
    badge: "Most Popular — Save 58%",
    highlighted: true,
  },
  {
    name: "Lifetime",
    price: "$24.99",
    cadence: "one-time",
    subtext: "Own Daymark Pro forever — no recurring fees",
    badge: "Best Long-Term Value",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-[#10241B] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-[#254737] bg-[#173125] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9BB8A8]">
            Simple, Honest Pricing
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            Start free forever.{" "}
            <span className="text-[#9BB8A8]">
              Upgrade only if you want more.
            </span>
          </h2>
          <p className="mt-3 text-base text-[#B7CEC2]">
            No dark patterns, no account walls. Managed directly through Google
            Play or the App Store.
          </p>
        </motion.div>

        {/* Free Forever Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-12 rounded-[26px] border border-[#254737] bg-[#173125] p-6 sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#10B981]/20 px-3 py-1 text-xs font-semibold text-[#A7F3D0]">
                Free Forever
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-white">$0</span>
                <span className="text-sm text-[#9BB8A8]">/ forever</span>
              </div>
              <p className="mt-2 text-sm text-[#B7CEC2]">
                Everything you need to build your core daily habits — with
                backups and exports included from day one.
              </p>
              <a
                href="#pre-register"
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#10241B] transition-colors hover:bg-[#F6F6F3]"
              >
                Download Free (Coming Soon)
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {FREE_FEATURES.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2.5 rounded-xl border border-[#254737] bg-[#10241B] px-3.5 py-2.5 text-sm text-white"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#A7F3D0]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Daymark Pro Header */}
        <div className="mt-12 mb-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5 text-[#A7F3D0]" />
            <h3 className="text-xl font-semibold text-white">Daymark Pro</h3>
          </div>
          <p className="text-xs text-[#9BB8A8]">
            All Pro plans unlock every feature below:
          </p>
        </div>

        {/* 3 Transparent Pro Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {PRO_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`relative flex flex-col justify-between rounded-[26px] border p-6 sm:p-7 ${
                plan.highlighted
                  ? "border-white/50 bg-[#1B3A2C] shadow-xl"
                  : "border-[#254737] bg-[#173125]"
              }`}
            >
              {plan.badge && (
                <div
                  className={`mb-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    plan.highlighted
                      ? "bg-white text-[#10241B]"
                      : "bg-[#10B981]/20 text-[#A7F3D0]"
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {plan.badge}
                </div>
              )}

              <div>
                <h4 className="text-lg font-semibold text-white">
                  {plan.name}
                </h4>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[#9BB8A8]">{plan.cadence}</span>
                </div>
                <p className="mt-2 text-sm text-[#B7CEC2]">{plan.subtext}</p>

                <ul className="mt-6 space-y-2.5 border-t border-[#254737] pt-5">
                  {PRO_BENEFITS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#B7CEC2]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A7F3D0]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#pre-register"
                className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                  plan.highlighted
                    ? "bg-white text-[#10241B] hover:bg-[#F6F6F3]"
                    : "border border-[#254737] bg-[#10241B] text-white hover:border-white/40"
                }`}
              >
                {plan.name === "Annual"
                  ? "Start 7-Day Free Trial (Coming Soon)"
                  : `Get ${plan.name} (Coming Soon)`}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
