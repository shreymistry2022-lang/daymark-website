"use client";

import React from "react";
import { ArrowLeft, Check, Flame, Sparkles } from "lucide-react";
import { useDemo } from "./DemoContext";
import {
  calculateStreak,
  getOffsetDateKey,
  getTodayKey,
} from "./demoSeed";
import { HabitIcon } from "./HabitIcon";

export function HomeScreenWidgets({
  onExitWidgets,
}: {
  onExitWidgets: () => void;
}) {
  const { state, toggleHabitDate } = useDemo();
  const activeHabits = state.habits.filter((h) => !h.archived);
  const todayKey = getTodayKey();

  const smallHabit =
    activeHabits.find((h) => h.id === state.widgetSmallHabitId) ??
    activeHabits[0];
  const mediumHabit =
    activeHabits.find((h) => h.id === state.widgetMediumHabitId) ??
    activeHabits[1] ??
    activeHabits[0];

  // Weekly 7-day bars
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const key = getOffsetDateKey(6 - i);
    const done = activeHabits.filter((h) => h.completions[key]).length;
    const pct = activeHabits.length
      ? Math.round((done / activeHabits.length) * 100)
      : 0;
    return { key, pct };
  });
  const weeklyPct = Math.round(
    last7Days.reduce((sum, d) => sum + d.pct, 0) / 7
  );

  // Monthly 28-day grid
  const last28Days = Array.from({ length: 28 }, (_, i) => {
    const key = getOffsetDateKey(27 - i);
    const done = activeHabits.filter((h) => h.completions[key]).length;
    const ratio = activeHabits.length ? done / activeHabits.length : 0;
    return { key, ratio };
  });
  const monthlyPct = Math.round(
    (last28Days.reduce((s, d) => s + d.ratio, 0) / 28) * 100
  );

  const todayDoneCount = activeHabits.filter(
    (h) => h.completions[todayKey]
  ).length;

  return (
    <div className="relative min-h-full pb-4">
      {/* Wallpaper Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#7C83FF]/25 blur-[65px]"
      />

      {/* Home Screen Header */}
      <div className="mb-3 flex items-center justify-between pt-1">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Simulated Home Screen
          </p>
          <h3 className="text-sm font-bold text-white">
            6 Live Daymark Widgets
          </h3>
        </div>
        <button
          type="button"
          onClick={onExitWidgets}
          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md hover:bg-white/20"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to App
        </button>
      </div>

      <div className="space-y-3">
        {/* 1. Small Habit Widget (2x1) + Mini App Icon */}
        <div className="grid grid-cols-2 gap-3">
          {smallHabit && (
            <div className="rounded-[22px] border border-[#232632] bg-[#15171E]/95 p-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${smallHabit.color}22`,
                    color: smallHabit.color,
                  }}
                >
                  <HabitIcon name={smallHabit.icon} className="h-3.5 w-3.5" />
                </div>
                <button
                  type="button"
                  onClick={() => toggleHabitDate(smallHabit.id, todayKey)}
                  className="flex h-7 w-7 items-center justify-center rounded-xl border transition-transform active:scale-90"
                  style={{
                    backgroundColor: smallHabit.completions[todayKey]
                      ? smallHabit.color
                      : "#0D0E12",
                    borderColor: smallHabit.completions[todayKey]
                      ? smallHabit.color
                      : "#232632",
                  }}
                >
                  <Check
                    className={`h-3.5 w-3.5 ${
                      smallHabit.completions[todayKey]
                        ? "text-white"
                        : "text-white/25"
                    }`}
                  />
                </button>
              </div>
              <p className="mt-2 truncate text-xs font-bold text-white">
                {smallHabit.name}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[#9CA3AF]">
                <Flame className="h-3 w-3 text-[#F59E0B]" />
                {calculateStreak(smallHabit)}d · 2×1 Widget
              </p>
            </div>
          )}

          {/* 3. Weekly Progress Widget (2x1 compact fit) */}
          <div className="rounded-[22px] border border-[#232632] bg-[#15171E]/95 p-3 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-[#9CA3AF]">
                Weekly (4×1)
              </span>
              <span className="font-mono text-xs font-bold text-[#10B981]">
                {weeklyPct}%
              </span>
            </div>
            <div className="mt-3 flex h-10 items-end gap-1">
              {last7Days.map((d) => (
                <div
                  key={d.key}
                  className="flex-1 rounded-t-sm bg-[#7C83FF]"
                  style={{
                    height: `${Math.max(18, d.pct)}%`,
                    opacity: d.pct > 50 ? 1 : 0.45,
                  }}
                />
              ))}
            </div>
            <p className="mt-1.5 text-[9px] text-[#9CA3AF]">Last 7 days</p>
          </div>
        </div>

        {/* 2. Medium Habit Widget (4x1) */}
        {mediumHabit && (
          <div className="rounded-[22px] border border-[#232632] bg-[#15171E]/95 p-3.5 shadow-lg">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${mediumHabit.color}22`,
                    color: mediumHabit.color,
                  }}
                >
                  <HabitIcon name={mediumHabit.icon} className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {mediumHabit.name}
                  </p>
                  <p className="text-[10px] text-[#9CA3AF]">
                    Medium Widget (4×1) · {calculateStreak(mediumHabit)}d streak
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleHabitDate(mediumHabit.id, todayKey)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border transition-transform active:scale-90"
                style={{
                  backgroundColor: mediumHabit.completions[todayKey]
                    ? mediumHabit.color
                    : "#0D0E12",
                  borderColor: mediumHabit.completions[todayKey]
                    ? mediumHabit.color
                    : "#232632",
                }}
              >
                <Check
                  className={`h-3.5 w-3.5 ${
                    mediumHabit.completions[todayKey]
                      ? "text-white"
                      : "text-white/25"
                  }`}
                />
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-14 gap-1">
              {Array.from({ length: 14 }, (_, i) => {
                const k = getOffsetDateKey(13 - i);
                const done = Boolean(mediumHabit.completions[k]);
                return (
                  <span
                    key={k}
                    className="h-3 rounded-[3px]"
                    style={{
                      backgroundColor: done ? mediumHabit.color : "#232632",
                      opacity: done ? 1 : 0.6,
                    }}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* 4. Monthly Progress Widget (4x2) */}
        <div className="rounded-[22px] border border-[#232632] bg-[#15171E]/95 p-3.5 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-white">
              Monthly Progress (4×2)
            </span>
            <span className="font-mono text-xs font-semibold text-[#7C83FF]">
              {monthlyPct}%
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {last28Days.map((d) => (
              <span
                key={d.key}
                className="h-4 rounded-[4px]"
                style={{
                  backgroundColor:
                    d.ratio > 0 ? "#7C83FF" : "#232632",
                  opacity: d.ratio > 0 ? Math.max(0.3, d.ratio) : 0.55,
                }}
              />
            ))}
          </div>
        </div>

        {/* 5. Compact Habit List (4x1) */}
        <div className="rounded-[22px] border border-[#232632] bg-[#15171E]/95 p-3.5 shadow-lg">
          <p className="mb-2 text-[11px] font-bold text-white">
            Compact Habit List (4×1 · 12 Days)
          </p>
          <div className="space-y-1.5">
            {activeHabits.slice(0, 3).map((h) => (
              <div key={h.id} className="flex items-center justify-between gap-2">
                <span className="w-24 truncate text-[10px] font-medium text-[#9CA3AF]">
                  {h.name}
                </span>
                <div className="grid flex-1 grid-cols-12 gap-1">
                  {Array.from({ length: 12 }, (_, i) => {
                    const k = getOffsetDateKey(11 - i);
                    const done = Boolean(h.completions[k]);
                    return (
                      <span
                        key={k}
                        className="h-2.5 rounded-[2px]"
                        style={{
                          backgroundColor: done ? h.color : "#232632",
                          opacity: done ? 1 : 0.55,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Daymark Today (4x2) */}
        <div className="rounded-[22px] border border-[#232632] bg-[#15171E]/95 p-3.5 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
              Daymark Today (4×2)
            </span>
            <span className="font-mono text-[11px] font-semibold text-[#10B981]">
              {todayDoneCount}/{activeHabits.length}
            </span>
          </div>
          <div className="space-y-1.5">
            {activeHabits.slice(0, 4).map((h) => {
              const done = Boolean(h.completions[todayKey]);
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => toggleHabitDate(h.id, todayKey)}
                  className="flex w-full items-center justify-between rounded-xl bg-[#0D0E12] px-2.5 py-1.5 text-left"
                >
                  <span
                    className={`truncate text-[11px] font-medium ${
                      done ? "text-[#9CA3AF] line-through" : "text-white"
                    }`}
                  >
                    {h.name}
                  </span>
                  <span
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded border"
                    style={{
                      backgroundColor: done ? h.color : "transparent",
                      borderColor: done ? h.color : "#34384A",
                    }}
                  >
                    {done && <Check className="h-3 w-3 text-white" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
