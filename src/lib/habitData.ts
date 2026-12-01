export interface DemoHabit {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  streak: number;
  type: "positive" | "quit";
  schedule: string;
  completedToday: boolean;
  /** 21 weeks x 7 days = 147 cells */
  heatmap: number[];
  /** Last 5 days completion state */
  fiveDays: boolean[];
}

/**
 * Deterministic pseudo-random generator so SSR and client render identically.
 */
function seededValue(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function generateHeatmapCells(
  weeks: number,
  seedOffset: number,
  density = 0.72
): number[] {
  const total = weeks * 7;
  const cells: number[] = [];
  for (let i = 0; i < total; i++) {
    const r = seededValue(i + seedOffset * 137);
    // Boost recent weeks slightly for realistic streak feel
    const recencyBoost = i > total - 28 ? 0.16 : 0;
    const threshold = density + recencyBoost;
    if (r < threshold * 0.45) {
      cells.push(3); // Strong
    } else if (r < threshold * 0.78) {
      cells.push(2); // Medium
    } else if (r < threshold) {
      cells.push(1); // Light
    } else {
      cells.push(0); // Missed / empty
    }
  }
  return cells;
}

export const HERO_HABITS: DemoHabit[] = [
  {
    id: "deep-work",
    name: "Deep Work Block",
    subtitle: "90 min · Morning Routine",
    color: "#7C83FF",
    streak: 28,
    type: "positive",
    schedule: "Weekdays",
    completedToday: true,
    heatmap: generateHeatmapCells(21, 1, 0.78),
    fiveDays: [true, true, false, true, true],
  },
  {
    id: "hydrate",
    name: "Drink 2.5L Water",
    subtitle: "Daily Goal · Health",
    color: "#06B6D4",
    streak: 42,
    type: "positive",
    schedule: "Daily",
    completedToday: false,
    heatmap: generateHeatmapCells(21, 2, 0.84),
    fiveDays: [true, true, true, true, false],
  },
  {
    id: "read-pages",
    name: "Read 20 Pages",
    subtitle: "Evening Routine",
    color: "#10B981",
    streak: 14,
    type: "positive",
    schedule: "Daily",
    completedToday: true,
    heatmap: generateHeatmapCells(21, 3, 0.68),
    fiveDays: [false, true, true, true, true],
  },
  {
    id: "no-sugar",
    name: "No Added Sugar",
    subtitle: "Quit Habit · Clean Streak",
    color: "#F59E0B",
    streak: 19,
    type: "quit",
    schedule: "Daily",
    completedToday: true,
    heatmap: generateHeatmapCells(21, 4, 0.75),
    fiveDays: [true, true, true, false, true],
  },
];

export const FULL_YEAR_HABITS = [
  {
    id: "code-daily",
    name: "Ship & Build",
    color: "#7C83FF",
    streak: 64,
    cells: generateHeatmapCells(52, 11, 0.79),
  },
  {
    id: "workout",
    name: "Strength Training",
    color: "#10B981",
    streak: 31,
    cells: generateHeatmapCells(52, 22, 0.65),
  },
  {
    id: "meditate",
    name: "10m Mindfulness",
    color: "#EC4899",
    streak: 23,
    cells: generateHeatmapCells(52, 33, 0.71),
  },
  {
    id: "zero-doomscroll",
    name: "No Late-Night Scrolling",
    color: "#3B82F6",
    streak: 18,
    cells: generateHeatmapCells(52, 44, 0.69),
  },
];

export const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
