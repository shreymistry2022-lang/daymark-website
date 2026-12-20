"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BellRing,
  CheckCircle2,
  Mail,
  Percent,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const PRE_REGISTER_PERKS = [
  {
    icon: Percent,
    title: "Exclusive 50% Off Launch Discount",
    description:
      "Pre-register today to lock in 50% off Daymark Pro when the app officially launches.",
  },
  {
    icon: BellRing,
    title: "Day-One Launch Notification",
    description:
      "Get notified the moment Daymark goes live on Google Play and the Apple App Store.",
  },
  {
    icon: Mail,
    title: "Delivered to Your Store Email",
    description:
      "Use your Google Play (Gmail) or App Store email so we can send your 50% off launch link directly.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Spam, One-Time Offer",
    description:
      "We respect your privacy — no marketing spam, just your launch invite and 50% discount.",
  },
];

export function PreRegistration() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<"android" | "ios">("android");
  const [habitGoal, setHabitGoal] = useState("");
  const [agreedToNotify, setAgreedToNotify] = useState(true);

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
          deviceModel: "Pre-Registration (50% Off)",
          habitGoal,
          agreedToRules: agreedToNotify,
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
    "Daymark Pre-Registration (50% Off Launch Offer)"
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nStore Email: ${email}\nPlatform: ${platform}\nHabits I plan to track: ${habitGoal}\n\nPlease notify me at launch with my 50% off Daymark Pro offer.`
  )}`;

  return (
    <section
      id="pre-register"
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
            <Sparkles className="h-3.5 w-3.5" />
            Early Access · 50% Off After Launch
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pre-Register Now &amp; Get 50% Off After Launch.
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF]">
            Reserve your spot before public launch. Every pre-registered user
            gets an exclusive{" "}
            <strong className="text-white">50% off Daymark Pro</strong> launch
            offer straight to their inbox.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Pre-Registration Perks */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="rounded-[24px] border border-[#232632] bg-[#15171E] p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-xl font-bold text-white">
              Why Pre-Register Early?
            </h3>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              Join early supporters before Daymark launches on Google Play and
              the App Store:
            </p>

            <div className="mt-6 space-y-4">
              {PRE_REGISTER_PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#232632]/80 bg-[#0D0E12] p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7C83FF]/15 text-[#7C83FF]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {perk.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                        {perk.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Pre-Registration Form */}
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
                  You&apos;re Pre-Registered!
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
                  We&apos;ve reserved your{" "}
                  <strong className="text-[#10B981]">50% off launch offer</strong>{" "}
                  for <span className="font-medium text-white">{email}</span>.
                  We&apos;ll notify you the day Daymark launches.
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
                      setHabitGoal("");
                      setAgreedToNotify(true);
                    }}
                    className="rounded-full border border-[#232632] bg-[#0D0E12] px-5 py-2.5 text-sm font-semibold text-[#9CA3AF] hover:text-white"
                  >
                    Register Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Pre-Register for 50% Off at Launch
                  </h3>
                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    Takes 15 seconds · Limited early-bird launch discount
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="prereg-name"
                    className="mb-1.5 block text-xs font-semibold text-white"
                  >
                    Full Name
                  </label>
                  <input
                    id="prereg-name"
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
                    htmlFor="prereg-email"
                    className="mb-1.5 block text-xs font-semibold text-white"
                  >
                    Email Address (Google Play / App Store)
                  </label>
                  <input
                    id="prereg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3.5 py-2.5 text-sm text-white placeholder-[#9CA3AF]/50 focus:border-[#7C83FF] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-white">
                    Preferred Platform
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
                      Android (Google Play)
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
                      iOS (App Store)
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prereg-goal"
                    className="mb-1.5 block text-xs font-semibold text-white"
                  >
                    What habits do you plan to track? (Optional)
                  </label>
                  <textarea
                    id="prereg-goal"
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
                    checked={agreedToNotify}
                    onChange={(e) => setAgreedToNotify(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#7C83FF]"
                  />
                  <span>
                    Notify me when Daymark launches and send my{" "}
                    <strong className="text-[#10B981]">
                      50% off Daymark Pro
                    </strong>{" "}
                    launch discount.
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
                    ? "Reserving Your Spot..."
                    : "Pre-Register for 50% Off"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
