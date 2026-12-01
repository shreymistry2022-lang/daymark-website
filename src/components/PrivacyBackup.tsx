"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cloud, FileDown, HardDrive, LockKeyhole, RefreshCw } from "lucide-react";

export function PrivacyBackup() {
  return (
    <section className="border-t border-[#232632]/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[26px] border border-[#232632] bg-[#15171E] p-7 sm:p-12"
        >
          {/* Subtle Ambient Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#10B981]/10 blur-[90px]"
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#232632] bg-[#0D0E12] px-3.5 py-1.5 text-xs font-semibold text-[#10B981]">
                <LockKeyhole className="h-3.5 w-3.5" />
                Zero Sign-Up · Local-First Architecture
              </div>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your habits belong to you — not our servers.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
                Daymark never forces account creation, email verification, or
                cloud lock-in. Open the app and start tracking immediately — all
                your habit data lives privately on your device.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-[#9CA3AF]">
                <span className="rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white">
                  ✓ No ads or trackers
                </span>
                <span className="rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white">
                  ✓ Works 100% offline
                </span>
                <span className="rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-white">
                  ✓ Zero server database
                </span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-[20px] border border-[#232632] bg-[#0D0E12] p-5">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#7C83FF]/15 text-[#7C83FF]">
                    <Cloud className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        Optional Google Drive Daily Backup
                      </h3>
                      <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-semibold text-[#10B981]">
                        Free Included
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                      Enable automatic daily backups into your private Google
                      Drive <code className="font-mono text-xs text-white/80">appDataFolder</code>.
                      Switching phones never means starting over.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] border border-[#232632] bg-[#0D0E12] p-5">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#06B6D4]/15 text-[#06B6D4]">
                    <FileDown className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Free JSON &amp; CSV Export / Restore
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                      Export your full habit history, streaks, and journal notes
                      in open JSON or CSV formats anytime — restore with one tap.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#232632] bg-[#0D0E12] px-4 py-3 text-xs text-[#9CA3AF]">
                <span className="inline-flex items-center gap-2">
                  <HardDrive className="h-4 w-4 text-[#10B981]" />
                  Last Local Snapshot: <strong className="text-white">Today, 09:00 AM</strong>
                </span>
                <span className="inline-flex items-center gap-1 text-[#7C83FF]">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Auto-Sync Ready
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
