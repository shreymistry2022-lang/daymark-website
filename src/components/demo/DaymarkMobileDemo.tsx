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
      className="relative overflow-hidden border-t border-[#E4E4DF] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#143D2B]">
            <Smartphone className="h-3.5 w-3.5" />
            Interactive Live Demo
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#141413] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Try Daymark right in your browser
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#5E5E5A]">
            Explore every screen of the mobile app inside this interactive
            smartphone simulator. Your edits save locally during your visit —
            or tap <strong className="text-[#141413]">Reset Demo</strong>{" "}
            anytime.
          </p>

          {/* Quick-Jump Feature Pills */}
          <div className="mt-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#5E5E5A]">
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
                      ? "border-[#143D2B] bg-[#143D2B] text-white shadow-xs"
                      : "border-[#E4E4DF] bg-white text-[#5E5E5A] hover:border-[#143D2B]/40 hover:text-[#141413]"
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
              className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#143D2B]/40"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#F59E0B]" /> Light Mode
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#143D2B]" /> Dark Mode
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setWidgetsMode((w) => !w)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold ${
                widgetsMode
                  ? "border-[#143D2B] bg-[#143D2B] text-white"
                  : "border-[#E4E4DF] bg-white text-[#141413] hover:border-[#143D2B]/40"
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
              className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#5E5E5A] hover:text-[#141413]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/#pre-register"
              className="inline-flex items-center gap-2 rounded-full bg-[#143D2B] px-5 py-3 text-xs font-semibold text-white shadow-sm hover:bg-[#1B5139]"
            >
              <Smartphone className="h-4 w-4" />
              Google Play (Coming Soon · 50% Off)
            </Link>
            <Link
              href="/demo"
              className="text-xs font-semibold text-[#5E5E5A] underline underline-offset-4 hover:text-[#141413]"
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
