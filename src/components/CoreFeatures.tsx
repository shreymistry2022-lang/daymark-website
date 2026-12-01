"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Pause,
  Play,
  ShieldAlert,
  Smartphone,
  StickyNote,
} from "lucide-react";
import { FULL_YEAR_HABITS, MONTH_LABELS } from "@/lib/habitData";
import { HeatmapGrid } from "./HeatmapGrid";

const SCHEDULES = ["Daily", "Weekdays", "Weekends", "Custom"] as const;

export function CoreFeatures() {
  // Interactive 365-day heatmap state
  const [selectedHabitIdx, setSelectedHabitIdx] = useState(0);
  const [yearGrid, setYearGrid] = useState<number[]>(
    () => FULL_YEAR_HABITS[0].cells
  );
  const [activeMonthIdx, setActiveMonthIdx] = useState(10); // Nov
  const [activeYear, setActiveYear] = useState(2026);

  // Interactive Positive/Quit + Pause Mode
  const [isPaused, setIsPaused] = useState(false);
  const [selectedSchedule, setSelectedSchedule] =
    useState<(typeof SCHEDULES)[number]>("Daily");

  // Interactive 1-Tap Notification & Widget
  const [notifDone, setNotifDone] = useState(false);
  const [widgetTasks, setWidgetTasks] = useState([
    { id: "w1", label: "Morning Hydration", color: "#06B6D4", done: true },
    { id: "w2", label: "25m Focus Sprint", color: "#7C83FF", done: false },
    { id: "w3", label: "Read 20 Pages", color: "#10B981", done: false },
  ]);

  const activeHabit = FULL_YEAR_HABITS[selectedHabitIdx];

  const handleSelectHabit = (idx: number) => {
    setSelectedHabitIdx(idx);
    setYearGrid(FULL_YEAR_HABITS[idx].cells);
  };

  const handleToggleCell = (cellIdx: number) => {
    setYearGrid((prev) => {
      const copy = [...prev];
      copy[cellIdx] = copy[cellIdx] > 0 ? 0 : 3;
      return copy;
    });
  };

  const toggleWidgetTask = (id: string) => {
    setWidgetTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-[#232632] bg-[#15171E] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#7C83FF]">
            Core Habit Tracking
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you love about visual streak tracking — refined.
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF]">
            Built for speed and clarity. Switch views in one tap, inspect your
            entire year, and check in without even opening the app.
          </p>
        </motion.div>

        {/* Interactive 365-Day Scrollable Heatmap Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-[24px] border border-[#232632] bg-[#15171E] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                <Calendar className="h-4 w-4" />
                Live Interactive 365-Day Heatmap
              </div>
              <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Full-Year Scrollable Grid &amp; Swipeable Calendar
              </h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Click any square below to toggle completion. Switch habits or
                scrub through months with the Month/Year picker.
              </p>
            </div>

            {/* Month / Year Wheel Picker Preview */}
            <div className="flex items-center gap-2 self-start rounded-2xl border border-[#232632] bg-[#0D0E12] px-3 py-2">
              <button
                type="button"
                onClick={() =>
                  setActiveMonthIdx((prev) => (prev === 0 ? 11 : prev - 1))
                }
                className="rounded-lg p-1 text-[#9CA3AF] hover:bg-[#15171E] hover:text-white"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[82px] text-center font-mono text-xs font-semibold text-white">
                {MONTH_LABELS[activeMonthIdx]} {activeYear}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveMonthIdx((prev) => (prev === 11 ? 0 : prev + 1))
                }
                className="rounded-lg p-1 text-[#9CA3AF] hover:bg-[#15171E] hover:text-white"
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveYear((y) => (y === 2026 ? 2025 : 2026))}
                className="ml-1 rounded-lg border border-[#232632] bg-[#15171E] px-2 py-0.5 text-[11px] font-medium text-[#7C83FF] hover:border-[#7C83FF]/50"
              >
                Switch Year
              </button>
            </div>
          </div>

          {/* Habit Selector Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {FULL_YEAR_HABITS.map((h, idx) => (
              <button
                key={h.id}
                type="button"
                onClick={() => handleSelectHabit(idx)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedHabitIdx === idx
                    ? "border-white/25 bg-[#1B1E28] text-white shadow-sm"
                    : "border-[#232632] bg-[#0D0E12] text-[#9CA3AF] hover:text-white"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: h.color }}
                />
                {h.name}
                <span className="font-mono text-[10px] opacity-75">
                  {h.streak}d
                </span>
              </button>
            ))}
          </div>

          {/* Scrollable 52-Week Heatmap */}
          <div className="scrollbar-subtle mt-5 overflow-x-auto pb-3">
            <div className="min-w-[680px]">
              <div className="mb-2 flex justify-between px-1 text-[11px] font-medium text-[#9CA3AF]">
                {MONTH_LABELS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
              <HeatmapGrid
                cells={yearGrid}
                weeks={52}
                color={activeHabit.color}
                cellSize={11}
                gap={3}
                fadeLeft
                interactive
                onToggleCell={handleToggleCell}
              />
            </div>
          </div>

          {/* Per-Day Note Pill */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#232632] bg-[#0D0E12] px-4 py-3 text-xs">
            <div className="flex items-center gap-2.5 text-[#9CA3AF]">
              <StickyNote className="h-4 w-4 text-[#F59E0B]" />
              <span>
                <strong className="text-white">Per-Day Note ({MONTH_LABELS[activeMonthIdx]} 14):</strong>{" "}
                &ldquo;Completed right after morning coffee — zero friction.&rdquo;
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#7C83FF]">
              Tap any tile above to preview
            </span>
          </div>
        </motion.div>

        {/* 3 Feature Cards Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Card 1: 3 Dashboard Views */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-[22px] border border-[#232632] bg-[#15171E] p-6"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#7C83FF]/15 text-[#7C83FF]">
                <LayoutGrid className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                3 Dashboard Views
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                Switch effortlessly between{" "}
                <span className="text-white">Cards</span> (with shaded 21-week
                heatmaps), <span className="text-white">5-Day Matrix</span>, and{" "}
                <span className="text-white">Compact Month Grid</span>.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#232632] bg-[#0D0E12] p-3">
              <div className="rounded-xl border border-[#7C83FF]/40 bg-[#15171E] p-2 text-center">
                <div className="mx-auto mb-1.5 h-2 w-8 rounded bg-[#7C83FF]" />
                <span className="text-[11px] font-semibold text-white">
                  Cards
                </span>
              </div>
              <div className="rounded-xl border border-[#232632] bg-[#15171E] p-2 text-center">
                <div className="mx-auto mb-1.5 flex justify-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className="h-2 w-1.5 rounded-sm bg-[#10B981]"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#9CA3AF]">
                  5 Days
                </span>
              </div>
              <div className="rounded-xl border border-[#232632] bg-[#15171E] p-2 text-center">
                <div className="mx-auto mb-1.5 grid w-6 grid-cols-3 gap-0.5">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <span
                      key={n}
                      className="h-1.5 w-1.5 rounded-[1px] bg-[#06B6D4]"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#9CA3AF]">
                  Month
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Positive & Quit Habits + Pause Mode */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-[22px] border border-[#232632] bg-[#15171E] p-6"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#F59E0B]">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                Positive &amp; Quit Habits + Pause Mode
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                Build good habits or break bad ones with flexible schedules.
                Going on vacation or sick? Pause anytime without losing your
                streak.
              </p>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-[#232632] bg-[#0D0E12] p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {SCHEDULES.map((sched) => (
                  <button
                    key={sched}
                    type="button"
                    onClick={() => setSelectedSchedule(sched)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      selectedSchedule === sched
                        ? "bg-[#7C83FF] text-white"
                        : "bg-[#15171E] text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    {sched}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#232632] bg-[#15171E] px-3 py-2">
                <div>
                  <p className="text-xs font-semibold text-white">
                    No Added Sugar{" "}
                    <span className="text-[10px] text-[#F59E0B]">(Quit)</span>
                  </p>
                  <p className="text-[10px] text-[#9CA3AF]">
                    {isPaused
                      ? "Paused · Streak frozen at 19d"
                      : `Active · ${selectedSchedule}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isPaused
                      ? "bg-[#10B981]/20 text-[#10B981]"
                      : "bg-[#F59E0B]/20 text-[#F59E0B]"
                  }`}
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3 w-3" /> Resume
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" /> Pause
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Home Screen Widget & 1-Tap Notification Complete */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="flex flex-col justify-between rounded-[22px] border border-[#232632] bg-[#15171E] p-6"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981]">
                <Smartphone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                Home Screen Widget &amp; 1-Tap Notifications
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                Check off habits straight from your lock screen notification or
                glance at your Today widget without opening the app.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              {/* Interactive Notification */}
              <div className="flex items-center justify-between rounded-2xl border border-[#232632] bg-[#0D0E12] px-3 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Bell className="h-4 w-4 text-[#7C83FF]" />
                  <div>
                    <p className="text-[11px] font-semibold text-white">
                      Evening Stretch
                    </p>
                    <p className="text-[10px] text-[#9CA3AF]">
                      {notifDone ? "Checked in via notification!" : "Reminder · 8:30 PM"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifDone((d) => !d)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    notifDone
                      ? "bg-[#10B981] text-white"
                      : "bg-[#7C83FF]/20 text-[#7C83FF] hover:bg-[#7C83FF] hover:text-white"
                  }`}
                >
                  {notifDone ? "Done ✓" : "Complete"}
                </button>
              </div>

              {/* Interactive Today Widget */}
              <div className="rounded-2xl border border-[#232632] bg-[#0D0E12] p-3">
                <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  <span>Today Widget</span>
                  <span className="text-[#10B981]">
                    {widgetTasks.filter((t) => t.done).length}/{widgetTasks.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {widgetTasks.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleWidgetTask(task.id)}
                      className="flex w-full items-center justify-between rounded-xl bg-[#15171E] px-2.5 py-1.5 text-left transition-colors hover:bg-[#1B1E28]"
                    >
                      <span
                        className={`text-xs font-medium ${
                          task.done
                            ? "text-[#9CA3AF] line-through"
                            : "text-white"
                        }`}
                      >
                        {task.label}
                      </span>
                      <span
                        className="flex h-4 w-4 items-center justify-center rounded-md border"
                        style={{
                          backgroundColor: task.done ? task.color : "transparent",
                          borderColor: task.done ? task.color : "#34384A",
                        }}
                      >
                        {task.done && <Check className="h-3 w-3 text-white" />}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
