"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  CheckCircle2,
  Gift,
  Mail,
  MessageSquareHeart,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

const TESTER_RULES = [
  {
    icon: CalendarCheck,
    title: "14 Continuous Days (No Gaps)",
    description:
      "Open and actively use Daymark every single day for 14 consecutive days without skipping a day.",
  },
  {
    icon: Sparkles,
    title: "Daily Habit Activity",
    description:
      "Log at least 1 habit check-in or focus session each day so your continuous 14-day test streak can be verified.",
  },
  {
    icon: MessageSquareHeart,
    title: "Genuine, Constructive Feedback",
    description:
      "Share honest feedback on bugs, UI/UX polish, or feature ideas before the 14-day window ends.",
  },
  {
    icon: Mail,
    title: "Use Your Store Account Email",
    description:
      "Apply with the exact Gmail (Google Play) or Apple ID email you use on your phone so we can grant Lifetime Pro.",
  },
  {
    icon: ShieldAlert,
    title: "One Entry Per Tester",
    description:
      "Duplicate applications, missed days during the 14-day streak, or low-effort/spam feedback will not qualify.",
  },
];

export function BetaTesterProgram() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<"android" | "ios">("android");
  const [deviceModel, setDeviceModel] = useState("");
  const [habitGoal, setHabitGoal] = useState("");
  const [agreedToRules, setAgreedToRules] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/beta-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          platform,
          deviceModel,
          habitGoal,
          agreedToRules,
        }),
      });

      const data = (await res.json()) as { error?: string; ok?: boolean };
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:support.shrey@gmail.com?subject=${encodeURIComponent(
    "Daymark 14-Day Beta Application"
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nStore Email: ${email}\nPlatform: ${platform}\nDevice: ${deviceModel}\nHabits I want to track: ${habitGoal}\n\nI agree to use Daymark continuously for 14 days without any gap and provide genuine feedback.`
  )}`;

  return (
    <section
      id="beta-program"
      className="border-t border-[#232632]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232632] bg-[#15171E] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#10B981]">
            <Gift className="h-3.5 w-3.5" />
            14-Day Closed Beta · Free Lifetime Pro Subscription
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pre-Apply, Test for 14 Days, Get a Free Lifetime Pro Subscription.
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF]">
            Help us polish Daymark before public launch. Complete a continuous
            14-day test streak without any gap and share genuine feedback to
            unlock a <strong className="text-white">Free Lifetime Pro Subscription of the app</strong> ($24.99 value).
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Official Rules */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="rounded-[24px] border border-[#232632] bg-[#15171E] p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-xl font-bold text-white">
              Official Beta Tester Rules
            </h3>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              Please read carefully before applying. All 5 requirements must be
              met to receive your free Lifetime Pro unlock:
            </p>

            <div className="mt-6 space-y-4">
              {TESTER_RULES.map((rule, idx) => {
                const Icon = rule.icon;
                return (
                  <div
                    key={rule.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#232632]/80 bg-[#0D0E12] p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7C83FF]/15 text-[#7C83FF]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {idx + 1}. {rule.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                        {rule.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Pre-Apply Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-[24px] border border-[#232632] bg-[#15171E] p-6 sm:p-8 lg:col-span-6"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981]/15 text-[#10B981]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-white">
                  You&apos;re on the Beta List!
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
                  We received your application for{" "}
                  <span className="font-medium text-white">{email}</span>.
                  Watch your inbox for your closed-testing invite link.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7C83FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6B73FF]"
                  >
                    <Mail className="h-4 w-4" />
                    Confirm via Email Too
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setEmail("");
                      setDeviceModel("");
                      setHabitGoal("");
                      setAgreedToRules(false);
                    }}
                    className="rounded-full border border-[#232632] bg-[#0D0E12] px-5 py-2.5 text-sm font-semibold text-[#9CA3AF] hover:text-white"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Pre-Apply for 14-Day Beta Access
                  </h3>
                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    Takes 30 seconds · Invites sent in batches
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="beta-name"
                    className="mb-1.5 block text-xs font-semibold text-white"
                  >
                    Full Name
                  </label>
                  <input
                    id="beta-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3.5 py-2.5 text-sm text-white placeholder-[#9CA3AF]/50 focus:border-[#7C83FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="beta-email"
                    className="mb-1.5 block text-xs font-semibold text-white"
                  >
                    Google Play (Gmail) or App Store Email
                  </label>
                  <input
                    id="beta-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3.5 py-2.5 text-sm text-white placeholder-[#9CA3AF]/50 focus:border-[#7C83FF] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <span className="mb-1.5 block text-xs font-semibold text-white">
                      Platform
                    </span>
                    <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#232632] bg-[#0D0E12] p-1">
                      <button
                        type="button"
                        onClick={() => setPlatform("android")}
                        className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                          platform === "android"
                            ? "bg-[#7C83FF] text-white"
                            : "text-[#9CA3AF] hover:text-white"
                        }`}
                      >
                        Android
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlatform("ios")}
                        className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                          platform === "ios"
                            ? "bg-[#7C83FF] text-white"
                            : "text-[#9CA3AF] hover:text-white"
                        }`}
                      >
                        iOS
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="beta-device"
                      className="mb-1.5 block text-xs font-semibold text-white"
                    >
                      Phone Model
                    </label>
                    <input
                      id="beta-device"
                      type="text"
                      required
                      value={deviceModel}
                      onChange={(e) => setDeviceModel(e.target.value)}
                      placeholder="Pixel 8 / Galaxy S24"
                      className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3.5 py-2.5 text-sm text-white placeholder-[#9CA3AF]/50 focus:border-[#7C83FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="beta-goal"
                    className="mb-1.5 block text-xs font-semibold text-white"
                  >
                    What habits do you plan to track? (Optional)
                  </label>
                  <textarea
                    id="beta-goal"
                    rows={2}
                    value={habitGoal}
                    onChange={(e) => setHabitGoal(e.target.value)}
                    placeholder="Reading 20 pages, Deep work focus timer, Morning routine..."
                    className="w-full resize-none rounded-xl border border-[#232632] bg-[#0D0E12] px-3.5 py-2.5 text-sm text-white placeholder-[#9CA3AF]/50 focus:border-[#7C83FF] focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#232632] bg-[#0D0E12] p-3 text-xs leading-relaxed text-[#9CA3AF]">
                  <input
                    type="checkbox"
                    checked={agreedToRules}
                    onChange={(e) => setAgreedToRules(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#7C83FF]"
                  />
                  <span>
                    I agree to use Daymark{" "}
                    <strong className="text-white">
                      continuously for 14 days without any gap
                    </strong>{" "}
                    and submit{" "}
                    <strong className="text-white">genuine feedback</strong> to
                    earn a{" "}
                    <strong className="text-[#10B981]">
                      Free Lifetime Pro Subscription of the app
                    </strong>
                    .
                  </span>
                </label>

                {error && (
                  <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#7C83FF] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C83FF]/25 transition-all hover:bg-[#6B73FF] disabled:opacity-60 active:scale-[0.98]"
                >
                  {submitting
                    ? "Submitting Application..."
                    : "Pre-Apply for 14-Day Beta"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
