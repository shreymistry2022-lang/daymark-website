"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Flame,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
  Plus,
} from "lucide-react";
import { HERO_HABITS, type DemoHabit } from "@/lib/habitData";
import { HeatmapGrid } from "./HeatmapGrid";

type TodayTab = "Cards" | "5 Days" | "Month";

const FIVE_DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Today"];
const MONTH_GRID_DAYS = Array.from({ length: 30 }, (_, i) => i + 1);

export function Hero() {
  const [activeTab, setActiveTab] = useState<TodayTab>("Cards");
  const [habits, setHabits] = useState<DemoHabit[]>(HERO_HABITS);

  const toggleHabitToday = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const nextCompleted = !h.completedToday;
        const nextHeatmap = [...h.heatmap];
        nextHeatmap[nextHeatmap.length - 1] = nextCompleted ? 3 : 0;
        const nextFiveDays = [...h.fiveDays];
        nextFiveDays[nextFiveDays.length - 1] = nextCompleted;
        return {
          ...h,
          completedToday: nextCompleted,
          streak: nextCompleted ? h.streak + 1 : Math.max(0, h.streak - 1),
          heatmap: nextHeatmap,
          fiveDays: nextFiveDays,
        };
      })
    );
  };

  const completedCount = habits.filter((h) => h.completedToday).length;

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-10 sm:pb-20">
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-[#7C83FF]/12 blur-[130px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#232632] bg-[#15171E] px-3.5 py-1.5 text-xs font-medium text-[#9CA3AF]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Privacy-First · No Account Required</span>
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7C83FF]">
            Build Habits That Actually Stick
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            Turn daily actions into{" "}
            <span className="bg-gradient-to-r from-[#7C83FF] via-[#A5AAFF] to-[#10B981] bg-clip-text text-transparent">
              visual streaks
            </span>{" "}
            you refuse to break.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg lg:mx-0">
            Zero sign-up required. Instant 1-tap check-ins, 365-day visual
            heatmaps, focus timer, routines, goals, and private Google Drive
            backups.
          </p>

          {/* Store Download Buttons */}
          <div
            id="download"
            className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start"
          >
            <a
              href="#pre-register"
              className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#7C83FF] px-5 py-3.5 text-left text-white shadow-lg shadow-[#7C83FF]/25 transition-all hover:bg-[#6B73FF] hover:shadow-[#7C83FF]/40 active:scale-[0.98] sm:w-auto"
            >
              <Smartphone className="h-5 w-5 shrink-0" />
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-white/80">
                  <span>Google Play</span>
                  <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                    Coming Soon
                  </span>
                </div>
                <div className="text-sm font-semibold leading-tight">
                  Pre-Register (50% Off)
                </div>
              </div>
            </a>

            <a
              href="#pre-register"
              className="inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-[#232632] bg-[#15171E] px-5 py-3.5 text-left text-white transition-all hover:border-[#7C83FF]/50 hover:bg-[#1B1E28] active:scale-[0.98] sm:w-auto"
            >
              <Sparkles className="h-5 w-5 shrink-0 text-[#7C83FF]" />
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF]">
                  <span>App Store</span>
                  <span className="rounded-full bg-[#7C83FF]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[#A5AAFF]">
                    Coming Soon
                  </span>
                </div>
                <div className="text-sm font-semibold leading-tight">
                  Pre-Register (50% Off)
                </div>
              </div>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#9CA3AF] lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              100% Local-First Storage
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              Free Forever up to 4 Habits
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              Package: <code className="font-mono text-white/80">com.daymark.habittracker.app</code>
            </span>
          </div>
        </motion.div>

        {/* Right Interactive Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="relative w-full max-w-[330px] rounded-[34px] border-[5px] border-[#232632] bg-[#0D0E12] p-3 shadow-2xl shadow-black/70">
            {/* Phone Notch / Dynamic Island */}
            <div className="mx-auto mb-2.5 h-4 w-20 rounded-full bg-[#15171E]" />

            {/* App Header */}
            <div className="mb-2.5 flex items-center justify-between px-1">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF]">
                  Today · {completedCount}/{habits.length} done
                </p>
                <h2 className="text-base font-bold text-white">Daymark</h2>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#232632] bg-[#15171E] px-2 py-0.5 text-[10px] font-medium text-[#10B981]">
                  <Flame className="h-3 w-3" />
                  1-Tap
                </span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#7C83FF] text-white">
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            {/* View Switcher: Cards | 5 Days | Month */}
            <div className="mb-2.5 grid grid-cols-3 rounded-xl border border-[#232632] bg-[#15171E] p-1">
              {(["Cards", "5 Days", "Month"] as TodayTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg py-1 text-[11px] font-semibold transition-all ${
                    activeTab === tab
                      ? "bg-[#7C83FF] text-white shadow-sm"
                      : "text-[#9CA3AF] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Views */}
            {activeTab === "Cards" && (
              <div className="space-y-2">
                {habits.map((habit) => (
                  <div
                    key={habit.id}
                    className="rounded-2xl border border-[#232632] bg-[#15171E] p-2.5 transition-colors hover:border-[#323648]"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: habit.color }}
                          />
                          <p className="truncate text-[11px] font-semibold text-white">
                            {habit.name}
                          </p>
                        </div>
                        <p className="text-[9px] text-[#9CA3AF]">
                          {habit.streak}d streak · {habit.schedule}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleHabitToday(habit.id)}
                        aria-label={`Toggle ${habit.name}`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all active:scale-90"
                        style={{
                          backgroundColor: habit.completedToday
                            ? habit.color
                            : "#0D0E12",
                          borderColor: habit.completedToday
                            ? habit.color
                            : "#232632",
                        }}
                      >
                        <Check
                          className={`h-3.5 w-3.5 ${
                            habit.completedToday
                              ? "text-white"
                              : "text-[#9CA3AF]/40"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="overflow-hidden">
                      <HeatmapGrid
                        cells={habit.heatmap}
                        weeks={21}
                        color={habit.color}
                        cellSize={8}
                        gap={2.5}
                        fadeLeft
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "5 Days" && (
              <div className="rounded-[20px] border border-[#232632] bg-[#15171E] p-3.5">
                <div className="mb-3 grid grid-cols-6 items-center gap-1 text-[10px] font-medium text-[#9CA3AF]">
                  <span className="col-span-1">Habit</span>
                  {FIVE_DAY_LABELS.map((d) => (
                    <span key={d} className="text-center">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="space-y-3">
                  {habits.map((habit) => (
                    <div
                      key={habit.id}
                      className="grid grid-cols-6 items-center gap-1"
                    >
                      <span className="col-span-1 truncate text-[11px] font-medium text-white">
                        {habit.name.split(" ")[0]}
                      </span>
                      {habit.fiveDays.map((done, idx) => {
                        const isToday = idx === 4;
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={!isToday}
                            onClick={() => isToday && toggleHabitToday(habit.id)}
                            className={`mx-auto flex h-7 w-7 items-center justify-center rounded-lg border transition-all ${
                              isToday ? "cursor-pointer active:scale-90" : "cursor-default"
                            }`}
                            style={{
                              backgroundColor: done ? habit.color : "#0D0E12",
                              borderColor: done ? habit.color : "#232632",
                              opacity: done ? 1 : 0.65,
                            }}
                          >
                            {done && <Check className="h-3.5 w-3.5 text-white" />}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-[10px] text-[#9CA3AF]">
                  Tap any tile under <span className="text-white">Today</span> to check in
                </p>
              </div>
            )}

            {activeTab === "Month" && (
              <div className="rounded-[20px] border border-[#232632] bg-[#15171E] p-3.5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    November · Compact Grid
                  </span>
                  <span className="text-[10px] font-medium text-[#10B981]">
                    86% consistency
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {MONTH_GRID_DAYS.map((day) => {
                    const active = day % 6 !== 0;
                    const isToday = day === 30;
                    return (
                      <div
                        key={day}
                        className={`flex h-8 items-center justify-center rounded-lg text-[11px] font-medium ${
                          isToday
                            ? "ring-2 ring-[#7C83FF] text-white"
                            : "text-white/90"
                        }`}
                        style={{
                          backgroundColor: active
                            ? day % 2 === 0
                              ? "#7C83FF"
                              : "#10B981"
                            : "#0D0E12",
                          opacity: active ? (day > 22 ? 1 : 0.72) : 0.55,
                        }}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bottom Focus Timer Pill inside phone */}
            <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#232632] bg-[#15171E] px-3 py-2">
              <div className="flex items-center gap-2">
                <Timer className="h-3.5 w-3.5 text-[#7C83FF]" />
                <span className="text-[11px] font-medium text-white">
                  Focus Timer Ready
                </span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#10B981]">
                25:00
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
