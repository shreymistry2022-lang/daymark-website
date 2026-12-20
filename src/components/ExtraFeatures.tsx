"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BarChart3,
  BookOpen,
  Layers,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Target,
  Timer,
} from "lucide-react";

type ThemeOption = "Midnight" | "Pure OLED Black" | "Light" | "Automatic";

const THEME_STYLES: Record<
  ThemeOption,
  { bg: string; card: string; text: string; muted: string; border: string }
> = {
  Midnight: {
    bg: "#0D0E12",
    card: "#15171E",
    text: "#FFFFFF",
    muted: "#9CA3AF",
    border: "#232632",
  },
  "Pure OLED Black": {
    bg: "#000000",
    card: "#0A0A0C",
    text: "#FFFFFF",
    muted: "#8E929B",
    border: "#1C1D24",
  },
  Light: {
    bg: "#F8FAFC",
    card: "#FFFFFF",
    text: "#0F172A",
    muted: "#64748B",
    border: "#E2E8F0",
  },
  Automatic: {
    bg: "#11131A",
    card: "#181B24",
    text: "#FFFFFF",
    muted: "#9CA3AF",
    border: "#272B38",
  },
};

export function ExtraFeatures() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [selectedTheme, setSelectedTheme] =
    useState<ThemeOption>("Pure OLED Black");

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const themePreview = THEME_STYLES[selectedTheme];

  return (
    <section className="rounded-t-[36px] bg-[#F6F6F3] py-20 text-[#141413] sm:rounded-t-[48px] sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-[#E4E4DF] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#143D2B]">
            What Makes Daymark Better
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-4xl">
            Beyond basic checkboxes. Your complete daily operating system.
          </h2>
          <p className="mt-3 text-base text-[#5E5E5A]">
            Most habit trackers stop at a grid. Daymark brings your focus
            sessions, routines, goals, journal, and insights into one cohesive
            app.
          </p>
        </motion.div>

        {/* Interval-style 2-Column Editorial Feature Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* 1. Built-In Focus Timer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-[26px] border border-[#E4E4DF] bg-white p-7 shadow-xs"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#143D2B]/10 text-[#143D2B]">
                <Timer className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#141413]">
                Built-In Focus Timer
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5E5A]">
                Custom countdown sessions to stay in deep work without leaving
                the app. Automatically logs your session when complete.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] px-4 py-3">
              <span className="font-mono text-2xl font-bold tracking-tight text-[#141413]">
                {mins}:{secs}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#143D2B] text-white transition-transform active:scale-95"
                  aria-label={timerRunning ? "Pause timer" : "Start timer"}
                >
                  {timerRunning ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(25 * 60);
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E4DF] bg-white text-[#5E5E5A] hover:text-[#141413]"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* 2. Structured Routines */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="flex flex-col justify-between rounded-[26px] border border-[#E4E4DF] bg-white p-7 shadow-xs"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#143D2B]/10 text-[#143D2B]">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#141413]">
                Structured Routines
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5E5A]">
                Group habits into Morning, Evening, or custom routines with
                independent tracking and dedicated reminders.
              </p>
            </div>

            <div className="mt-6 space-y-2 rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] p-3.5 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-[#E4E4DF] bg-white px-3 py-2">
                <span className="font-semibold text-[#141413]">
                  🌅 Morning Flow
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#143D2B]">
                  3/3 done
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#E4E4DF] bg-white px-3 py-2">
                <span className="font-semibold text-[#141413]">
                  🌙 Wind Down
                </span>
                <span className="font-mono text-[11px] text-[#5E5E5A]">
                  9:30 PM
                </span>
              </div>
            </div>
          </motion.div>

          {/* 3. Goals & Milestones */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-col justify-between rounded-[26px] border border-[#E4E4DF] bg-white p-7 shadow-xs"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#143D2B]/10 text-[#143D2B]">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#141413]">
                Goals &amp; Milestones
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5E5A]">
                Link daily habits to long-term goals with live progress bars and
                milestone check-ins that keep the big picture clear.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#141413]">
                  Run Half Marathon
                </span>
                <span className="font-mono font-bold text-[#143D2B]">74%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E4E4DF]">
                <div className="h-full w-[74%] rounded-full bg-[#143D2B]" />
              </div>
              <p className="mt-2 text-[11px] text-[#5E5E5A]">
                Milestone 3/4 · 15km Long Run unlocked
              </p>
            </div>
          </motion.div>

          {/* 4. Daily Journal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="flex flex-col justify-between rounded-[26px] border border-[#E4E4DF] bg-white p-7 shadow-xs"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#143D2B]/10 text-[#143D2B]">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#141413]">
                Daily Journal
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5E5A]">
                Capture habit-linked reflections and daily notes. Understand why
                streaks succeed or slip over time.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] p-4 text-xs">
              <div className="mb-1.5 flex items-center justify-between text-[10px] text-[#5E5E5A]">
                <span>TODAY · REFLECTION</span>
                <span className="font-semibold text-[#143D2B]">
                  Linked: Deep Work
                </span>
              </div>
              <p className="italic leading-relaxed text-[#141413]">
                &ldquo;Putting my phone in another room during the 25-minute
                sprint doubled my focus.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* 5. Weekly & Monthly Reports + Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex flex-col justify-between rounded-[26px] border border-[#E4E4DF] bg-white p-7 shadow-xs"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#143D2B]/10 text-[#143D2B]">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#141413]">
                Reports &amp; Achievements
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5E5A]">
                Automatic weekly and monthly reports comparing trends, strongest
                habits, and unlockable milestone badges.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAFAF8] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Award className="h-6 w-6 text-[#F59E0B]" />
                <div>
                  <p className="text-xs font-semibold text-[#141413]">
                    30-Day Iron Streak
                  </p>
                  <p className="text-[10px] font-medium text-[#143D2B]">
                    +14% vs last month
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#143D2B]/10 px-2.5 py-1 text-[10px] font-semibold text-[#143D2B]">
                Unlocked
              </span>
            </div>
          </motion.div>

          {/* 6. OLED Pure Black & Custom Themes */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex flex-col justify-between rounded-[26px] border border-[#E4E4DF] bg-white p-7 shadow-xs"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#143D2B]/10 text-[#143D2B]">
                <Moon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#141413]">
                OLED Pure Black &amp; Custom Themes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5E5A]">
                Choose Midnight, Pure OLED Black for battery savings, crisp
                Light, or Automatic system sync.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(THEME_STYLES) as ThemeOption[]).map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setSelectedTheme(theme)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      selectedTheme === theme
                        ? "bg-[#143D2B] text-white"
                        : "border border-[#E4E4DF] bg-[#FAFAF8] text-[#5E5E5A] hover:text-[#141413]"
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
              <div
                className="flex items-center justify-between rounded-2xl border px-3.5 py-2.5 transition-colors duration-200"
                style={{
                  backgroundColor: themePreview.bg,
                  borderColor: themePreview.border,
                }}
              >
                <div>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: themePreview.text }}
                  >
                    {selectedTheme} Preview
                  </p>
                  <p
                    className="text-[10px]"
                    style={{ color: themePreview.muted }}
                  >
                    Zero eye strain, day or night
                  </p>
                </div>
                <span className="h-3 w-3 rounded-full bg-[#10B981]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
