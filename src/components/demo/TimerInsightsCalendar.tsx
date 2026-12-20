"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  FileText,
  Flame,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { useDemo } from "./DemoContext";
import {
  calculate30DayRate,
  calculateStreak,
  formatDateKey,
  getOffsetDateKey,
  getTodayKey,
} from "./demoSeed";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function FocusTimerScreen() {
  const { state, incrementFocusSessions } = useDemo();
  const [mode, setMode] = useState<"focus" | "break" | "custom">("focus");
  const [customMins, setCustomMins] = useState(45);
  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const isDark = state.theme === "dark";

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          incrementFocusSessions();
          return totalSeconds;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, totalSeconds, incrementFocusSessions]);

  const selectPreset = (m: "focus" | "break" | "custom", mins: number) => {
    setRunning(false);
    setMode(m);
    const secs = Math.max(1, mins) * 60;
    setTotalSeconds(secs);
    setSecondsLeft(secs);
  };

  const progress =
    totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="flex flex-col items-center pb-4 text-center">
      <div className="mb-4 flex w-full items-center justify-between">
        <h2
          className={`text-xl font-bold ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Focus Timer
        </h2>
        <span className="rounded-full bg-[#7C83FF]/15 px-3 py-1 text-xs font-semibold text-[#7C83FF]">
          {state.focusSessionsCompleted} sessions
        </span>
      </div>

      {/* Mode Pills */}
      <div
        className={`grid w-full grid-cols-3 rounded-xl border p-1 ${
          isDark
            ? "border-[#232632] bg-[#15171E]"
            : "border-slate-200 bg-white"
        }`}
      >
        <button
          type="button"
          onClick={() => selectPreset("focus", 25)}
          className={`rounded-lg py-1.5 text-xs font-semibold ${
            mode === "focus" ? "bg-[#7C83FF] text-white" : "text-[#9CA3AF]"
          }`}
        >
          25:00 Focus
        </button>
        <button
          type="button"
          onClick={() => selectPreset("break", 5)}
          className={`rounded-lg py-1.5 text-xs font-semibold ${
            mode === "break" ? "bg-[#10B981] text-white" : "text-[#9CA3AF]"
          }`}
        >
          5:00 Break
        </button>
        <button
          type="button"
          onClick={() => selectPreset("custom", customMins)}
          className={`rounded-lg py-1.5 text-xs font-semibold ${
            mode === "custom" ? "bg-[#06B6D4] text-white" : "text-[#9CA3AF]"
          }`}
        >
          Custom
        </button>
      </div>

      {mode === "custom" && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          <span className="text-[#9CA3AF]">Minutes:</span>
          <input
            type="number"
            min={1}
            max={180}
            value={customMins}
            onChange={(e) => {
              const val = Math.max(1, Math.min(180, Number(e.target.value) || 1));
              setCustomMins(val);
              selectPreset("custom", val);
            }}
            className={`w-16 rounded-lg border px-2 py-1 text-center font-mono ${
              isDark
                ? "border-[#232632] bg-[#15171E] text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          />
        </div>
      )}

      {/* SVG Progress Ring */}
      <div className="relative my-7 flex h-52 w-52 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke={isDark ? "#232632" : "#E2E8F0"}
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke={
              mode === "break"
                ? "#10B981"
                : mode === "custom"
                  ? "#06B6D4"
                  : "#7C83FF"
            }
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`font-mono text-4xl font-bold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {mins}:{secs}
          </span>
          <span className="mt-1 text-xs text-[#9CA3AF]">
            {running ? "Stay focused" : "Paused"}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-2 rounded-full bg-[#7C83FF] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C83FF]/25 active:scale-95"
        >
          {running ? (
            <>
              <Pause className="h-4 w-4" /> Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" /> Start
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(totalSeconds);
          }}
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-sm font-semibold ${
            isDark
              ? "border-[#232632] bg-[#15171E] text-[#9CA3AF]"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
      </div>
    </div>
  );
}

export function InsightsScreen() {
  const { state } = useDemo();
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportPeriod, setReportPeriod] = useState<"weekly" | "monthly">(
    "weekly"
  );
  const isDark = state.theme === "dark";

  const activeHabits = state.habits.filter((h) => !h.archived);
  const avgConsistency = activeHabits.length
    ? Math.round(
        activeHabits.reduce((sum, h) => sum + calculate30DayRate(h), 0) /
          activeHabits.length
      )
    : 0;
  const bestStreak = Math.max(0, ...activeHabits.map(calculateStreak));
  const totalCompletions = activeHabits.reduce(
    (sum, h) => sum + Object.keys(h.completions).length,
    0
  );

  // Last 6 months completion bars
  const now = new Date();
  const monthlyBars = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const prefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}`;
    const count = activeHabits.reduce(
      (sum, h) =>
        sum +
        Object.keys(h.completions).filter((k) => k.startsWith(prefix)).length,
      0
    );
    return { label: MONTHS[d.getMonth()].slice(0, 3), count };
  });
  const maxBar = Math.max(1, ...monthlyBars.map((b) => b.count));

  const sortedByRate = [...activeHabits].sort(
    (a, b) => calculate30DayRate(b) - calculate30DayRate(a)
  );

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between">
        <h2
          className={`text-xl font-bold ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Insights
        </h2>
        <button
          type="button"
          onClick={() => setShowReportModal(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#7C83FF]/15 px-3 py-1.5 text-xs font-semibold text-[#7C83FF]"
        >
          <FileText className="h-3.5 w-3.5" /> Reports
        </button>
      </div>

      {/* Stat Grid */}
      <div className="grid grid-cols-3 gap-2">
        <div
          className={`rounded-2xl border p-3 ${
            isDark
              ? "border-[#232632] bg-[#15171E]"
              : "border-slate-200 bg-white"
          }`}
        >
          <p className="text-[10px] text-[#9CA3AF]">Consistency</p>
          <p className="mt-1 text-lg font-bold text-[#10B981]">
            {avgConsistency}%
          </p>
        </div>
        <div
          className={`rounded-2xl border p-3 ${
            isDark
              ? "border-[#232632] bg-[#15171E]"
              : "border-slate-200 bg-white"
          }`}
        >
          <p className="text-[10px] text-[#9CA3AF]">Best Streak</p>
          <p className="mt-1 flex items-center gap-1 text-lg font-bold text-[#F59E0B]">
            <Flame className="h-4 w-4" />
            {bestStreak}d
          </p>
        </div>
        <div
          className={`rounded-2xl border p-3 ${
            isDark
              ? "border-[#232632] bg-[#15171E]"
              : "border-slate-200 bg-white"
          }`}
        >
          <p className="text-[10px] text-[#9CA3AF]">Check-ins</p>
          <p className="mt-1 text-lg font-bold text-[#7C83FF]">
            {totalCompletions}
          </p>
        </div>
      </div>

      {/* Completions Per Month Chart */}
      <div
        className={`rounded-[20px] border p-4 ${
          isDark
            ? "border-[#232632] bg-[#15171E]"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="mb-3 flex items-center justify-between text-xs font-bold">
          <span className="flex items-center gap-1.5">
            <BarChart3 className="h-4 w-4 text-[#7C83FF]" />
            Completions / Month
          </span>
          <span className="text-[10px] text-[#9CA3AF]">Last 6 months</span>
        </div>
        <div className="flex h-28 items-end gap-2">
          {monthlyBars.map((b) => (
            <div key={b.label} className="flex flex-1 flex-col items-center gap-1">
              <span className="font-mono text-[9px] text-[#9CA3AF]">
                {b.count}
              </span>
              <div className="flex h-20 w-full items-end rounded-lg bg-[#0D0E12]/50 p-0.5">
                <div
                  className="w-full rounded-md bg-gradient-to-t from-[#7C83FF] to-[#10B981]"
                  style={{ height: `${Math.max(10, (b.count / maxBar) * 100)}%` }}
                />
              </div>
              <span className="text-[10px] font-medium text-[#9CA3AF]">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Per-Habit Breakdown */}
      <div
        className={`rounded-[20px] border p-4 ${
          isDark
            ? "border-[#232632] bg-[#15171E]"
            : "border-slate-200 bg-white"
        }`}
      >
        <p className="mb-3 text-xs font-bold">30-Day Breakdown</p>
        <div className="space-y-2.5">
          {sortedByRate.map((h) => {
            const rate = calculate30DayRate(h);
            return (
              <div key={h.id}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium">{h.name}</span>
                  <span className="font-mono text-[11px] text-[#9CA3AF]">
                    {rate}%
                  </span>
                </div>
                <div
                  className={`h-1.5 w-full overflow-hidden rounded-full ${
                    isDark ? "bg-[#0D0E12]" : "bg-slate-100"
                  }`}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${rate}%`, backgroundColor: h.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly / Monthly Reports Modal */}
      {showReportModal && (
        <div className="absolute inset-0 z-40 flex items-end bg-black/70 backdrop-blur-sm">
          <div className="w-full rounded-t-[26px] border-t border-[#232632] bg-[#15171E] p-5 text-white">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-bold">Performance Report</h3>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="rounded-full bg-[#0D0E12] p-1 text-[#9CA3AF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mb-4 grid grid-cols-2 rounded-xl border border-[#232632] bg-[#0D0E12] p-1 text-xs">
              {(["weekly", "monthly"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setReportPeriod(p)}
                  className={`rounded-lg py-1.5 font-semibold capitalize ${
                    reportPeriod === p
                      ? "bg-[#7C83FF] text-white"
                      : "text-[#9CA3AF]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl border border-[#232632] bg-[#0D0E12] p-3">
                <p className="text-[#9CA3AF]">Strongest Habit</p>
                <p className="mt-0.5 text-sm font-bold text-[#10B981]">
                  {sortedByRate[0]?.name ?? "N/A"} (
                  {sortedByRate[0] ? calculate30DayRate(sortedByRate[0]) : 0}%)
                </p>
              </div>
              <div className="rounded-xl border border-[#232632] bg-[#0D0E12] p-3">
                <p className="text-[#9CA3AF]">
                  {reportPeriod === "weekly" ? "7-Day" : "30-Day"} Check-Ins
                </p>
                <p className="mt-0.5 text-sm font-bold text-white">
                  {activeHabits.reduce((sum, h) => {
                    const days = reportPeriod === "weekly" ? 7 : 30;
                    let c = 0;
                    for (let i = 0; i < days; i++) {
                      if (h.completions[getOffsetDateKey(i)]) c++;
                    }
                    return sum + c;
                  }, 0)}{" "}
                  completed check-ins
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CalendarScreen() {
  const { state } = useDemo();
  const activeHabits = state.habits.filter((h) => !h.archived);
  const [selectedHabitId, setSelectedHabitId] = useState<string>("all");
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [showPicker, setShowPicker] = useState(false);

  const isDark = state.theme === "dark";
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const filteredHabits =
    selectedHabitId === "all"
      ? activeHabits
      : activeHabits.filter((h) => h.id === selectedHabitId);

  return (
    <div className="space-y-4 pb-4">
      <h2
        className={`text-xl font-bold ${
          isDark ? "text-white" : "text-slate-900"
        }`}
      >
        Calendar
      </h2>

      {/* Habit Filter Pills */}
      <div className="scrollbar-subtle flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedHabitId("all")}
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            selectedHabitId === "all"
              ? "bg-[#7C83FF] text-white"
              : isDark
                ? "border border-[#232632] bg-[#15171E] text-[#9CA3AF]"
                : "border border-slate-200 bg-white text-slate-600"
          }`}
        >
          All Habits
        </button>
        {activeHabits.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => setSelectedHabitId(h.id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              selectedHabitId === h.id
                ? "bg-[#7C83FF] text-white"
                : isDark
                  ? "border border-[#232632] bg-[#15171E] text-[#9CA3AF]"
                  : "border border-slate-200 bg-white text-slate-600"
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: h.color }}
            />
            {h.name.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Calendar Card */}
      <div
        className={`rounded-[22px] border p-4 ${
          isDark
            ? "border-[#232632] bg-[#15171E]"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (month === 0) {
                setMonth(11);
                setYear((y) => y - 1);
              } else {
                setMonth((m) => m - 1);
              }
            }}
            className="rounded-lg p-1 text-[#9CA3AF] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowPicker((p) => !p)}
            className="text-sm font-bold"
          >
            {MONTHS[month]} {year}
          </button>
          <button
            type="button"
            onClick={() => {
              if (month === 11) {
                setMonth(0);
                setYear((y) => y + 1);
              } else {
                setMonth((m) => m + 1);
              }
            }}
            className="rounded-lg p-1 text-[#9CA3AF] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {showPicker && (
          <div className="mb-3 grid grid-cols-4 gap-1.5 rounded-xl border border-[#232632] bg-[#0D0E12] p-2">
            {MONTHS.map((m, idx) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMonth(idx);
                  setShowPicker(false);
                }}
                className={`rounded-lg py-1 text-[10px] font-semibold ${
                  month === idx ? "bg-[#7C83FF] text-white" : "text-[#9CA3AF]"
                }`}
              >
                {m.slice(0, 3)}
              </button>
            ))}
          </div>
        )}

        <div className="mb-2 grid grid-cols-7 text-center text-[10px] text-[#9CA3AF]">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: firstDay }).map((_, idx) => (
            <span key={`e-${idx}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const key = formatDateKey(new Date(year, month, day));
            const doneCount = filteredHabits.filter(
              (h) => h.completions[key]
            ).length;
            const ratio = filteredHabits.length
              ? doneCount / filteredHabits.length
              : 0;
            const activeColor =
              selectedHabitId !== "all"
                ? filteredHabits[0]?.color ?? "#7C83FF"
                : "#7C83FF";
            const isToday = key === getTodayKey();

            return (
              <div
                key={key}
                className={`flex h-9 flex-col items-center justify-center rounded-xl text-xs font-semibold ${
                  isToday ? "ring-1 ring-[#10B981]" : ""
                }`}
                style={{
                  backgroundColor:
                    ratio > 0
                      ? activeColor
                      : isDark
                        ? "#0D0E12"
                        : "#F1F5F9",
                  opacity: ratio > 0 ? Math.max(0.35, ratio) : 0.7,
                  color: ratio > 0 ? "#FFFFFF" : "#9CA3AF",
                }}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
