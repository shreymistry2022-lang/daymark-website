import type {
  DemoAchievement,
  DemoGoal,
  DemoHabit,
  DemoNote,
  DemoRoutine,
  DemoState,
} from "./demoTypes";

export const HABIT_COLORS = [
  "#7C83FF",
  "#10B981",
  "#06B6D4",
  "#F59E0B",
  "#EC4899",
  "#3B82F6",
  "#8B5CF6",
  "#EF4444",
  "#14B8A6",
  "#F97316",
  "#84CC16",
  "#A855F7",
];

export const HABIT_ICONS = [
  "Zap",
  "BookOpen",
  "Droplets",
  "Dumbbell",
  "Brain",
  "Ban",
  "Moon",
  "Code",
  "Heart",
  "Sun",
];

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getTodayKey(): string {
  return formatDateKey(new Date());
}

export function getOffsetDateKey(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return formatDateKey(d);
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function buildSeedCompletions(
  seedOffset: number,
  density: number,
  includeToday: boolean
): Record<string, number> {
  const map: Record<string, number> = {};
  for (let daysAgo = 182; daysAgo >= 1; daysAgo--) {
    const r = seededRandom(daysAgo + seedOffset * 197);
    const boost = daysAgo < 21 ? 0.14 : 0;
    if (r < density + boost) {
      map[getOffsetDateKey(daysAgo)] = r < (density + boost) * 0.55 ? 3 : 2;
    }
  }
  if (includeToday) {
    map[getTodayKey()] = 3;
  }
  return map;
}

export function calculateStreak(habit: DemoHabit): number {
  let streak = 0;
  const todayDone = Boolean(habit.completions[getTodayKey()]);
  let cursor = todayDone ? 0 : 1;
  while (cursor < 365) {
    const key = getOffsetDateKey(cursor);
    if (habit.completions[key]) {
      streak++;
      cursor++;
    } else {
      break;
    }
  }
  return streak;
}

export function calculate30DayRate(habit: DemoHabit): number {
  let count = 0;
  for (let i = 0; i < 30; i++) {
    if (habit.completions[getOffsetDateKey(i)]) count++;
  }
  return Math.round((count / 30) * 100);
}

export function createInitialDemoState(): DemoState {
  const habits: DemoHabit[] = [
    {
      id: "h-deep-work",
      name: "Deep Work Block",
      type: "build",
      trackingMode: "target",
      targetValue: 90,
      targetUnit: "min",
      color: "#7C83FF",
      icon: "Zap",
      schedule: "Weekdays",
      reminders: ["08:30", "14:00"],
      archived: false,
      pausedUntil: null,
      completions: buildSeedCompletions(1, 0.76, true),
    },
    {
      id: "h-hydrate",
      name: "Drink 2.5L Water",
      type: "build",
      trackingMode: "target",
      targetValue: 2500,
      targetUnit: "ml",
      color: "#06B6D4",
      icon: "Droplets",
      schedule: "Daily",
      reminders: ["10:00", "16:00"],
      archived: false,
      pausedUntil: null,
      completions: buildSeedCompletions(2, 0.84, false),
    },
    {
      id: "h-read",
      name: "Read 20 Pages",
      type: "build",
      trackingMode: "yes_no",
      color: "#10B981",
      icon: "BookOpen",
      schedule: "Daily",
      reminders: ["21:15"],
      archived: false,
      pausedUntil: null,
      completions: buildSeedCompletions(3, 0.7, true),
    },
    {
      id: "h-workout",
      name: "Strength Training",
      type: "build",
      trackingMode: "yes_no",
      color: "#EC4899",
      icon: "Dumbbell",
      schedule: "Custom",
      reminders: ["17:30"],
      archived: false,
      pausedUntil: null,
      completions: buildSeedCompletions(4, 0.62, false),
    },
    {
      id: "h-no-sugar",
      name: "No Added Sugar",
      type: "quit",
      trackingMode: "yes_no",
      color: "#F59E0B",
      icon: "Ban",
      schedule: "Daily",
      reminders: ["20:00"],
      archived: false,
      pausedUntil: null,
      completions: buildSeedCompletions(5, 0.74, true),
    },
    {
      id: "h-mindful",
      name: "10m Mindfulness",
      type: "build",
      trackingMode: "yes_no",
      color: "#3B82F6",
      icon: "Brain",
      schedule: "Daily",
      reminders: ["07:15"],
      archived: false,
      pausedUntil: null,
      completions: buildSeedCompletions(6, 0.68, false),
    },
  ];

  const notes: DemoNote[] = [
    {
      id: "n-1",
      habitId: "h-deep-work",
      date: getTodayKey(),
      text: "Zero phone distractions during the 90-minute sprint — shipped two features.",
      updatedAt: "Today, 9:41 AM",
    },
    {
      id: "n-2",
      habitId: "h-deep-work",
      date: getOffsetDateKey(2),
      text: "Tried 25/5 Pomodoro intervals; worked great for afternoon focus.",
      updatedAt: "2 days ago",
    },
    {
      id: "n-3",
      habitId: "h-read",
      date: getOffsetDateKey(1),
      text: "Finished chapter 6 of Atomic Habits before sleep.",
      updatedAt: "Yesterday",
    },
    {
      id: "n-4",
      habitId: "h-no-sugar",
      date: getOffsetDateKey(3),
      text: "Replaced afternoon soda with sparkling water and lemon.",
      updatedAt: "3 days ago",
    },
  ];

  const routines: DemoRoutine[] = [
    {
      id: "r-morning",
      name: "Morning Flow",
      time: "07:00 AM",
      steps: [
        { id: "rs-1", label: "10m Mindfulness", habitId: "h-mindful", done: true },
        { id: "rs-2", label: "Drink 500ml Water", habitId: "h-hydrate", done: true },
        { id: "rs-3", label: "90m Deep Work Block", habitId: "h-deep-work", done: false },
      ],
    },
    {
      id: "r-evening",
      name: "Evening Wind Down",
      time: "09:15 PM",
      steps: [
        { id: "rs-4", label: "No Added Sugar Check", habitId: "h-no-sugar", done: true },
        { id: "rs-5", label: "Read 20 Pages", habitId: "h-read", done: false },
      ],
    },
  ];

  const goals: DemoGoal[] = [
    {
      id: "g-1",
      title: "Read 12 Books This Year",
      linkedHabitId: "h-read",
      milestones: [
        { id: "m-1", label: "Finish 3 books", done: true },
        { id: "m-2", label: "Finish 6 books", done: true },
        { id: "m-3", label: "Finish 9 books", done: true },
        { id: "m-4", label: "Finish 12 books", done: false },
      ],
    },
    {
      id: "g-2",
      title: "100 Hours of Deep Work",
      linkedHabitId: "h-deep-work",
      milestones: [
        { id: "m-5", label: "25 hours logged", done: true },
        { id: "m-6", label: "50 hours logged", done: true },
        { id: "m-7", label: "75 hours logged", done: false },
        { id: "m-8", label: "100 hours logged", done: false },
      ],
    },
  ];

  const achievements: DemoAchievement[] = [
    {
      id: "a-1",
      title: "First Check-In",
      description: "Complete your very first habit check-in.",
      unlocked: true,
      badgeColor: "#10B981",
    },
    {
      id: "a-2",
      title: "7-Day Spark",
      description: "Maintain a 7-day continuous streak.",
      unlocked: true,
      badgeColor: "#7C83FF",
    },
    {
      id: "a-3",
      title: "30-Day Iron Streak",
      description: "Keep any habit alive for 30 days.",
      unlocked: true,
      badgeColor: "#F59E0B",
    },
    {
      id: "a-4",
      title: "Century Club",
      description: "Log 100 total check-ins across all habits.",
      unlocked: false,
      badgeColor: "#EC4899",
    },
  ];

  return {
    habits,
    notes,
    routines,
    goals,
    achievements,
    theme: "dark",
    proUnlocked: true, // Demo starts with Pro unlocked so visitors can test every feature immediately
    widgetSmallHabitId: "h-deep-work",
    widgetMediumHabitId: "h-hydrate",
    focusSessionsCompleted: 4,
    driveBackupEnabled: true,
    onboardingComplete: true,
  };
}
