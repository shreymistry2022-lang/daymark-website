import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — Daymark",
  description:
    "Terms of Service for Daymark, including Free Forever tier, Daymark Pro subscriptions, Lifetime access, and local data ownership.",
};

export default function TermsOfServicePage() {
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
              <FileText className="h-3.5 w-3.5" />
              Terms &amp; Conditions
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-sm text-[#5E5E5A]">
              Effective Date: December 1, 2026 · App Package:{" "}
              <code className="font-mono text-[#141413]">
                com.daymark.habittracker.app
              </code>
            </p>

            <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#5E5E5A] [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[#141413]">
              <section>
                <h2 className="text-lg font-semibold text-white">
                  1. Acceptance of Terms
                </h2>
                <p className="mt-2">
                  By downloading or using Daymark, you agree to these Terms of
                  Service. If you do not agree with any part of these terms,
                  please discontinue using the application.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  2. Free Forever &amp; Daymark Pro
                </h2>
                <p className="mt-2">
                  Daymark offers a Free Forever tier (up to 4 active habits,
                  1-tap check-ins, Today views, basic heatmaps, Google Drive
                  backup, and JSON/CSV export) as well as optional Daymark Pro
                  upgrades: Monthly ($2.99/month), Annual ($14.99/year with a
                  7-day free trial), and Lifetime ($24.99 one-time payment).
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  3. Billing, Trials &amp; Cancellations
                </h2>
                <p className="mt-2">
                  All subscriptions and Lifetime purchases are billed and
                  managed directly through your Google Play or Apple App Store
                  account. Subscriptions automatically renew unless canceled at
                  least 24 hours before the end of the current billing period
                  via your store account settings. Refund requests are governed
                  by Google Play or Apple App Store refund policies.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  4. Your Data &amp; Backups
                </h2>
                <p className="mt-2">
                  You retain 100% ownership of all habit records, notes, and
                  exports created in Daymark. Because Daymark is local-first,
                  you are responsible for maintaining backups (such as enabling
                  Google Drive Daily Backup or exporting JSON/CSV files) before
                  resetting or changing devices.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  5. Acceptable Use &amp; Disclaimers
                </h2>
                <p className="mt-2">
                  Daymark is a personal productivity and habit-tracking tool and
                  does not provide medical, psychological, or professional
                  health advice. The app is provided &ldquo;as is&rdquo; without
                  warranties of any kind, to the fullest extent permitted by law.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  6. Changes to Terms
                </h2>
                <p className="mt-2">
                  We may update these Terms of Service from time to time.
                  Continued use of Daymark after updates constitutes acceptance
                  of the revised terms.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-white">
                  7. Contact Us
                </h2>
                <p className="mt-2">
                  If you have any questions about these Terms of Service, please
                  contact us at{" "}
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
