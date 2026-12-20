export type DemoTab =
  | "Today"
  | "Habits"
  | "Timer"
  | "Insights"
  | "Calendar"
  | "Profile";

export type QuickJumpTarget =
  | "today"
  | "heatmaps"
  | "detail"
  | "widgets"
  | "routines"
  | "timer"
  | "insights"
  | "onboarding";

export interface DemoNote {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  text: string;
  updatedAt: string;
}

export interface DemoHabit {
  id: string;
  name: string;
  type: "build" | "quit";
  trackingMode: "yes_no" | "target";
  targetValue?: number;
  targetUnit?: string;
  color: string;
  icon: string;
  schedule: "Daily" | "Weekdays" | "Weekends" | "Custom";
  reminders: string[];
  archived: boolean;
  pausedUntil?: string | null; // YYYY-MM-DD
  /** Map of YYYY-MM-DD -> completion intensity (1..3) */
  completions: Record<string, number>;
}

export interface DemoRoutineStep {
  id: string;
  label: string;
  habitId?: string;
  done: boolean;
}

export interface DemoRoutine {
  id: string;
  name: string;
  time: string;
  steps: DemoRoutineStep[];
}

export interface DemoMilestone {
  id: string;
  label: string;
  done: boolean;
}

export interface DemoGoal {
  id: string;
  title: string;
  linkedHabitId?: string;
  milestones: DemoMilestone[];
}

export interface DemoAchievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  badgeColor: string;
}

export interface DemoState {
  habits: DemoHabit[];
  notes: DemoNote[];
  routines: DemoRoutine[];
  goals: DemoGoal[];
  achievements: DemoAchievement[];
  theme: "dark" | "light";
  proUnlocked: boolean;
  widgetSmallHabitId: string;
  widgetMediumHabitId: string;
  focusSessionsCompleted: number;
  driveBackupEnabled: boolean;
  onboardingComplete: boolean;
}
