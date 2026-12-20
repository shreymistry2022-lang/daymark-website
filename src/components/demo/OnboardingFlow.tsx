"use client";

import React, { useState } from "react";
import { Check, ChevronRight, Sparkles } from "lucide-react";
import { DaymarkLogo } from "../DaymarkLogo";

const GOALS = [
  "Build daily consistency",
  "Stay focused with deep work",
  "Break bad habits",
  "Track routines & milestones",
];

const STARTER_HABITS = [
  "Morning Hydration",
  "Read 20 Pages",
  "25m Focus Sprint",
  "10m Mindfulness",
  "Evening Stretch",
];

export function OnboardingFlow({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([
    "Build daily consistency",
  ]);
  const [selectedStarters, setSelectedStarters] = useState<string[]>([
    "Morning Hydration",
    "Read 20 Pages",
  ]);
  const [wakeTime, setWakeTime] = useState("07:00");
  const [sleepTime, setSleepTime] = useState("22:30");

  const toggleItem = (
    list: string[],
    setList: (v: string[]) => void,
    item: string
  ) => {
    setList(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    );
  };

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-between bg-[#0D0E12] p-5 text-white">
      {/* Progress Dots */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-[11px] font-semibold text-[#9CA3AF]">
          Step {step} of 5
        </span>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <span
              key={s}
              className={`h-1.5 rounded-full transition-all ${
                s === step ? "w-6 bg-[#7C83FF]" : "w-2 bg-[#232632]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="my-auto py-4">
        {step === 1 && (
          <div className="text-center">
            <DaymarkLogo size={64} className="mx-auto" />
            <h3 className="mt-5 text-2xl font-bold">Welcome to Daymark</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
              Privacy-first habit tracking with zero sign-up. Everything stays
              on your device with optional private Google Drive backups.
            </p>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-lg font-bold">What&apos;s your main focus?</h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Pick what matters most to you right now:
            </p>
            <div className="mt-4 space-y-2">
              {GOALS.map((g) => {
                const active = selectedGoals.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() =>
                      toggleItem(selectedGoals, setSelectedGoals, g)
                    }
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left text-xs font-semibold ${
                      active
                        ? "border-[#7C83FF] bg-[#7C83FF]/15 text-white"
                        : "border-[#232632] bg-[#15171E] text-[#9CA3AF]"
                    }`}
                  >
                    <span>{g}</span>
                    {active && <Check className="h-4 w-4 text-[#7C83FF]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-lg font-bold">Pick Starter Habits</h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Free Forever supports up to 4 active habits (Pro unlocks
              unlimited).
            </p>
            <div className="mt-4 space-y-2">
              {STARTER_HABITS.map((h) => {
                const active = selectedStarters.includes(h);
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() =>
                      toggleItem(selectedStarters, setSelectedStarters, h)
                    }
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left text-xs font-semibold ${
                      active
                        ? "border-[#10B981] bg-[#10B981]/15 text-white"
                        : "border-[#232632] bg-[#15171E] text-[#9CA3AF]"
                    }`}
                  >
                    <span>{h}</span>
                    {active && <Check className="h-4 w-4 text-[#10B981]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-lg font-bold">Your Daily Rhythm</h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              We align morning &amp; evening routine reminders around your
              schedule.
            </p>
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5">
                <label className="block text-[11px] text-[#9CA3AF]">
                  Wake Up Time
                </label>
                <input
                  type="time"
                  value={wakeTime}
                  onChange={(e) => setWakeTime(e.target.value)}
                  className="mt-1 w-full bg-transparent text-base font-bold text-white focus:outline-none"
                />
              </div>
              <div className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5">
                <label className="block text-[11px] text-[#9CA3AF]">
                  Sleep Time
                </label>
                <input
                  type="time"
                  value={sleepTime}
                  onChange={(e) => setSleepTime(e.target.value)}
                  className="mt-1 w-full bg-transparent text-base font-bold text-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/20 text-[#10B981]">
              <Sparkles className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-xl font-bold">You&apos;re All Set!</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
              Your Daymark workspace is ready. Start checking in with 1 tap and
              watch your 365-day streak grow.
            </p>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="flex gap-2 pb-2">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="rounded-full border border-[#232632] bg-[#15171E] px-4 py-2.5 text-xs font-semibold text-[#9CA3AF]"
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={() => (step < 5 ? setStep((s) => s + 1) : onFinish())}
          className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#7C83FF] py-2.5 text-xs font-semibold text-white hover:bg-[#6B73FF]"
        >
          {step < 5 ? (
            <>
              Continue <ChevronRight className="h-4 w-4" />
            </>
          ) : (
            "Enter Daymark"
          )}
        </button>
      </div>
    </div>
  );
}
