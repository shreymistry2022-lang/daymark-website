"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Archive,
  ArrowDown,
  ArrowUp,
  Check,
  Flame,
  PartyPopper,
  Pause,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { useDemo } from "./DemoContext";
import {
  HABIT_COLORS,
  HABIT_ICONS,
  calculateStreak,
  getOffsetDateKey,
  getTodayKey,
} from "./demoSeed";
import type { DemoHabit } from "./demoTypes";
import { HabitIcon } from "./HabitIcon";

export function TodayScreen({
  onOpenHabit,
}: {
  onOpenHabit: (habitId: string) => void;
}) {
  const { state, toggleHabitDate } = useDemo();
  const todayKey = getTodayKey();
  const activeHabits = state.habits.filter((h) => !h.archived);
  const completedCount = activeHabits.filter(
    (h) => h.completions[todayKey]
  ).length;
  const totalCount = activeHabits.length;
  const progressPct = totalCount
    ? Math.round((completedCount / totalCount) * 100)
    : 0;

  const [celebrationDismissed, setCelebrationDismissed] = useState(false);
  const allDone = totalCount > 0 && completedCount === totalCount;

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const isDark = state.theme === "dark";

  return (
    <div className="relative pb-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7C83FF]">
            {todayFormatted}
          </p>
          <h2
            className={`text-xl font-bold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Today
          </h2>
        </div>
        <div
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            isDark
              ? "border-[#232632] bg-[#15171E] text-[#10B981]"
              : "border-slate-200 bg-white text-emerald-600"
          }`}
        >
          {completedCount} of {totalCount} done
        </div>
      </div>

      {/* Progress Card */}
      <div
        className={`mb-4 rounded-[20px] border p-3.5 ${
          isDark
            ? "border-[#232632] bg-[#15171E]"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className={isDark ? "text-[#9CA3AF]" : "text-slate-500"}>
            Daily Progress
          </span>
          <span className="font-mono font-bold text-[#7C83FF]">
            {progressPct}%
          </span>
        </div>
        <div
          className={`h-2 w-full overflow-hidden rounded-full ${
            isDark ? "bg-[#0D0E12]" : "bg-slate-100"
          }`}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#7C83FF] to-[#10B981]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          />
        </div>
      </div>

      {/* Scheduled Habits */}
      <div className="space-y-2.5">
        {activeHabits.map((habit) => {
          const done = Boolean(habit.completions[todayKey]);
          const isPaused = Boolean(
            habit.pausedUntil && habit.pausedUntil >= todayKey
          );
          const streak = calculateStreak(habit);

          return (
            <motion.div
              key={habit.id}
              layout
              className={`flex items-center justify-between gap-3 rounded-[20px] border p-3 transition-colors ${
                isDark
                  ? "border-[#232632] bg-[#15171E]"
                  : "border-slate-200 bg-white"
              }`}
              style={{ opacity: isPaused ? 0.65 : 1 }}
            >
              <button
                type="button"
                onClick={() => onOpenHabit(habit.id)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: `${habit.color}20`,
                    color: habit.color,
                  }}
                >
                  <HabitIcon name={habit.icon} className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-semibold ${
                      done
                        ? "line-through opacity-60"
                        : isDark
                          ? "text-white"
                          : "text-slate-900"
                    }`}
                  >
                    {habit.name}
                  </p>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#9CA3AF]">
                    <span className="inline-flex items-center gap-0.5">
                      <Flame className="h-3 w-3 text-[#F59E0B]" />
                      {streak}d
                    </span>
                    <span>· {habit.schedule}</span>
                    {isPaused && (
                      <span className="inline-flex items-center gap-0.5 text-[#F59E0B]">
                        <Pause className="h-2.5 w-2.5" /> Paused
                      </span>
                    )}
                  </div>
                </div>
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.82 }}
                disabled={isPaused}
                onClick={() => {
                  setCelebrationDismissed(false);
                  toggleHabitDate(habit.id, todayKey);
                }}
                aria-label={`Check in ${habit.name}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors"
                style={{
                  backgroundColor: done
                    ? habit.color
                    : isDark
                      ? "#0D0E12"
                      : "#F1F5F9",
                  borderColor: done
                    ? habit.color
                    : isDark
                      ? "#232632"
                      : "#CBD5E1",
                }}
              >
                <Check
                  className={`h-4 w-4 ${
                    done ? "text-white" : "text-[#9CA3AF]/40"
                  }`}
                />
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Full-Screen Celebration Overlay with Confetti */}
      <AnimatePresence>
        {allDone && !celebrationDismissed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-5 backdrop-blur-md"
            style={{ position: "absolute" }}
          >
            <div className="relative w-full overflow-hidden rounded-[26px] border border-[#232632] bg-[#15171E] p-6 text-center shadow-2xl">
              {/* Confetti Dots */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {HABIT_COLORS.map((c, idx) => (
                  <motion.span
                    key={c}
                    initial={{ y: -20, opacity: 1 }}
                    animate={{
                      y: [0, 160],
                      x: [(idx - 5) * 14, (idx - 5) * 24],
                      opacity: [1, 0],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      delay: idx * 0.1,
                    }}
                    className="absolute top-2 left-1/2 h-2 w-2 rounded-sm"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/20 text-[#10B981]">
                <PartyPopper className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                All Habits Completed!
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                You finished all {totalCount} habits for today. Every streak
                just grew stronger.
              </p>
              <button
                type="button"
                onClick={() => setCelebrationDismissed(true)}
                className="mt-5 w-full rounded-full bg-[#7C83FF] py-2.5 text-xs font-semibold text-white hover:bg-[#6B73FF]"
              >
                Keep Going
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function HabitFormModal({
  editingHabit,
  onClose,
}: {
  editingHabit?: DemoHabit | null;
  onClose: () => void;
}) {
  const { state, createHabit, updateHabit, setProUnlocked } = useDemo();
  const [name, setName] = useState(editingHabit?.name ?? "");
  const [type, setType] = useState<"build" | "quit">(
    editingHabit?.type ?? "build"
  );
  const [trackingMode, setTrackingMode] = useState<"yes_no" | "target">(
    editingHabit?.trackingMode ?? "yes_no"
  );
  const [targetValue, setTargetValue] = useState(
    editingHabit?.targetValue ?? 30
  );
  const [targetUnit, setTargetUnit] = useState(
    editingHabit?.targetUnit ?? "min"
  );
  const [color, setColor] = useState(editingHabit?.color ?? HABIT_COLORS[0]);
  const [icon, setIcon] = useState(editingHabit?.icon ?? HABIT_ICONS[0]);
  const [schedule, setSchedule] = useState<DemoHabit["schedule"]>(
    editingHabit?.schedule ?? "Daily"
  );
  const [reminders, setReminders] = useState<string[]>(
    editingHabit?.reminders ?? ["09:00"]
  );
  const [newReminder, setNewReminder] = useState("18:00");

  const activeCount = state.habits.filter((h) => !h.archived).length;
  const hitFreeLimit = !editingHabit && !state.proUnlocked && activeCount >= 4;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editingHabit) {
      updateHabit(editingHabit.id, {
        name: name.trim(),
        type,
        trackingMode,
        targetValue: trackingMode === "target" ? targetValue : undefined,
        targetUnit: trackingMode === "target" ? targetUnit : undefined,
        color,
        icon,
        schedule,
        reminders,
      });
    } else {
      createHabit({
        name: name.trim(),
        type,
        trackingMode,
        targetValue: trackingMode === "target" ? targetValue : undefined,
        targetUnit: trackingMode === "target" ? targetUnit : undefined,
        color,
        icon,
        schedule,
        reminders,
        pausedUntil: null,
      });
    }
    onClose();
  };

  return (
    <div className="absolute inset-0 z-40 flex items-end bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="scrollbar-subtle max-h-[90%] w-full overflow-y-auto rounded-t-[28px] border-t border-[#232632] bg-[#15171E] p-5 text-white"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold">
            {editingHabit ? "Edit Habit" : "New Habit"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#0D0E12] p-1.5 text-[#9CA3AF] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {hitFreeLimit ? (
          <div className="space-y-3 rounded-2xl border border-[#7C83FF]/40 bg-[#0D0E12] p-4 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-[#7C83FF]" />
            <p className="text-sm font-bold">4-Habit Free Limit Reached</p>
            <p className="text-xs text-[#9CA3AF]">
              Daymark Free supports up to 4 active habits. Unlock Pro in this
              demo to test unlimited habits!
            </p>
            <button
              type="button"
              onClick={() => setProUnlocked(true)}
              className="w-full rounded-full bg-[#7C83FF] py-2 text-xs font-semibold text-white"
            >
              Demo Unlock Pro
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block font-semibold">Habit Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Morning Walk"
                className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white focus:border-[#7C83FF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="mb-1 block font-semibold">Type</span>
                <div className="grid grid-cols-2 rounded-xl border border-[#232632] bg-[#0D0E12] p-1">
                  {(["build", "quit"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`rounded-lg py-1.5 font-semibold capitalize ${
                        type === t
                          ? "bg-[#7C83FF] text-white"
                          : "text-[#9CA3AF]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="mb-1 block font-semibold">Goal Mode</span>
                <div className="grid grid-cols-2 rounded-xl border border-[#232632] bg-[#0D0E12] p-1">
                  <button
                    type="button"
                    onClick={() => setTrackingMode("yes_no")}
                    className={`rounded-lg py-1.5 font-semibold ${
                      trackingMode === "yes_no"
                        ? "bg-[#7C83FF] text-white"
                        : "text-[#9CA3AF]"
                    }`}
                  >
                    Yes/No
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrackingMode("target")}
                    className={`rounded-lg py-1.5 font-semibold ${
                      trackingMode === "target"
                        ? "bg-[#7C83FF] text-white"
                        : "text-[#9CA3AF]"
                    }`}
                  >
                    Target
                  </button>
                </div>
              </div>
            </div>

            {trackingMode === "target" && (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={1}
                  value={targetValue}
                  onChange={(e) => setTargetValue(Number(e.target.value) || 1)}
                  className="rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white"
                />
                <input
                  type="text"
                  value={targetUnit}
                  onChange={(e) => setTargetUnit(e.target.value)}
                  placeholder="Unit (min, ml, pages)"
                  className="rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white"
                />
              </div>
            )}

            <div>
              <span className="mb-1.5 block font-semibold">Color (12)</span>
              <div className="grid grid-cols-6 gap-2">
                {HABIT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`h-7 rounded-lg transition-transform ${
                      color === c ? "scale-110 ring-2 ring-white" : ""
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block font-semibold">Icon</span>
              <div className="grid grid-cols-5 gap-2">
                {HABIT_ICONS.map((ic) => (
                  <button
                    key={ic}
                    type="button"
                    onClick={() => setIcon(ic)}
                    className={`flex h-8 items-center justify-center rounded-xl border ${
                      icon === ic
                        ? "border-[#7C83FF] bg-[#7C83FF]/20 text-white"
                        : "border-[#232632] bg-[#0D0E12] text-[#9CA3AF]"
                    }`}
                  >
                    <HabitIcon name={ic} className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1 block font-semibold">Schedule</span>
              <div className="grid grid-cols-4 gap-1.5">
                {(["Daily", "Weekdays", "Weekends", "Custom"] as const).map(
                  (s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSchedule(s)}
                      className={`rounded-lg py-1.5 text-[11px] font-semibold ${
                        schedule === s
                          ? "bg-[#7C83FF] text-white"
                          : "border border-[#232632] bg-[#0D0E12] text-[#9CA3AF]"
                      }`}
                    >
                      {s}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <span className="mb-1 block font-semibold">
                Custom Multi-Reminders
              </span>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {reminders.map((r) => (
                  <span
                    key={r}
                    className="inline-flex items-center gap-1 rounded-full bg-[#0D0E12] px-2.5 py-1 text-[11px]"
                  >
                    {r}
                    <button
                      type="button"
                      onClick={() =>
                        setReminders((prev) => prev.filter((t) => t !== r))
                      }
                      className="text-[#9CA3AF] hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="time"
                  value={newReminder}
                  onChange={(e) => setNewReminder(e.target.value)}
                  className="rounded-xl border border-[#232632] bg-[#0D0E12] px-2.5 py-1.5 text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newReminder && !reminders.includes(newReminder)) {
                      setReminders((p) => [...p, newReminder]);
                    }
                  }}
                  className="rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-1.5 font-semibold text-[#7C83FF]"
                >
                  + Add Gap
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#7C83FF] py-2.5 text-xs font-semibold text-white hover:bg-[#6B73FF]"
            >
              {editingHabit ? "Save Changes" : "Create Habit"}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

export function HabitsScreen({
  onOpenHabit,
  onOpenCreate,
}: {
  onOpenHabit: (habitId: string) => void;
  onOpenCreate: () => void;
}) {
  const { state, toggleHabitDate, moveHabit } = useDemo();
  const [filter, setFilter] = useState<"active" | "archived">("active");
  const todayKey = getTodayKey();
  const isDark = state.theme === "dark";

  const list = state.habits.filter((h) =>
    filter === "archived" ? h.archived : !h.archived
  );

  // 18 weeks = 126 days for HabitKit-style card heatmap
  const weeks = 18;

  return (
    <div className="pb-4">
      <div className="mb-4 flex items-center justify-between">
        <h2
          className={`text-xl font-bold ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Habits
        </h2>
        <button
          type="button"
          onClick={onOpenCreate}
          className="inline-flex items-center gap-1 rounded-full bg-[#7C83FF] px-3 py-1.5 text-xs font-semibold text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          New
        </button>
      </div>

      {/* Active / Archived Filter */}
      <div
        className={`mb-4 grid grid-cols-2 rounded-xl border p-1 ${
          isDark
            ? "border-[#232632] bg-[#15171E]"
            : "border-slate-200 bg-white"
        }`}
      >
        {(["active", "archived"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-lg py-1.5 text-xs font-semibold capitalize ${
              filter === tab
                ? "bg-[#7C83FF] text-white"
                : "text-[#9CA3AF]"
            }`}
          >
            {tab} (
            {
              state.habits.filter((h) =>
                tab === "archived" ? h.archived : !h.archived
              ).length
            }
            )
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div
          className={`rounded-[22px] border p-6 text-center text-xs ${
            isDark
              ? "border-[#232632] bg-[#15171E] text-[#9CA3AF]"
              : "border-slate-200 bg-white text-slate-500"
          }`}
        >
          <Archive className="mx-auto mb-2 h-6 w-6 opacity-50" />
          No {filter} habits yet.
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((habit) => {
            const done = Boolean(habit.completions[todayKey]);
            const streak = calculateStreak(habit);

            return (
              <div
                key={habit.id}
                className="rounded-[22px] border p-3.5 transition-colors"
                style={{
                  backgroundColor: isDark
                    ? `${habit.color}14`
                    : `${habit.color}12`,
                  borderColor: `${habit.color}38`,
                }}
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenHabit(habit.id)}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                  >
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `${habit.color}25`,
                        color: habit.color,
                      }}
                    >
                      <HabitIcon name={habit.icon} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`truncate text-sm font-bold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {habit.name}
                      </p>
                      <p className="text-[10px] text-[#9CA3AF]">
                        {streak}d streak · {habit.type === "quit" ? "Quit" : "Build"}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1">
                    {filter === "active" && (
                      <>
                        <button
                          type="button"
                          onClick={() => moveHabit(habit.id, "up")}
                          className="rounded-lg p-1 text-[#9CA3AF] hover:text-white"
                          aria-label="Move up"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveHabit(habit.id, "down")}
                          className="rounded-lg p-1 text-[#9CA3AF] hover:text-white"
                          aria-label="Move down"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleHabitDate(habit.id, todayKey)}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border transition-transform active:scale-90"
                      style={{
                        backgroundColor: done
                          ? habit.color
                          : isDark
                            ? "#0D0E12"
                            : "#FFFFFF",
                        borderColor: done
                          ? habit.color
                          : isDark
                            ? "#232632"
                            : "#CBD5E1",
                      }}
                    >
                      <Check
                        className={`h-4 w-4 ${
                          done ? "text-white" : "text-[#9CA3AF]/40"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Shaded Multi-Week Dot Heatmap with Soft Left Fade */}
                <button
                  type="button"
                  onClick={() => onOpenHabit(habit.id)}
                  className="heatmap-fade-left grid w-full grid-flow-col grid-rows-7 gap-[3px] overflow-hidden"
                  style={{
                    gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: weeks * 7 }, (_, i) => {
                    const daysAgo = weeks * 7 - 1 - i;
                    const key = getOffsetDateKey(daysAgo);
                    const filled = Boolean(habit.completions[key]);
                    return (
                      <span
                        key={key}
                        className="h-[9px] w-full rounded-[2px]"
                        style={{
                          backgroundColor: filled
                            ? habit.color
                            : isDark
                              ? "#232632"
                              : "#CBD5E1",
                          opacity: filled ? 1 : 0.45,
                        }}
                      />
                    );
                  })}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
