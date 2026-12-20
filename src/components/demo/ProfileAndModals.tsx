"use client";

import React, { useState } from "react";
import {
  Award,
  BookOpen,
  Check,
  Cloud,
  Crown,
  Download,
  Layers,
  LayoutGrid,
  Plus,
  Search,
  Sparkles,
  Target,
  Upload,
  X,
} from "lucide-react";
import { useDemo } from "./DemoContext";

export type ProfileSubModal =
  | null
  | "widgets"
  | "routines"
  | "goals"
  | "journal"
  | "achievements"
  | "backup"
  | "paywall";

export function ProfileScreen({
  activeModal,
  setActiveModal,
  onShowOnboarding,
  onOpenWidgetsPreview,
}: {
  activeModal: ProfileSubModal;
  setActiveModal: (m: ProfileSubModal) => void;
  onShowOnboarding: () => void;
  onOpenWidgetsPreview: () => void;
}) {
  const {
    state,
    setWidgetSmallHabitId,
    setWidgetMediumHabitId,
    toggleRoutineStep,
    createRoutine,
    toggleGoalMilestone,
    createGoal,
    setProUnlocked,
    setDriveBackupEnabled,
    importStateJson,
  } = useDemo();

  const isDark = state.theme === "dark";
  const activeHabits = state.habits.filter((h) => !h.archived);

  // Local form states for sub-modals
  const [routineName, setRoutineName] = useState("");
  const [routineTime, setRoutineTime] = useState("08:00 AM");
  const [routineStepsText, setRoutineStepsText] = useState("");

  const [goalTitle, setGoalTitle] = useState("");
  const [goalMilestonesText, setGoalMilestonesText] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [jsonPaste, setJsonPaste] = useState("");
  const [backupMessage, setBackupMessage] = useState<string | null>(null);

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    downloadFile(
      "daymark-demo-backup.json",
      JSON.stringify(state, null, 2),
      "application/json"
    );
    setBackupMessage("Downloaded daymark-demo-backup.json");
  };

  const handleExportCsv = () => {
    const rows = [
      ["Habit", "Type", "Schedule", "TotalCompletions"].join(","),
      ...state.habits.map((h) =>
        [
          `"${h.name.replace(/"/g, '""')}"`,
          h.type,
          h.schedule,
          Object.keys(h.completions).length,
        ].join(",")
      ),
    ];
    downloadFile("daymark-habits.csv", rows.join("\n"), "text/csv");
    setBackupMessage("Downloaded daymark-habits.csv");
  };

  const menuItems: {
    id: ProfileSubModal;
    label: string;
    subtitle: string;
    icon: React.ElementType;
    color: string;
  }[] = [
    {
      id: "widgets",
      label: "Home Screen Widgets",
      subtitle: "Configure 2×1 & 4×1 live widgets",
      icon: LayoutGrid,
      color: "#7C83FF",
    },
    {
      id: "routines",
      label: "Daily Routines",
      subtitle: `${state.routines.length} routines`,
      icon: Layers,
      color: "#06B6D4",
    },
    {
      id: "goals",
      label: "Goals & Milestones",
      subtitle: `${state.goals.length} active goals`,
      icon: Target,
      color: "#10B981",
    },
    {
      id: "journal",
      label: "Journal & Global Search",
      subtitle: `${state.notes.length} notes across habits`,
      icon: BookOpen,
      color: "#EC4899",
    },
    {
      id: "achievements",
      label: "Achievements",
      subtitle: `${
        state.achievements.filter((a) => a.unlocked).length
      }/${state.achievements.length} unlocked`,
      icon: Award,
      color: "#F59E0B",
    },
    {
      id: "backup",
      label: "Backup & Restore",
      subtitle: "JSON/CSV export + Google Drive",
      icon: Cloud,
      color: "#3B82F6",
    },
    {
      id: "paywall",
      label: "Daymark Pro",
      subtitle: state.proUnlocked ? "Demo Pro Unlocked" : "Free Tier (4 habits)",
      icon: Crown,
      color: "#7C83FF",
    },
  ];

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between">
        <h2
          className={`text-xl font-bold ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Profile
        </h2>
        <button
          type="button"
          onClick={onShowOnboarding}
          className="rounded-full border border-[#232632] bg-[#15171E] px-3 py-1 text-[11px] font-semibold text-[#7C83FF]"
        >
          Show Onboarding
        </button>
      </div>

      {/* Menu List */}
      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveModal(item.id)}
              className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition-colors ${
                isDark
                  ? "border-[#232632] bg-[#15171E] hover:border-[#323648]"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${item.color}20`,
                    color: item.color,
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p
                    className={`text-xs font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p className="text-[10px] text-[#9CA3AF]">{item.subtitle}</p>
                </div>
              </div>
              <span className="text-xs text-[#9CA3AF]">›</span>
            </button>
          );
        })}
      </div>

      {/* SUB-MODALS */}
      {activeModal && (
        <div className="absolute inset-0 z-40 flex flex-col bg-[#0D0E12] text-white">
          <div className="flex items-center justify-between border-b border-[#232632] px-4 py-3">
            <h3 className="text-sm font-bold">
              {menuItems.find((m) => m.id === activeModal)?.label}
            </h3>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="rounded-full bg-[#15171E] p-1.5 text-[#9CA3AF] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="scrollbar-subtle flex-1 space-y-4 overflow-y-auto p-4 text-xs">
            {/* 1. HOME SCREEN WIDGETS PICKER */}
            {activeModal === "widgets" && (
              <>
                <div className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5">
                  <p className="mb-2 font-bold">Small Habit Widget (2×1)</p>
                  <select
                    value={state.widgetSmallHabitId}
                    onChange={(e) => setWidgetSmallHabitId(e.target.value)}
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white"
                  >
                    {activeHabits.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5">
                  <p className="mb-2 font-bold">Medium Habit Widget (4×1)</p>
                  <select
                    value={state.widgetMediumHabitId}
                    onChange={(e) => setWidgetMediumHabitId(e.target.value)}
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white"
                  >
                    {activeHabits.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    onOpenWidgetsPreview();
                  }}
                  className="w-full rounded-full bg-[#7C83FF] py-2.5 font-semibold text-white"
                >
                  Preview Live Home Screen Widgets
                </button>
              </>
            )}

            {/* 2. DAILY ROUTINES */}
            {activeModal === "routines" && (
              <>
                {state.routines.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5"
                  >
                    <div className="mb-2 flex justify-between">
                      <span className="font-bold">{r.name}</span>
                      <span className="text-[#06B6D4]">{r.time}</span>
                    </div>
                    <div className="space-y-1.5">
                      {r.steps.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleRoutineStep(r.id, s.id)}
                          className="flex w-full items-center justify-between rounded-xl bg-[#0D0E12] px-3 py-2 text-left"
                        >
                          <span className={s.done ? "line-through opacity-60" : ""}>
                            {s.label}
                          </span>
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded border ${
                              s.done
                                ? "border-[#10B981] bg-[#10B981] text-white"
                                : "border-[#232632]"
                            }`}
                          >
                            {s.done && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!routineName.trim()) return;
                    createRoutine(
                      routineName,
                      routineTime,
                      routineStepsText.split(",")
                    );
                    setRoutineName("");
                    setRoutineStepsText("");
                  }}
                  className="space-y-2 rounded-2xl border border-[#232632] bg-[#15171E] p-3.5"
                >
                  <p className="font-bold">+ Create Routine</p>
                  <input
                    type="text"
                    required
                    value={routineName}
                    onChange={(e) => setRoutineName(e.target.value)}
                    placeholder="Routine name (e.g. Afternoon Reset)"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2"
                  />
                  <input
                    type="text"
                    value={routineTime}
                    onChange={(e) => setRoutineTime(e.target.value)}
                    placeholder="Time (e.g. 2:00 PM)"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2"
                  />
                  <input
                    type="text"
                    value={routineStepsText}
                    onChange={(e) => setRoutineStepsText(e.target.value)}
                    placeholder="Steps comma-separated (Stretch, Water)"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1 rounded-full bg-[#7C83FF] py-2 font-semibold"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Routine
                  </button>
                </form>
              </>
            )}

            {/* 3. GOALS & MILESTONES */}
            {activeModal === "goals" && (
              <>
                {state.goals.map((g) => {
                  const done = g.milestones.filter((m) => m.done).length;
                  const pct = Math.round(
                    (done / Math.max(1, g.milestones.length)) * 100
                  );
                  return (
                    <div
                      key={g.id}
                      className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5"
                    >
                      <div className="flex justify-between font-bold">
                        <span>{g.title}</span>
                        <span className="text-[#10B981]">{pct}%</span>
                      </div>
                      <div className="my-2 h-1.5 w-full rounded-full bg-[#0D0E12]">
                        <div
                          className="h-full rounded-full bg-[#10B981]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="space-y-1">
                        {g.milestones.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => toggleGoalMilestone(g.id, m.id)}
                            className="flex w-full items-center gap-2 py-1 text-left"
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded border ${
                                m.done
                                  ? "border-[#7C83FF] bg-[#7C83FF] text-white"
                                  : "border-[#232632]"
                              }`}
                            >
                              {m.done && <Check className="h-3 w-3" />}
                            </span>
                            <span className={m.done ? "line-through opacity-60" : ""}>
                              {m.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!goalTitle.trim()) return;
                    createGoal(
                      goalTitle,
                      activeHabits[0]?.id ?? "",
                      goalMilestonesText
                        ? goalMilestonesText.split(",")
                        : ["Milestone 1", "Milestone 2"]
                    );
                    setGoalTitle("");
                    setGoalMilestonesText("");
                  }}
                  className="space-y-2 rounded-2xl border border-[#232632] bg-[#15171E] p-3.5"
                >
                  <p className="font-bold">+ Create Goal</p>
                  <input
                    type="text"
                    required
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                    placeholder="Goal title"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2"
                  />
                  <input
                    type="text"
                    value={goalMilestonesText}
                    onChange={(e) => setGoalMilestonesText(e.target.value)}
                    placeholder="Milestones comma-separated"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#10B981] py-2 font-semibold text-white"
                  >
                    Add Goal
                  </button>
                </form>
              </>
            )}

            {/* 4. JOURNAL & GLOBAL SEARCH */}
            {activeModal === "journal" && (
              <>
                <div className="flex items-center gap-2 rounded-xl border border-[#232632] bg-[#15171E] px-3 py-2">
                  <Search className="h-4 w-4 text-[#9CA3AF]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search habits, routines, goals, notes..."
                    className="w-full bg-transparent text-white focus:outline-none"
                  />
                </div>
                {state.notes
                  .filter((n) => {
                    if (!searchQuery.trim()) return true;
                    const q = searchQuery.toLowerCase();
                    const hName =
                      state.habits.find((h) => h.id === n.habitId)?.name ?? "";
                    return (
                      n.text.toLowerCase().includes(q) ||
                      hName.toLowerCase().includes(q)
                    );
                  })
                  .map((n) => {
                    const habit = state.habits.find((h) => h.id === n.habitId);
                    return (
                      <div
                        key={n.id}
                        className="rounded-2xl border border-[#232632] bg-[#15171E] p-3"
                      >
                        <div className="mb-1 flex justify-between text-[10px] text-[#9CA3AF]">
                          <span>{n.date}</span>
                          <span style={{ color: habit?.color ?? "#7C83FF" }}>
                            {habit?.name ?? "Habit"}
                          </span>
                        </div>
                        <p>{n.text}</p>
                      </div>
                    );
                  })}
              </>
            )}

            {/* 5. ACHIEVEMENTS */}
            {activeModal === "achievements" && (
              <div className="space-y-2.5">
                {state.achievements.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-2xl border border-[#232632] bg-[#15171E] p-3.5"
                    style={{ opacity: a.unlocked ? 1 : 0.5 }}
                  >
                    <div className="flex items-center gap-3">
                      <Award
                        className="h-6 w-6"
                        style={{ color: a.badgeColor }}
                      />
                      <div>
                        <p className="font-bold">{a.title}</p>
                        <p className="text-[11px] text-[#9CA3AF]">
                          {a.description}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#0D0E12] px-2.5 py-1 text-[10px] font-semibold">
                      {a.unlocked ? "Unlocked" : "Locked"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* 6. BACKUP & RESTORE */}
            {activeModal === "backup" && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    setDriveBackupEnabled(!state.driveBackupEnabled)
                  }
                  className="flex w-full items-center justify-between rounded-2xl border border-[#232632] bg-[#15171E] p-3.5 font-semibold"
                >
                  <span>Google Drive Daily Backup</span>
                  <span
                    className={
                      state.driveBackupEnabled
                        ? "text-[#10B981]"
                        : "text-[#9CA3AF]"
                    }
                  >
                    {state.driveBackupEnabled ? "Active ✓" : "Off"}
                  </span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7C83FF] py-2.5 font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" /> Export JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#232632] bg-[#15171E] py-2.5 font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" /> Export CSV
                  </button>
                </div>
                <div className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5">
                  <p className="mb-2 font-bold">Restore from JSON</p>
                  <textarea
                    rows={3}
                    value={jsonPaste}
                    onChange={(e) => setJsonPaste(e.target.value)}
                    placeholder="Paste exported JSON backup here..."
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] p-2 text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const res = importStateJson(jsonPaste);
                      setBackupMessage(
                        res.ok
                          ? "Restored demo state from JSON!"
                          : res.error ?? "Failed"
                      );
                    }}
                    className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#10B981] py-2 font-semibold text-white"
                  >
                    <Upload className="h-3.5 w-3.5" /> Restore Backup
                  </button>
                </div>
                {backupMessage && (
                  <p className="text-center text-[#10B981]">{backupMessage}</p>
                )}
              </div>
            )}

            {/* 7. DAYMARK PRO PAYWALL PREVIEW */}
            {activeModal === "paywall" && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#7C83FF]/50 bg-[#15171E] p-4 text-center">
                  <Sparkles className="mx-auto h-6 w-6 text-[#7C83FF]" />
                  <h4 className="mt-2 text-base font-bold">Daymark Pro</h4>
                  <p className="mt-1 text-[11px] text-[#9CA3AF]">
                    Unlimited habits, widgets, routines, goals &amp; reports.
                  </p>
                  <div className="mt-3 space-y-2 text-left">
                    <div className="flex justify-between rounded-xl bg-[#0D0E12] px-3 py-2">
                      <span>Monthly</span>
                      <span className="font-bold">$2.99 / mo</span>
                    </div>
                    <div className="flex justify-between rounded-xl border border-[#7C83FF] bg-[#0D0E12] px-3 py-2">
                      <span>Annual (7-day trial · Save 58%)</span>
                      <span className="font-bold text-[#7C83FF]">
                        $14.99 / yr
                      </span>
                    </div>
                    <div className="flex justify-between rounded-xl bg-[#0D0E12] px-3 py-2">
                      <span>Lifetime</span>
                      <span className="font-bold text-[#10B981]">$24.99</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setProUnlocked(!state.proUnlocked)}
                    className={`mt-4 w-full rounded-full py-2.5 font-semibold text-white ${
                      state.proUnlocked ? "bg-[#10B981]" : "bg-[#7C83FF]"
                    }`}
                  >
                    {state.proUnlocked
                      ? "Demo Pro Unlocked ✓ (Tap to Test Free Limit)"
                      : "Demo Unlock Pro"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
