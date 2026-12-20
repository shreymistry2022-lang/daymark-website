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
  const [selectedHabitIdx, setSelectedHabitIdx] = useState(0);
  const [yearGrid, setYearGrid] = useState<number[]>(
    () => FULL_YEAR_HABITS[0].cells
  );
  const [activeMonthIdx, setActiveMonthIdx] = useState(10);
  const [activeYear, setActiveYear] = useState(2026);

  const [isPaused, setIsPaused] = useState(false);
  const [selectedSchedule, setSelectedSchedule] =
    useState<(typeof SCHEDULES)[number]>("Daily");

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
    <section
      id="features"
      className="rounded-t-[36px] bg-[#23171C] py-20 text-[#FAF7F5] sm:rounded-t-[48px] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-[#432E38] bg-[#2E1F26] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#D8B4C2]">
            Core Habit Tracking
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#FAF7F5] sm:text-4xl">
            Everything you love about visual streak tracking — refined.
          </h2>
          <p className="mt-3 text-base text-[#CBB7BF]">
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
          className="mt-12 rounded-[28px] border border-[#432E38] bg-[#2E1F26] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                <Calendar className="h-4 w-4" />
                Live Interactive 365-Day Heatmap
              </div>
              <h3 className="mt-1 text-xl font-semibold text-[#FAF7F5] sm:text-2xl">
                Full-Year Scrollable Grid &amp; Swipeable Calendar
              </h3>
              <p className="mt-1 text-sm text-[#CBB7BF]">
                Click any square below to toggle completion. Switch habits or
                scrub through months with the Month/Year picker.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-2xl border border-[#432E38] bg-[#23171C] px-3 py-2">
              <button
                type="button"
                onClick={() =>
                  setActiveMonthIdx((prev) => (prev === 0 ? 11 : prev - 1))
                }
                className="rounded-lg p-1 text-[#CBB7BF] hover:bg-[#2E1F26] hover:text-white"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[82px] text-center font-mono text-xs font-semibold text-[#FAF7F5]">
                {MONTH_LABELS[activeMonthIdx]} {activeYear}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveMonthIdx((prev) => (prev === 11 ? 0 : prev + 1))
                }
                className="rounded-lg p-1 text-[#CBB7BF] hover:bg-[#2E1F26] hover:text-white"
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveYear((y) => (y === 2026 ? 2025 : 2026))}
                className="ml-1 rounded-lg border border-[#432E38] bg-[#2E1F26] px-2 py-0.5 text-[11px] font-medium text-[#FAF7F5] hover:border-white/40"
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
                    ? "border-white/40 bg-[#3B2831] text-white shadow-sm"
                    : "border-[#432E38] bg-[#23171C] text-[#CBB7BF] hover:text-white"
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
              <div className="mb-2 flex justify-between px-1 text-[11px] font-medium text-[#CBB7BF]">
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#432E38] bg-[#23171C] px-4 py-3 text-xs">
            <div className="flex items-center gap-2.5 text-[#CBB7BF]">
              <StickyNote className="h-4 w-4 text-[#F59E0B]" />
              <span>
                <strong className="text-[#FAF7F5]">
                  Per-Day Note ({MONTH_LABELS[activeMonthIdx]} 14):
                </strong>{" "}
                &ldquo;Completed right after morning coffee — zero friction.&rdquo;
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#D8B4C2]">
              Tap any tile above to preview
            </span>
          </div>
        </motion.div>

        {/* 3 Feature Cards Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-[24px] border border-[#432E38] bg-[#2E1F26] p-6"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-[#FAF7F5]">
                <LayoutGrid className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#FAF7F5]">
                3 Dashboard Views
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBB7BF]">
                Switch effortlessly between{" "}
                <span className="text-white">Cards</span> (with shaded 21-week
                heatmaps), <span className="text-white">5-Day Matrix</span>, and{" "}
                <span className="text-white">Compact Month Grid</span>.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#432E38] bg-[#23171C] p-3">
              <div className="rounded-xl border border-white/25 bg-[#2E1F26] p-2 text-center">
                <div className="mx-auto mb-1.5 h-2 w-8 rounded bg-[#7C83FF]" />
                <span className="text-[11px] font-semibold text-white">
                  Cards
                </span>
              </div>
              <div className="rounded-xl border border-[#432E38] bg-[#2E1F26] p-2 text-center">
                <div className="mx-auto mb-1.5 flex justify-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className="h-2 w-1.5 rounded-sm bg-[#10B981]"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#CBB7BF]">
                  5 Days
                </span>
              </div>
              <div className="rounded-xl border border-[#432E38] bg-[#2E1F26] p-2 text-center">
                <div className="mx-auto mb-1.5 grid w-6 grid-cols-3 gap-0.5">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <span
                      key={n}
                      className="h-1.5 w-1.5 rounded-[1px] bg-[#06B6D4]"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#CBB7BF]">
                  Month
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-[24px] border border-[#432E38] bg-[#2E1F26] p-6"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#F59E0B]">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#FAF7F5]">
                Positive &amp; Quit Habits + Pause Mode
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBB7BF]">
                Build good habits or break bad ones with flexible schedules.
                Going on vacation or sick? Pause anytime without losing your
                streak.
              </p>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-[#432E38] bg-[#23171C] p-3.5">
              <div className="flex flex-wrap gap-1.5">
                {SCHEDULES.map((sched) => (
                  <button
                    key={sched}
                    type="button"
                    onClick={() => setSelectedSchedule(sched)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      selectedSchedule === sched
                        ? "bg-[#FAF7F5] text-[#23171C]"
                        : "bg-[#2E1F26] text-[#CBB7BF] hover:text-white"
                    }`}
                  >
                    {sched}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#432E38] bg-[#2E1F26] px-3 py-2">
                <div>
                  <p className="text-xs font-semibold text-white">
                    No Added Sugar{" "}
                    <span className="text-[10px] text-[#F59E0B]">(Quit)</span>
                  </p>
                  <p className="text-[10px] text-[#CBB7BF]">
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

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="flex flex-col justify-between rounded-[24px] border border-[#432E38] bg-[#2E1F26] p-6"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981]">
                <Smartphone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#FAF7F5]">
                Home Screen Widget &amp; 1-Tap Notifications
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBB7BF]">
                Check off habits straight from your lock screen notification or
                glance at your Today widget without opening the app.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center justify-between rounded-2xl border border-[#432E38] bg-[#23171C] px-3 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Bell className="h-4 w-4 text-[#D8B4C2]" />
                  <div>
                    <p className="text-[11px] font-semibold text-white">
                      Evening Stretch
                    </p>
                    <p className="text-[10px] text-[#CBB7BF]">
                      {notifDone
                        ? "Checked in via notification!"
                        : "Reminder · 8:30 PM"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifDone((d) => !d)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    notifDone
                      ? "bg-[#10B981] text-white"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {notifDone ? "Done ✓" : "Complete"}
                </button>
              </div>

              <div className="rounded-2xl border border-[#432E38] bg-[#23171C] p-3">
                <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#CBB7BF]">
                  <span>Today Widget</span>
                  <span className="text-[#10B981]">
                    {widgetTasks.filter((t) => t.done).length}/
                    {widgetTasks.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {widgetTasks.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleWidgetTask(task.id)}
                      className="flex w-full items-center justify-between rounded-xl bg-[#2E1F26] px-2.5 py-1.5 text-left transition-colors hover:bg-[#3A2830]"
                    >
                      <span
                        className={`text-xs font-medium ${
                          task.done
                            ? "text-[#CBB7BF] line-through"
                            : "text-white"
                        }`}
                      >
                        {task.label}
                      </span>
                      <span
                        className="flex h-4 w-4 items-center justify-center rounded-md border"
                        style={{
                          backgroundColor: task.done
                            ? task.color
                            : "transparent",
                          borderColor: task.done ? task.color : "#5B414D",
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
