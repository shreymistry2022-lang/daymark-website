"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createInitialDemoState, getTodayKey } from "./demoSeed";
import type {
  DemoGoal,
  DemoHabit,
  DemoRoutine,
  DemoState,
} from "./demoTypes";

const STORAGE_KEY = "daymark_demo_state_v1";

interface DemoContextValue {
  state: DemoState;
  hydrated: boolean;
  resetDemo: () => void;
  setTheme: (theme: "dark" | "light") => void;
  toggleHabitDate: (habitId: string, dateKey?: string) => void;
  createHabit: (
    habit: Omit<DemoHabit, "id" | "completions" | "archived">
  ) => void;
  updateHabit: (habitId: string, patch: Partial<DemoHabit>) => void;
  deleteHabit: (habitId: string) => void;
  toggleArchiveHabit: (habitId: string) => void;
  pauseHabit: (habitId: string, pausedUntil: string | null) => void;
  moveHabit: (habitId: string, direction: "up" | "down") => void;
  saveNote: (habitId: string, date: string, text: string) => void;
  deleteNote: (noteId: string) => void;
  toggleRoutineStep: (routineId: string, stepId: string) => void;
  createRoutine: (name: string, time: string, stepLabels: string[]) => void;
  toggleGoalMilestone: (goalId: string, milestoneId: string) => void;
  createGoal: (title: string, linkedHabitId: string, milestones: string[]) => void;
  setProUnlocked: (unlocked: boolean) => void;
  setWidgetSmallHabitId: (habitId: string) => void;
  setWidgetMediumHabitId: (habitId: string) => void;
  incrementFocusSessions: () => void;
  setDriveBackupEnabled: (enabled: boolean) => void;
  setOnboardingComplete: (complete: boolean) => void;
  importStateJson: (raw: string) => { ok: boolean; error?: string };
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(() => createInitialDemoState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<DemoState>;
          if (parsed && Array.isArray(parsed.habits)) {
            setState((prev) => ({ ...prev, ...parsed }));
          }
        }
      } catch {
        // Ignore storage errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const resetDemo = () => {
    const fresh = createInitialDemoState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  };

  const setTheme = (theme: "dark" | "light") =>
    setState((prev) => ({ ...prev, theme }));

  const toggleHabitDate = (habitId: string, dateKey = getTodayKey()) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const nextCompletions = { ...h.completions };
        if (nextCompletions[dateKey]) {
          delete nextCompletions[dateKey];
        } else {
          nextCompletions[dateKey] = 3;
        }
        return { ...h, completions: nextCompletions };
      }),
    }));
  };

  const createHabit = (
    habit: Omit<DemoHabit, "id" | "completions" | "archived">
  ) => {
    const newHabit: DemoHabit = {
      ...habit,
      id: `h-${Date.now()}`,
      archived: false,
      completions: { [getTodayKey()]: 3 },
    };
    setState((prev) => ({ ...prev, habits: [newHabit, ...prev.habits] }));
  };

  const updateHabit = (habitId: string, patch: Partial<DemoHabit>) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId ? { ...h, ...patch } : h
      ),
    }));
  };

  const deleteHabit = (habitId: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
      notes: prev.notes.filter((n) => n.habitId !== habitId),
    }));
  };

  const toggleArchiveHabit = (habitId: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId ? { ...h, archived: !h.archived } : h
      ),
    }));
  };

  const pauseHabit = (habitId: string, pausedUntil: string | null) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId ? { ...h, pausedUntil } : h
      ),
    }));
  };

  const moveHabit = (habitId: string, direction: "up" | "down") => {
    setState((prev) => {
      const idx = prev.habits.findIndex((h) => h.id === habitId);
      if (idx === -1) return prev;
      const targetIdx = direction === "up" ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.habits.length) return prev;
      const copy = [...prev.habits];
      const [item] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, item);
      return { ...prev, habits: copy };
    });
  };

  const saveNote = (habitId: string, date: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => {
      const existing = prev.notes.find(
        (n) => n.habitId === habitId && n.date === date
      );
      if (existing) {
        return {
          ...prev,
          notes: prev.notes.map((n) =>
            n.id === existing.id
              ? { ...n, text: trimmed, updatedAt: "Just now" }
              : n
          ),
        };
      }
      return {
        ...prev,
        notes: [
          {
            id: `n-${Date.now()}`,
            habitId,
            date,
            text: trimmed,
            updatedAt: "Just now",
          },
          ...prev.notes,
        ],
      };
    });
  };

  const deleteNote = (noteId: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
    }));
  };

  const toggleRoutineStep = (routineId: string, stepId: string) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.map((r) =>
        r.id !== routineId
          ? r
          : {
              ...r,
              steps: r.steps.map((s) =>
                s.id === stepId ? { ...s, done: !s.done } : s
              ),
            }
      ),
    }));
  };

  const createRoutine = (name: string, time: string, stepLabels: string[]) => {
    const routine: DemoRoutine = {
      id: `r-${Date.now()}`,
      name: name.trim(),
      time: time.trim() || "08:00 AM",
      steps: stepLabels
        .map((l) => l.trim())
        .filter(Boolean)
        .map((label, i) => ({
          id: `rs-${Date.now()}-${i}`,
          label,
          done: false,
        })),
    };
    setState((prev) => ({ ...prev, routines: [routine, ...prev.routines] }));
  };

  const toggleGoalMilestone = (goalId: string, milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id !== goalId
          ? g
          : {
              ...g,
              milestones: g.milestones.map((m) =>
                m.id === milestoneId ? { ...m, done: !m.done } : m
              ),
            }
      ),
    }));
  };

  const createGoal = (
    title: string,
    linkedHabitId: string,
    milestones: string[]
  ) => {
    const goal: DemoGoal = {
      id: `g-${Date.now()}`,
      title: title.trim(),
      linkedHabitId: linkedHabitId || undefined,
      milestones: milestones
        .map((m) => m.trim())
        .filter(Boolean)
        .map((label, i) => ({
          id: `gm-${Date.now()}-${i}`,
          label,
          done: false,
        })),
    };
    setState((prev) => ({ ...prev, goals: [goal, ...prev.goals] }));
  };

  const setProUnlocked = (proUnlocked: boolean) =>
    setState((prev) => ({ ...prev, proUnlocked }));

  const setWidgetSmallHabitId = (widgetSmallHabitId: string) =>
    setState((prev) => ({ ...prev, widgetSmallHabitId }));

  const setWidgetMediumHabitId = (widgetMediumHabitId: string) =>
    setState((prev) => ({ ...prev, widgetMediumHabitId }));

  const incrementFocusSessions = () =>
    setState((prev) => ({
      ...prev,
      focusSessionsCompleted: prev.focusSessionsCompleted + 1,
    }));

  const setDriveBackupEnabled = (driveBackupEnabled: boolean) =>
    setState((prev) => ({ ...prev, driveBackupEnabled }));

  const setOnboardingComplete = (onboardingComplete: boolean) =>
    setState((prev) => ({ ...prev, onboardingComplete }));

  const importStateJson = (raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Partial<DemoState>;
      if (!parsed || !Array.isArray(parsed.habits)) {
        return { ok: false, error: "Invalid Daymark JSON backup format." };
      }
      setState((prev) => ({ ...prev, ...parsed }));
      return { ok: true };
    } catch {
      return { ok: false, error: "Could not parse JSON. Check syntax." };
    }
  };

  return (
    <DemoContext.Provider
      value={{
        state,
        hydrated,
        resetDemo,
        setTheme,
        toggleHabitDate,
        createHabit,
        updateHabit,
        deleteHabit,
        toggleArchiveHabit,
        pauseHabit,
        moveHabit,
        saveNote,
        deleteNote,
        toggleRoutineStep,
        createRoutine,
        toggleGoalMilestone,
        createGoal,
        setProUnlocked,
        setWidgetSmallHabitId,
        setWidgetMediumHabitId,
        incrementFocusSessions,
        setDriveBackupEnabled,
        setOnboardingComplete,
        importStateJson,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
}
