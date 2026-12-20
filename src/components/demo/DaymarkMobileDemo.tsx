"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  Flame,
  LayoutGrid,
  Moon,
  RotateCcw,
  Smartphone,
  Sun,
  Timer,
  User,
} from "lucide-react";
import { DemoProvider, useDemo } from "./DemoContext";
import type { DemoHabit, DemoTab, QuickJumpTarget } from "./demoTypes";
import { PhoneFrame } from "./PhoneFrame";
import { HomeScreenWidgets } from "./HomeScreenWidgets";
import {
  HabitFormModal,
  HabitsScreen,
  TodayScreen,
} from "./TodayAndHabits";
import { HabitDetailModal } from "./HabitDetailModal";
import {
  CalendarScreen,
  FocusTimerScreen,
  InsightsScreen,
} from "./TimerInsightsCalendar";
import { ProfileScreen, type ProfileSubModal } from "./ProfileAndModals";
import { OnboardingFlow } from "./OnboardingFlow";

const QUICK_JUMPS: { id: QuickJumpTarget; label: string }[] = [
  { id: "today", label: "Today Check-in" },
  { id: "heatmaps", label: "Habit Heatmaps" },
  { id: "detail", label: "Habit Detail & Notes" },
  { id: "widgets", label: "Home Screen Widgets" },
  { id: "routines", label: "Routines & Goals" },
  { id: "timer", label: "Focus Timer" },
  { id: "insights", label: "Insights & Reports" },
  { id: "onboarding", label: "Onboarding Flow" },
];

