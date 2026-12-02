import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Daymark",
  description:
    "How Daymark protects your privacy with local-first storage, zero account requirements, and optional private Google Drive backups.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0D0E12] text-white">
      <Navbar />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#9CA3AF] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-6 rounded-[24px] border border-[#232632] bg-[#15171E] p-7 sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#232632] bg-[#0D0E12] px-3.5 py-1.5 text-xs font-semibold text-[#10B981]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Privacy-First · Local-First
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Effective Date: December 1, 2026 · App Package:{" "}
              <code className="font-mono text-white/80">
                com.daymark.habittracker.app
              </code>
            </p>

            <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#9CA3AF]">
              <section>
                <h2 className="text-lg font-semibold text-white">
                  1. Zero Account &amp; Local-First Storage
                </h2>
                <p className="mt-2">
                  Daymark is designed from the ground up to work without an
                  account. You do not need to provide an email address, phone
                  number, or password to use the app. All habits, check-ins,
                  focus sessions, routines, goals, and journal entries are stored
                  locally on your device.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  2. Data We Do Not Collect
                </h2>
                <p className="mt-2">
                  Daymark does not run third-party advertising SDKs, sell your
                  information, or upload your habit history to any Daymark-owned
                  servers. We have no access to your personal habit logs or
                  daily reflections.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  3. Optional Google Drive Daily Backup
                </h2>
                <p className="mt-2">
                  If you choose to enable Google Drive Backup, Daymark requests
                  access strictly to your Google Drive{" "}
                  <code className="font-mono text-white/80">appDataFolder</code>{" "}
                  (a private, app-specific hidden folder in your own Google
                  Drive). Daymark cannot read, modify, or delete any other files
                  in your Google Drive. You can disable backup or revoke access
                  anytime in your Google Account settings.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  4. Manual Export &amp; Data Deletion
                </h2>
                <p className="mt-2">
                  You can export your complete data anytime in JSON or CSV
                  format directly from the app. Because your data lives on your
                  device (and optionally in your private Google Drive{" "}
                  <code className="font-mono text-white/80">appDataFolder</code>),
                  uninstalling the app or clearing app storage permanently
                  removes local data.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  5. Subscriptions &amp; Payments
                </h2>
                <p className="mt-2">
                  Daymark Pro purchases (Monthly, Annual, or Lifetime) are
                  processed securely by Google Play or the Apple App Store.
                  Daymark does not collect or store your credit card or billing
                  details.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  6. Updates to This Policy
                </h2>
                <p className="mt-2">
                  We may update this Privacy Policy as Daymark evolves. Any
                  changes will be reflected on this page with an updated
                  effective date.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
