import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DaymarkMobileDemo } from "@/components/demo/DaymarkMobileDemo";

export const metadata: Metadata = {
  title: "Interactive Live Demo — Daymark Habit Tracker",
  description:
    "Try the full Daymark mobile habit tracker app right in your browser: 1-tap check-ins, 365-day heatmaps, home screen widgets, focus timer, routines, goals, and notes.",
};

export default function DemoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F6F3] text-[#141413]">
      <Navbar />
      <main className="flex-1">
        <DaymarkMobileDemo />
      </main>
      <Footer />
    </div>
  );
}