function DemoWorkspace() {
  const { state, resetDemo, setTheme } = useDemo();
  const [activeTab, setActiveTab] = useState<DemoTab>("Today");
  const [widgetsMode, setWidgetsMode] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [detailHabitId, setDetailHabitId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<DemoHabit | null>(null);
  const [profileModal, setProfileModal] = useState<ProfileSubModal>(null);
  const [activeJump, setActiveJump] = useState<QuickJumpTarget>("today");

  const handleQuickJump = (target: QuickJumpTarget) => {
    setActiveJump(target);
    setWidgetsMode(false);
    setShowOnboarding(false);
    setDetailHabitId(null);
    setFormOpen(false);
    setProfileModal(null);

    switch (target) {
      case "today":
        setActiveTab("Today");
        break;
      case "heatmaps":
        setActiveTab("Habits");
        break;
      case "detail":
        setActiveTab("Habits");
        setDetailHabitId(state.habits[0]?.id ?? null);
        break;
      case "widgets":
        setWidgetsMode(true);
        break;
      case "routines":
        setActiveTab("Profile");
        setProfileModal("routines");
        break;
      case "timer":
        setActiveTab("Timer");
        break;
      case "insights":
        setActiveTab("Insights");
        break;
      case "onboarding":
        setShowOnboarding(true);
        break;
    }
  };

  const isDark = state.theme === "dark";

  const bottomNav = !widgetsMode ? (
    <nav
      aria-label="Phone bottom navigation"
      className={`grid grid-cols-6 border-t px-1 py-1.5 ${
        isDark
          ? "border-[#232632] bg-[#0D0E12]/95"
          : "border-slate-200 bg-white/95"
      }`}
    >
      {(
        [
          { id: "Today", icon: CheckCircle2 },
          { id: "Habits", icon: Flame },
          { id: "Timer", icon: Timer },
          { id: "Insights", icon: BarChart3 },
          { id: "Calendar", icon: Calendar },
          { id: "Profile", icon: User },
        ] as { id: DemoTab; icon: React.ElementType }[]
      ).map((t) => {
        const Icon = t.icon;
        const active = activeTab === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setDetailHabitId(null);
              setProfileModal(null);
              setActiveTab(t.id);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[9px] font-semibold transition-colors ${
              active ? "text-[#7C83FF]" : "text-[#9CA3AF]"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{t.id}</span>
          </button>
        );
      })}
    </nav>
  ) : undefined;

  const overlay = (
    <>
      {detailHabitId && (
        <HabitDetailModal
          habitId={detailHabitId}
          onClose={() => setDetailHabitId(null)}
          onEdit={() => {
            const h = state.habits.find((x) => x.id === detailHabitId) ?? null;
            setEditingHabit(h);
            setFormOpen(true);
          }}
        />
      )}
      {formOpen && (
        <HabitFormModal
          editingHabit={editingHabit}
          onClose={() => {
            setFormOpen(false);
            setEditingHabit(null);
          }}
        />
      )}
      {showOnboarding && (
        <OnboardingFlow onFinish={() => setShowOnboarding(false)} />
      )}
    </>
  );

  return (
    <section
      id="live-demo"
      className="relative overflow-hidden border-t border-[#232632]/70 py-16 sm:py-24"
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -z-10 h-[520px] w-[800px] -translate-x-1/2 rounded-full bg-[#7C83FF]/10 blur-[140px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#232632] bg-[#15171E] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#10B981]">
            <Smartphone className="h-3.5 w-3.5" />
            Interactive Live Demo
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Try Daymark right in your browser
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
            Explore every screen of the mobile app inside this interactive
            smartphone simulator. Your edits save locally during your visit —
            or tap <strong className="text-white">Reset Demo</strong> anytime.
          </p>

          {/* Quick-Jump Feature Pills */}
          <div className="mt-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Quick-Jump to Any Screen
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_JUMPS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleQuickJump(item.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeJump === item.id
                      ? "border-[#7C83FF] bg-[#7C83FF] text-white shadow-md shadow-[#7C83FF]/25"
                      : "border-[#232632] bg-[#15171E] text-[#9CA3AF] hover:border-[#7C83FF]/40 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Toggle, Reset Demo & CTA */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="inline-flex items-center gap-2 rounded-full border border-[#232632] bg-[#15171E] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#7C83FF]/50"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#F59E0B]" /> Light Mode
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#7C83FF]" /> Dark Mode
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setWidgetsMode((w) => !w)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold ${
                widgetsMode
                  ? "border-[#10B981] bg-[#10B981]/15 text-[#10B981]"
                  : "border-[#232632] bg-[#15171E] text-white hover:border-[#7C83FF]/50"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {widgetsMode ? "Back to App" : "Home Screen Widgets"}
            </button>

            <button
              type="button"
              onClick={() => {
                resetDemo();
                handleQuickJump("today");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#232632] bg-[#15171E] px-4 py-2.5 text-xs font-semibold text-[#9CA3AF] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/#pre-register"
              className="inline-flex items-center gap-2 rounded-full bg-[#7C83FF] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-[#7C83FF]/25 hover:bg-[#6B73FF]"
            >
              <Smartphone className="h-4 w-4" />
              Google Play (Coming Soon · 50% Off)
            </Link>
            <Link
              href="/demo"
              className="text-xs font-semibold text-[#9CA3AF] underline underline-offset-4 hover:text-white"
            >
              Open Fullscreen /demo Page
            </Link>
          </div>
        </div>

        {/* Right Realistic Phone Frame */}
        <div className="lg:col-span-6">
          <PhoneFrame
            theme={state.theme}
            isHomeScreen={widgetsMode}
            bottomNav={bottomNav}
            overlay={overlay}
          >
            {widgetsMode ? (
              <HomeScreenWidgets onExitWidgets={() => setWidgetsMode(false)} />
            ) : (
              <>
                {activeTab === "Today" && (
                  <TodayScreen onOpenHabit={(id) => setDetailHabitId(id)} />
                )}
                {activeTab === "Habits" && (
                  <HabitsScreen
                    onOpenHabit={(id) => setDetailHabitId(id)}
                    onOpenCreate={() => {
                      setEditingHabit(null);
                      setFormOpen(true);
                    }}
                  />
                )}
                {activeTab === "Timer" && <FocusTimerScreen />}
                {activeTab === "Insights" && <InsightsScreen />}
                {activeTab === "Calendar" && <CalendarScreen />}
                {activeTab === "Profile" && (
                  <ProfileScreen
                    activeModal={profileModal}
                    setActiveModal={setProfileModal}
                    onShowOnboarding={() => setShowOnboarding(true)}
                    onOpenWidgetsPreview={() => setWidgetsMode(true)}
                  />
                )}
              </>
            )}
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}

export function DaymarkMobileDemo() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-sm text-[#9CA3AF]">
          Loading interactive Daymark demo...
        </div>
      }
    >
      <DemoProvider>
        <DemoWorkspace />
      </DemoProvider>
    </Suspense>
  );
}
