"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BarChart3,
  BookOpen,
  Check,
  Cloud,
  Flame,
  Layers,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Smartphone,
  Sparkles,
  StickyNote,
  Target,
  Timer,
} from "lucide-react";
import {
  HERO_HABITS,
  generateHeatmapCells,
  type DemoHabit,
} from "@/lib/habitData";
import { HeatmapGrid } from "./HeatmapGrid";

type AppTab = "Today" | "Focus" | "Routines" | "Journal" | "Insights";
type TodayView = "Cards" | "5 Days" | "Month";
type AppTheme = "Midnight" | "Pure OLED Black" | "Light";

const HABIT_COLORS = [
  "#7C83FF",
  "#10B981",
  "#06B6D4",
  "#F59E0B",
  "#EC4899",
  "#3B82F6",
];

const THEME_CONFIG: Record<
  AppTheme,
  {
    shellBg: string;
    cardBg: string;
    subBg: string;
    border: string;
    text: string;
    muted: string;
  }
> = {
  Midnight: {
    shellBg: "#0D0E12",
    cardBg: "#15171E",
    subBg: "#1B1E28",
    border: "#232632",
    text: "#FFFFFF",
    muted: "#9CA3AF",
  },
  "Pure OLED Black": {
    shellBg: "#000000",
    cardBg: "#090A0D",
    subBg: "#121318",
    border: "#1C1E26",
    text: "#FFFFFF",
    muted: "#8E929B",
  },
  Light: {
    shellBg: "#F1F5F9",
    cardBg: "#FFFFFF",
    subBg: "#E2E8F0",
    border: "#CBD5E1",
    text: "#0F172A",
    muted: "#64748B",
  },
};

const INITIAL_ROUTINES = [
  {
    id: "r1",
    name: "Morning Flow",
    time: "7:00 AM",
    steps: [
      { id: "rs1", label: "Hydrate 500ml", done: true },
      { id: "rs2", label: "10m Mindfulness", done: true },
      { id: "rs3", label: "90m Deep Work Block", done: false },
    ],
  },
  {
    id: "r2",
    name: "Evening Wind Down",
    time: "9:30 PM",
    steps: [
      { id: "rs4", label: "No Late-Night Scrolling", done: true },
      { id: "rs5", label: "Read 20 Pages", done: false },
    ],
  },
];

const INITIAL_GOALS = [
  {
    id: "g1",
    title: "Read 12 Books This Year",
    milestones: [
      { id: "gm1", label: "Finish 3 books", done: true },
      { id: "gm2", label: "Finish 6 books", done: true },
      { id: "gm3", label: "Finish 9 books", done: true },
      { id: "gm4", label: "Finish 12 books", done: false },
    ],
  },
  {
    id: "g2",
    title: "Run a Half Marathon",
    milestones: [
      { id: "gm5", label: "5K without stopping", done: true },
      { id: "gm6", label: "10K tempo run", done: true },
      { id: "gm7", label: "15K long run", done: false },
    ],
  },
];

const INITIAL_JOURNAL = [
  {
    id: "j1",
    date: "Today · 8:45 AM",
    habitTag: "Deep Work Block",
    color: "#7C83FF",
    text: "Kept my phone in another room during the 25-minute focus sprint. Zero distractions.",
  },
  {
    id: "j2",
    date: "Yesterday · 9:50 PM",
    habitTag: "Read 20 Pages",
    color: "#10B981",
    text: "Finished chapter 6 before bed. Falling asleep much faster without late-night scrolling.",
  },
];

