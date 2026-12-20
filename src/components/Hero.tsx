"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Flame,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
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
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Centered Editorial Hero Copy (Interval-style) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#5E5E5A] shadow-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#143D2B]" />
            <span>Privacy-First · No Account Required</span>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#143D2B]">
            Build Habits That Actually Stick
          </p>

          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#141413] sm:text-5xl lg:text-[62px] lg:leading-[1.06]">
            Turn daily actions into{" "}
            <span className="text-[#143D2B]">visual streaks</span> you refuse to
            break.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5E5E5A] sm:text-lg">
            Zero sign-up required. Instant 1-tap check-ins, 365-day visual
            heatmaps, focus timer, routines, goals, and private Google Drive
            backups.
          </p>

          {/* Store Download Buttons */}
          <div
            id="download"
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#pre-register"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#143D2B] px-6 py-3.5 text-left text-white shadow-md shadow-[#143D2B]/15 transition-all hover:bg-[#1B5139] active:scale-[0.98] sm:w-auto"
            >
              <Smartphone className="h-5 w-5 shrink-0" />
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-white/80">
                  <span>Google Play</span>
                  <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                    Coming Soon
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold leading-tight">
                  Pre-Register (50% Off)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </a>

            <a
              href="#pre-register"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#E4E4DF] bg-white px-6 py-3.5 text-left text-[#141413] shadow-xs transition-all hover:border-[#143D2B]/40 hover:bg-[#FAFAF8] active:scale-[0.98] sm:w-auto"
            >
              <Sparkles className="h-5 w-5 shrink-0 text-[#143D2B]" />
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-[#5E5E5A]">
                  <span>App Store</span>
                  <span className="rounded-full bg-[#143D2B]/10 px-1.5 py-0.5 text-[9px] font-semibold text-[#143D2B]">
                    Coming Soon
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold leading-tight">
                  Pre-Register (50% Off)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#5E5E5A]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#143D2B]" />
              100% Local-First Storage
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#143D2B]" />
              Free Forever up to 4 Habits
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#143D2B]" />
              Package:{" "}
              <code className="font-mono text-[#141413]">
                com.daymark.habittracker.app
              </code>
            </span>
          </div>
        </motion.div>

        {/* Centered Interactive App Preview Container (Interval-style) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mx-auto mt-12 max-w-4xl rounded-[32px] border border-[#E4E4DF] bg-white p-4 shadow-[0_24px_70px_-20px_rgba(20,20,19,0.14)] sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4DF] pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#143D2B]" />
              <span className="text-xs font-semibold text-[#141413]">
                Daymark Today · {completedCount}/{habits.length} done
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#5E5E5A]">
              Tap any check-in button to test
            </span>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Left Mini Sidebar Summary inside preview */}
            <div className="space-y-3 lg:col-span-4">
              <div className="rounded-2xl border border-[#E4E4DF] bg-[#F6F6F3] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5E5E5A]">
                  View Mode
                </p>
                <div className="mt-2 grid grid-cols-3 rounded-xl border border-[#E4E4DF] bg-white p-1">
                  {(["Cards", "5 Days", "Month"] as TodayTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        activeTab === tab
                          ? "bg-[#143D2B] text-white"
                          : "text-[#5E5E5A] hover:text-[#141413]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E4DF] bg-[#F6F6F3] p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413]">
                    <Flame className="h-3.5 w-3.5 text-[#143D2B]" />
                    1-Tap Check-In
                  </span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#143D2B] text-white">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5E5E5A]">
                  All data stays private on your device. No sign-up wall.
                </p>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#E8EFEA] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-[#143D2B]" />
                  <span className="text-xs font-semibold text-[#143D2B]">
                    Focus Timer Ready
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[#143D2B]">
                  25:00
                </span>
              </div>
            </div>

            {/* Right Interactive Habits Preview */}
            <div className="lg:col-span-8">
              {activeTab === "Cards" && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {habits.map((habit) => (
                    <div
                      key={habit.id}
                      className="rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] p-3.5 transition-colors hover:border-[#143D2B]/35"
                    >
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: habit.color }}
                            />
                            <p className="truncate text-xs font-semibold text-[#141413]">
                              {habit.name}
                            </p>
                          </div>
                          <p className="mt-0.5 text-[10px] text-[#5E5E5A]">
                            {habit.streak}d streak · {habit.schedule}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleHabitToday(habit.id)}
                          aria-label={`Toggle ${habit.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all active:scale-90"
                          style={{
                            backgroundColor: habit.completedToday
                              ? habit.color
                              : "#FFFFFF",
                            borderColor: habit.completedToday
                              ? habit.color
                              : "#E4E4DF",
                          }}
                        >
                          <Check
                            className={`h-4 w-4 ${
                              habit.completedToday
                                ? "text-white"
                                : "text-[#5E5E5A]/40"
                            }`}
                          />
                        </button>
                      </div>

                      <div className="overflow-hidden">
                        <HeatmapGrid
                          cells={habit.heatmap}
                          weeks={21}
                          color={habit.color}
                          cellSize={9}
                          gap={2.5}
                          fadeLeft
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "5 Days" && (
                <div className="rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] p-4">
                  <div className="mb-3 grid grid-cols-6 items-center gap-1 text-[11px] font-semibold text-[#5E5E5A]">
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
                        <span className="col-span-1 truncate text-xs font-medium text-[#141413]">
                          {habit.name.split(" ")[0]}
                        </span>
                        {habit.fiveDays.map((done, idx) => {
                          const isToday = idx === 4;
                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={!isToday}
                              onClick={() =>
                                isToday && toggleHabitToday(habit.id)
                              }
                              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-xl border transition-all ${
                                isToday
                                  ? "cursor-pointer active:scale-90"
                                  : "cursor-default"
                              }`}
                              style={{
                                backgroundColor: done
                                  ? habit.color
                                  : "#FFFFFF",
                                borderColor: done ? habit.color : "#E4E4DF",
                                opacity: done ? 1 : 0.75,
                              }}
                            >
                              {done && (
                                <Check className="h-3.5 w-3.5 text-white" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-center text-[11px] text-[#5E5E5A]">
                    Tap any tile under{" "}
                    <strong className="text-[#141413]">Today</strong> to check in
                  </p>
                </div>
              )}

              {activeTab === "Month" && (
                <div className="rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#141413]">
                      Monthly Compact Grid
                    </span>
                    <span className="text-[11px] font-semibold text-[#143D2B]">
                      86% consistency
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {MONTH_GRID_DAYS.map((day) => {
                      const active = day % 6 !== 0;
                      const isToday = day === 30;
                      return (
                        <div
                          key={day}
                          className={`flex h-9 items-center justify-center rounded-xl text-xs font-semibold ${
                            isToday ? "ring-2 ring-[#143D2B]" : ""
                          }`}
                          style={{
                            backgroundColor: active
                              ? day % 2 === 0
                                ? "#143D2B"
                                : "#10B981"
                              : "#FFFFFF",
                            color: active ? "#FFFFFF" : "#5E5E5A",
                            border: active ? "none" : "1px solid #E4E4DF",
                          }}
                        >
                          {day}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
