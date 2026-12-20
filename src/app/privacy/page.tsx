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
    <div className="flex min-h-screen flex-col bg-[#F6F6F3] text-[#141413]">
      <Navbar />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5E5E5A] transition-colors hover:text-[#141413]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-6 rounded-[28px] border border-[#E4E4DF] bg-white p-7 shadow-xs sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-[#FAFAF8] px-3.5 py-1.5 text-xs font-semibold text-[#143D2B]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Privacy-First · Local-First
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-[#5E5E5A]">
              Effective Date: December 1, 2026 · App Package:{" "}
              <code className="font-mono text-[#141413]">
                com.daymark.habittracker.app
              </code>
            </p>

            <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#5E5E5A] [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[#141413] [&_code]:font-mono [&_code]:text-[#141413]">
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
                  information, or upload your personal habit titles, notes, or
                  journal entries to any Daymark-owned servers. We have no access
                  to your personal habit content or daily reflections.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  3. Anonymous App Usage Analytics
                </h2>
                <p className="mt-2">
                  To understand app performance and improve Daymark, the app
                  records anonymous usage events (such as app opens, session
                  duration, and anonymized habit check-in counts) linked only to
                  a random device identifier. We never collect or upload your
                  habit names, descriptions, journal notes, or personal
                  identity.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  4. Optional Google Drive Daily Backup &amp; Limited Use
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
                <p className="mt-2">
                  Daymark&apos;s use and transfer of information received from
                  Google APIs adheres to the{" "}
                  <a
                    href="https://developers.google.com/terms/api-services-user-data-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7C83FF] underline underline-offset-2 hover:text-white"
                  >
                    Google API Services User Data Policy
                  </a>
                  , including the Limited Use requirements.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  5. Device Permissions &amp; Notifications
                </h2>
                <p className="mt-2">
                  Daymark may request notification and alarm/reminder
                  permissions solely to deliver on-device habit reminders,
                  routine alerts, and focus timer notifications. These
                  permissions are processed locally on your device and are not
                  used for tracking.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  6. Manual Export &amp; Data Deletion
                </h2>
                <p className="mt-2">
                  You can export your complete data anytime in JSON or CSV
                  format directly from the app. Because your data lives on your
                  device (and optionally in your private Google Drive{" "}
                  <code className="font-mono text-white/80">appDataFolder</code>),
                  uninstalling the app or clearing app storage permanently
                  removes local data. To delete cloud backups, revoke Daymark&apos;s
                  access or clear app data in your Google Drive settings.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  7. Subscriptions &amp; Payments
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
                  8. Children&apos;s Privacy
                </h2>
                <p className="mt-2">
                  Daymark is not directed to children under the age of 13, and
                  we do not knowingly collect personal information from
                  children.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  9. Updates to This Policy
                </h2>
                <p className="mt-2">
                  We may update this Privacy Policy as Daymark evolves. Any
                  changes will be reflected on this page with an updated
                  effective date.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  10. Contact Us
                </h2>
                <p className="mt-2">
                  If you have any questions about this Privacy Policy or your
                  data, please contact us at{" "}
                  <a
                    href="mailto:support.shrey@gmail.com"
                    className="font-medium text-[#7C83FF] underline underline-offset-2 hover:text-white"
                  >
                    support.shrey@gmail.com
                  </a>
                  .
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