export function InteractiveAppDemo() {
  const [activeTab, setActiveTab] = useState<AppTab>("Today");
  const [todayView, setTodayView] = useState<TodayView>("Cards");
  const [appTheme, setAppTheme] = useState<AppTheme>("Midnight");

  // Habits State
  const [habits, setHabits] = useState<
    (DemoHabit & { paused?: boolean; note?: string })[]
  >(() =>
    HERO_HABITS.map((h) => ({
      ...h,
      paused: false,
      note: "",
    }))
  );
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [newHabitType, setNewHabitType] = useState<"positive" | "quit">(
    "positive"
  );
  const [newHabitColor, setNewHabitColor] = useState(HABIT_COLORS[0]);
  const [newHabitSchedule, setNewHabitSchedule] = useState("Daily");

  // Focus Timer State
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [focusSessionsDone, setFocusSessionsDone] = useState(2);

  // Routines & Goals State
  const [routines, setRoutines] = useState(INITIAL_ROUTINES);
  const [goals, setGoals] = useState(INITIAL_GOALS);

  // Journal State
  const [journalEntries, setJournalEntries] = useState(INITIAL_JOURNAL);
  const [journalInput, setJournalInput] = useState("");
  const [journalHabitTag, setJournalHabitTag] = useState(
    HERO_HABITS[0].name
  );

  // Backup Toggle State
  const [driveBackupEnabled, setDriveBackupEnabled] = useState(true);
  const [exportNotice, setExportNotice] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setFocusSessionsDone((c) => c + 1);
          return focusMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, focusMinutes]);

  const theme = THEME_CONFIG[appTheme];

  const toggleHabitToday = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id || h.paused) return h;
        const nextCompleted = !h.completedToday;
        const nextHeatmap = [...h.heatmap];
        nextHeatmap[nextHeatmap.length - 1] = nextCompleted ? 3 : 0;
        const nextFive = [...h.fiveDays];
        nextFive[nextFive.length - 1] = nextCompleted;
        return {
          ...h,
          completedToday: nextCompleted,
          streak: nextCompleted ? h.streak + 1 : Math.max(0, h.streak - 1),
          heatmap: nextHeatmap,
          fiveDays: nextFive,
        };
      })
    );
  };

  const toggleHabitPause = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, paused: !h.paused } : h))
    );
  };

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newHabitName.trim();
    if (!trimmed) return;
    const created: DemoHabit & { paused?: boolean; note?: string } = {
      id: `custom-${Date.now()}`,
      name: trimmed,
      subtitle: `${
        newHabitType === "quit" ? "Quit Habit" : "Positive Habit"
      } · ${newHabitSchedule}`,
      color: newHabitColor,
      streak: 1,
      type: newHabitType,
      schedule: newHabitSchedule,
      completedToday: true,
      heatmap: generateHeatmapCells(21, habits.length + 5, 0.5),
      fiveDays: [false, true, false, true, true],
      paused: false,
      note: "",
    };
    setHabits((prev) => [created, ...prev]);
    setNewHabitName("");
    setShowAddHabit(false);
  };

  const toggleRoutineStep = (routineId: string, stepId: string) => {
    setRoutines((prev) =>
      prev.map((r) =>
        r.id !== routineId
          ? r
          : {
              ...r,
              steps: r.steps.map((s) =>
                s.id === stepId ? { ...s, done: !s.done } : s
              ),
            }
      )
    );
  };

  const toggleGoalMilestone = (goalId: string, milestoneId: string) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id !== goalId
          ? g
          : {
              ...g,
              milestones: g.milestones.map((m) =>
                m.id === milestoneId ? { ...m, done: !m.done } : m
              ),
            }
      )
    );
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    const text = journalInput.trim();
    if (!text) return;
    const matchedHabit = habits.find((h) => h.name === journalHabitTag);
    setJournalEntries((prev) => [
      {
        id: `j-${Date.now()}`,
        date: "Just now",
        habitTag: journalHabitTag,
        color: matchedHabit?.color ?? "#7C83FF",
        text,
      },
      ...prev,
    ]);
    setJournalInput("");
  };

  const completedTodayCount = habits.filter((h) => h.completedToday).length;
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const consistencyPct = Math.round(
    (completedTodayCount / Math.max(habits.length, 1)) * 100
  );

  return (
    <section
      id="live-demo"
      className="border-t border-[#232632]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232632] bg-[#15171E] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#7C83FF]">
            <Smartphone className="h-3.5 w-3.5" />
            Interactive App Demo
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Try the Full Daymark App Right in Your Browser.
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF]">
            Tap habits, create new ones, run the focus timer, check off
            routines &amp; goals, write journal reflections, and switch OLED
            themes — before launch.
          </p>
        </motion.div>

        {/* Interactive App Shell */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[28px] border-2 shadow-2xl transition-colors duration-200"
          style={{
            backgroundColor: theme.shellBg,
            borderColor: theme.border,
            color: theme.text,
          }}
        >
          {/* App Top Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7"
            style={{ borderColor: theme.border }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C83FF] text-white font-bold text-sm">
                D
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold">Daymark</span>
                  <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-semibold text-[#10B981]">
                    Interactive Preview
                  </span>
                </div>
                <p className="text-xs" style={{ color: theme.muted }}>
                  {completedTodayCount}/{habits.length} habits done today ·{" "}
                  {focusSessionsDone} focus sessions
                </p>
              </div>
            </div>

            {/* Live Theme Switcher */}
            <div
              className="flex items-center gap-1 rounded-xl border p-1"
              style={{
                backgroundColor: theme.cardBg,
                borderColor: theme.border,
              }}
            >
              {(["Midnight", "Pure OLED Black", "Light"] as AppTheme[]).map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setAppTheme(t)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      appTheme === t ? "bg-[#7C83FF] text-white" : ""
                    }`}
                    style={
                      appTheme === t ? undefined : { color: theme.muted }
                    }
                  >
                    {t === "Pure OLED Black" ? "OLED" : t}
                  </button>
                )
              )}
            </div>
          </div>

          {/* App Body */}
          <div className="min-h-[460px] p-5 sm:p-7">
            {/* TAB 1: TODAY */}
            {activeTab === "Today" && (
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  {/* View Switcher */}
                  <div
                    className="grid grid-cols-3 rounded-xl border p-1"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: theme.border,
                    }}
                  >
                    {(["Cards", "5 Days", "Month"] as TodayView[]).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setTodayView(v)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          todayView === v ? "bg-[#7C83FF] text-white" : ""
                        }`}
                        style={
                          todayView === v ? undefined : { color: theme.muted }
                        }
                      >
                        {v}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddHabit((s) => !s)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#7C83FF] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#6B73FF] active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    New Habit
                  </button>
                </div>

                {/* Add Habit Inline Form */}
                {showAddHabit && (
                  <form
                    onSubmit={handleAddHabit}
                    className="mb-5 rounded-2xl border p-4"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: theme.border,
                    }}
                  >
                    <div className="grid gap-3 sm:grid-cols-4">
                      <input
                        type="text"
                        required
                        value={newHabitName}
                        onChange={(e) => setNewHabitName(e.target.value)}
                        placeholder="Habit name (e.g. Meditate 10m)"
                        className="rounded-xl border px-3 py-2 text-xs focus:border-[#7C83FF] focus:outline-none sm:col-span-2"
                        style={{
                          backgroundColor: theme.shellBg,
                          borderColor: theme.border,
                          color: theme.text,
                        }}
                      />
                      <select
                        value={newHabitType}
                        onChange={(e) =>
                          setNewHabitType(
                            e.target.value as "positive" | "quit"
                          )
                        }
                        className="rounded-xl border px-3 py-2 text-xs focus:outline-none"
                        style={{
                          backgroundColor: theme.shellBg,
                          borderColor: theme.border,
                          color: theme.text,
                        }}
                      >
                        <option value="positive">Positive Habit</option>
                        <option value="quit">Quit Habit</option>
                      </select>
                      <select
                        value={newHabitSchedule}
                        onChange={(e) => setNewHabitSchedule(e.target.value)}
                        className="rounded-xl border px-3 py-2 text-xs focus:outline-none"
                        style={{
                          backgroundColor: theme.shellBg,
                          borderColor: theme.border,
                          color: theme.text,
                        }}
                      >
                        <option value="Daily">Daily</option>
                        <option value="Weekdays">Weekdays</option>
                        <option value="Weekends">Weekends</option>
                      </select>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[11px] font-medium"
                          style={{ color: theme.muted }}
                        >
                          Color:
                        </span>
                        {HABIT_COLORS.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setNewHabitColor(c)}
                            className={`h-5 w-5 rounded-full transition-transform ${
                              newHabitColor === c
                                ? "scale-125 ring-2 ring-white"
                                : ""
                            }`}
                            style={{ backgroundColor: c }}
                            aria-label={`Select color ${c}`}
                          />
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddHabit(false)}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium"
                          style={{ color: theme.muted }}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="rounded-lg bg-[#10B981] px-3.5 py-1.5 text-xs font-semibold text-white"
                        >
                          Create Habit
                        </button>
                      </div>
                    </div>
                  </form>
                )}

                {todayView === "Cards" && (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {habits.map((habit) => (
                      <div
                        key={habit.id}
                        className="rounded-[20px] border p-4 transition-colors"
                        style={{
                          backgroundColor: theme.cardBg,
                          borderColor: theme.border,
                          opacity: habit.paused ? 0.65 : 1,
                        }}
                      >
                        <div className="mb-3 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: habit.color }}
                              />
                              <p className="truncate text-sm font-semibold">
                                {habit.name}
                              </p>
                            </div>
                            <p
                              className="mt-0.5 text-[11px]"
                              style={{ color: theme.muted }}
                            >
                              {habit.paused
                                ? `Paused · Streak frozen at ${habit.streak}d`
                                : `${habit.streak}d streak · ${habit.schedule}`}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleHabitPause(habit.id)}
                              title={habit.paused ? "Resume habit" : "Pause habit"}
                              className="flex h-8 w-8 items-center justify-center rounded-xl border text-xs transition-colors"
                              style={{
                                backgroundColor: theme.shellBg,
                                borderColor: theme.border,
                                color: theme.muted,
                              }}
                            >
                              {habit.paused ? (
                                <Play className="h-3.5 w-3.5 text-[#10B981]" />
                              ) : (
                                <Pause className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={habit.paused}
                              onClick={() => toggleHabitToday(habit.id)}
                              aria-label={`Check in ${habit.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-xl border transition-all active:scale-90"
                              style={{
                                backgroundColor: habit.completedToday
                                  ? habit.color
                                  : theme.shellBg,
                                borderColor: habit.completedToday
                                  ? habit.color
                                  : theme.border,
                              }}
                            >
                              <Check
                                className={`h-4 w-4 ${
                                  habit.completedToday
                                    ? "text-white"
                                    : "opacity-30"
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        <div className="overflow-hidden">
                          <HeatmapGrid
                            cells={habit.heatmap}
                            weeks={21}
                            color={habit.color}
                            cellSize={10}
                            gap={3}
                            fadeLeft
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {todayView === "5 Days" && (
                  <div
                    className="rounded-[20px] border p-4 sm:p-5"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: theme.border,
                    }}
                  >
                    <div
                      className="mb-3 grid grid-cols-6 gap-2 text-xs font-semibold"
                      style={{ color: theme.muted }}
                    >
                      <span>Habit</span>
                      {["Mon", "Tue", "Wed", "Thu", "Today"].map((d) => (
                        <span key={d} className="text-center">
                          {d}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-3">
                      {habits.map((h) => (
                        <div
                          key={h.id}
                          className="grid grid-cols-6 items-center gap-2"
                        >
                          <span className="truncate text-xs font-semibold">
                            {h.name}
                          </span>
                          {h.fiveDays.map((done, idx) => {
                            const isToday = idx === 4;
                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={!isToday || h.paused}
                                onClick={() =>
                                  isToday && toggleHabitToday(h.id)
                                }
                                className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl border transition-transform active:scale-90"
                                style={{
                                  backgroundColor: done
                                    ? h.color
                                    : theme.shellBg,
                                  borderColor: done ? h.color : theme.border,
                                  opacity: done ? 1 : 0.6,
                                }}
                              >
                                {done && (
                                  <Check className="h-4 w-4 text-white" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {todayView === "Month" && (
                  <div
                    className="rounded-[20px] border p-5"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: theme.border,
                    }}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-bold">
                        Monthly Consistency Grid
                      </span>
                      <span className="text-xs font-semibold text-[#10B981]">
                        {consistencyPct}% today
                      </span>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({ length: 30 }, (_, i) => i + 1).map(
                        (day) => {
                          const active = day % 5 !== 0;
                          return (
                            <div
                              key={day}
                              className="flex h-10 items-center justify-center rounded-xl text-xs font-semibold text-white"
                              style={{
                                backgroundColor: active
                                  ? day % 2 === 0
                                    ? "#7C83FF"
                                    : "#10B981"
                                  : theme.subBg,
                                color: active ? "#FFFFFF" : theme.muted,
                              }}
                            >
                              {day}
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: FOCUS TIMER */}
            {activeTab === "Focus" && (
              <div className="flex flex-col items-center justify-center py-4 text-center">
                <div className="mb-4 flex flex-wrap justify-center gap-2">
                  {[15, 25, 45, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setFocusMinutes(m);
                        setSecondsLeft(m * 60);
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        focusMinutes === m
                          ? "bg-[#7C83FF] text-white"
                          : "border"
                      }`}
                      style={
                        focusMinutes === m
                          ? undefined
                          : {
                              backgroundColor: theme.cardBg,
                              borderColor: theme.border,
                              color: theme.muted,
                            }
                      }
                    >
                      {m} min
                    </button>
                  ))}
                </div>

                <div
                  className="my-4 flex h-52 w-52 flex-col items-center justify-center rounded-full border-4 border-[#7C83FF] shadow-lg shadow-[#7C83FF]/20"
                  style={{ backgroundColor: theme.cardBg }}
                >
                  <span className="font-mono text-4xl font-bold tracking-tight">
                    {mins}:{secs}
                  </span>
                  <span
                    className="mt-1 text-xs font-medium"
                    style={{ color: theme.muted }}
                  >
                    {timerRunning ? "Deep Focus Active" : "Ready to Focus"}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#7C83FF] px-6 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-4 w-4" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" /> Start Session
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(focusMinutes * 60);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-semibold"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: theme.border,
                      color: theme.muted,
                    }}
                  >
                    <RotateCcw className="h-4 w-4" /> Reset
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: ROUTINES & GOALS */}
            {activeTab === "Routines" && (
              <div className="grid gap-6 md:grid-cols-2">
                {/* Routines */}
                <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#06B6D4]">
                    <Layers className="h-4 w-4" /> Structured Routines
                  </h3>
                  {routines.map((routine) => {
                    const doneCount = routine.steps.filter(
                      (s) => s.done
                    ).length;
                    return (
                      <div
                        key={routine.id}
                        className="rounded-2xl border p-4"
                        style={{
                          backgroundColor: theme.cardBg,
                          borderColor: theme.border,
                        }}
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <div>
                            <p className="text-sm font-bold">{routine.name}</p>
                            <p
                              className="text-[11px]"
                              style={{ color: theme.muted }}
                            >
                              Reminder · {routine.time}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#10B981]">
                            {doneCount}/{routine.steps.length}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {routine.steps.map((step) => (
                            <button
                              key={step.id}
                              type="button"
                              onClick={() =>
                                toggleRoutineStep(routine.id, step.id)
                              }
                              className="flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors"
                              style={{
                                backgroundColor: theme.shellBg,
                                borderColor: theme.border,
                              }}
                            >
                              <span
                                className={
                                  step.done ? "line-through opacity-60" : ""
                                }
                              >
                                {step.label}
                              </span>
                              <span
                                className={`flex h-4 w-4 items-center justify-center rounded border ${
                                  step.done
                                    ? "border-[#10B981] bg-[#10B981] text-white"
                                    : ""
                                }`}
                                style={
                                  step.done
                                    ? undefined
                                    : { borderColor: theme.border }
                                }
                              >
                                {step.done && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Goals & Milestones */}
                <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#10B981]">
                    <Target className="h-4 w-4" /> Goals &amp; Milestones
                  </h3>
                  {goals.map((goal) => {
                    const doneCount = goal.milestones.filter(
                      (m) => m.done
                    ).length;
                    const pct = Math.round(
                      (doneCount / goal.milestones.length) * 100
                    );
                    return (
                      <div
                        key={goal.id}
                        className="rounded-2xl border p-4"
                        style={{
                          backgroundColor: theme.cardBg,
                          borderColor: theme.border,
                        }}
                      >
                        <div className="flex items-center justify-between text-sm font-bold">
                          <span>{goal.title}</span>
                          <span className="font-mono text-xs text-[#10B981]">
                            {pct}%
                          </span>
                        </div>
                        <div
                          className="my-2.5 h-2 w-full overflow-hidden rounded-full"
                          style={{ backgroundColor: theme.shellBg }}
                        >
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#7C83FF] to-[#10B981] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="space-y-1.5">
                          {goal.milestones.map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() =>
                                toggleGoalMilestone(goal.id, m.id)
                              }
                              className="flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-xs transition-colors hover:opacity-90"
                            >
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                  m.done
                                    ? "border-[#7C83FF] bg-[#7C83FF] text-white"
                                    : ""
                                }`}
                                style={
                                  m.done
                                    ? undefined
                                    : { borderColor: theme.border }
                                }
                              >
                                {m.done && <Check className="h-3 w-3" />}
                              </span>
                              <span
                                className={
                                  m.done ? "line-through opacity-60" : ""
                                }
                              >
                                {m.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: JOURNAL */}
            {activeTab === "Journal" && (
              <div className="space-y-5">
                <form
                  onSubmit={handleAddJournal}
                  className="rounded-2xl border p-4"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.border,
                  }}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC4899]">
                      <StickyNote className="h-4 w-4" /> New Habit-Linked Note
                    </span>
                    <select
                      value={journalHabitTag}
                      onChange={(e) => setJournalHabitTag(e.target.value)}
                      className="rounded-lg border px-2.5 py-1 text-xs focus:outline-none"
                      style={{
                        backgroundColor: theme.shellBg,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    >
                      {habits.map((h) => (
                        <option key={h.id} value={h.name}>
                          Linked: {h.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={journalInput}
                      onChange={(e) => setJournalInput(e.target.value)}
                      placeholder="Write a quick reflection about today's habits..."
                      className="flex-1 rounded-xl border px-3.5 py-2.5 text-xs focus:border-[#7C83FF] focus:outline-none"
                      style={{
                        backgroundColor: theme.shellBg,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[#7C83FF] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#6B73FF]"
                    >
                      Save Note
                    </button>
                  </div>
                </form>

                <div className="space-y-3">
                  {journalEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-2xl border p-4"
                      style={{
                        backgroundColor: theme.cardBg,
                        borderColor: theme.border,
                      }}
                    >
                      <div className="mb-1.5 flex items-center justify-between text-[11px]">
                        <span style={{ color: theme.muted }}>{entry.date}</span>
                        <span
                          className="rounded-full px-2.5 py-0.5 font-semibold"
                          style={{
                            backgroundColor: `${entry.color}22`,
                            color: entry.color,
                          }}
                        >
                          {entry.habitTag}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed">{entry.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: INSIGHTS & BACKUP */}
            {activeTab === "Insights" && (
              <div className="grid gap-5 md:grid-cols-2">
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.border,
                  }}
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold">
                    <BarChart3 className="h-4 w-4 text-[#7C83FF]" /> Weekly
                    Performance Report
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div
                      className="rounded-xl border p-3"
                      style={{
                        backgroundColor: theme.shellBg,
                        borderColor: theme.border,
                      }}
                    >
                      <p className="text-[11px]" style={{ color: theme.muted }}>
                        Today Completion
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#10B981]">
                        {consistencyPct}%
                      </p>
                    </div>
                    <div
                      className="rounded-xl border p-3"
                      style={{
                        backgroundColor: theme.shellBg,
                        borderColor: theme.border,
                      }}
                    >
                      <p className="text-[11px]" style={{ color: theme.muted }}>
                        Best Active Streak
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-2xl font-bold text-[#F59E0B]">
                        <Flame className="h-5 w-5" />
                        {Math.max(...habits.map((h) => h.streak), 0)}d
                      </p>
                    </div>
                  </div>
                  <div
                    className="mt-4 flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs"
                    style={{
                      backgroundColor: theme.shellBg,
                      borderColor: theme.border,
                    }}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <Award className="h-4 w-4 text-[#F59E0B]" />
                      30-Day Iron Streak Badge
                    </span>
                    <span className="text-[#10B981] font-semibold">
                      Unlocked
                    </span>
                  </div>
                </div>

                <div
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.border,
                  }}
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold">
                    <Cloud className="h-4 w-4 text-[#10B981]" /> Local-First
                    Backup &amp; Export
                  </h3>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: theme.muted }}
                  >
                    Your data stays on your device. Optionally enable daily
                    Google Drive <code className="font-mono">appDataFolder</code>{" "}
                    backups or export JSON/CSV anytime.
                  </p>
                  <div className="mt-4 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setDriveBackupEnabled((b) => !b)}
                      className="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold"
                      style={{
                        backgroundColor: theme.shellBg,
                        borderColor: theme.border,
                      }}
                    >
                      <span>Google Drive Daily Backup</span>
                      <span
                        className={
                          driveBackupEnabled
                            ? "text-[#10B981]"
                            : "text-[#9CA3AF]"
                        }
                      >
                        {driveBackupEnabled ? "Enabled ✓" : "Off"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportNotice(true);
                        setTimeout(() => setExportNotice(false), 2500);
                      }}
                      className="w-full rounded-xl bg-[#7C83FF]/15 py-2.5 text-xs font-semibold text-[#7C83FF] hover:bg-[#7C83FF]/25"
                    >
                      {exportNotice
                        ? "✓ Exported daymark-backup.json (Demo)"
                        : "Export JSON / CSV Backup"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom App Navigation Bar */}
          <nav
            aria-label="App demo navigation"
            className="grid grid-cols-5 border-t px-2 py-2"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.border,
            }}
          >
            {(
              [
                { id: "Today", icon: Sparkles, label: "Today" },
                { id: "Focus", icon: Timer, label: "Focus" },
                { id: "Routines", icon: Layers, label: "Routines" },
                { id: "Journal", icon: BookOpen, label: "Journal" },
                { id: "Insights", icon: Moon, label: "Insights" },
              ] as { id: AppTab; icon: React.ElementType; label: string }[]
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition-colors ${
                    isActive ? "text-[#7C83FF]" : ""
                  }`}
                  style={isActive ? undefined : { color: theme.muted }}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
