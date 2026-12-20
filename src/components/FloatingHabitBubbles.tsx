"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, GripHorizontal } from "lucide-react";

interface HabitBubble {
  id: string;
  label: string;
  color: string;
  yOffset: number;
  rotate: number;
  duration: number;
  delay: number;
}

const HABIT_BUBBLES: HabitBubble[] = [
  { id: "b1", label: "Deep Work 90m", color: "#7C83FF", yOffset: -10, rotate: -2, duration: 4.2, delay: 0 },
  { id: "b2", label: "Read 20 Pages", color: "#10B981", yOffset: 12, rotate: 1.5, duration: 4.8, delay: 0.3 },
  { id: "b3", label: "Drink 2.5L Water", color: "#06B6D4", yOffset: -6, rotate: -1, duration: 3.9, delay: 0.6 },
  { id: "b4", label: "No Added Sugar", color: "#F59E0B", yOffset: 14, rotate: 2, duration: 5.1, delay: 0.2 },
  { id: "b5", label: "Strength Training", color: "#EC4899", yOffset: -12, rotate: -1.5, duration: 4.5, delay: 0.5 },
  { id: "b6", label: "10m Mindfulness", color: "#3B82F6", yOffset: 8, rotate: 1, duration: 4.0, delay: 0.8 },
  { id: "b7", label: "Sleep 8 Hours", color: "#7C83FF", yOffset: -8, rotate: 2, duration: 4.7, delay: 0.1 },
  { id: "b8", label: "Morning Walk", color: "#10B981", yOffset: 10, rotate: -2, duration: 4.3, delay: 0.4 },
  { id: "b9", label: "No Doomscrolling", color: "#F59E0B", yOffset: -14, rotate: 1.5, duration: 5.0, delay: 0.7 },
  { id: "b10", label: "Daily Journal", color: "#EC4899", yOffset: 6, rotate: -1, duration: 4.1, delay: 0.2 },
  { id: "b11", label: "Zero Late Caffeine", color: "#06B6D4", yOffset: -9, rotate: 1.5, duration: 4.6, delay: 0.5 },
  { id: "b12", label: "Code & Ship", color: "#3B82F6", yOffset: 11, rotate: -1.5, duration: 4.4, delay: 0.9 },
];

export function FloatingHabitBubbles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggedRef = useRef(false);
  const [checkedIds, setCheckedIds] = useState<string[]>([
    "b1",
    "b2",
    "b5",
  ]);

  const toggleBubble = (id: string) => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="relative overflow-hidden border-t border-[#232632]/70 py-20 sm:py-28">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 -z-10 h-72 w-96 -translate-y-1/2 rounded-full bg-[#7C83FF]/8 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7C83FF]">
              Track Any Habit
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Every daily action, organized without clutter.
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232632] bg-[#15171E] px-3.5 py-1.5 text-xs font-medium text-[#9CA3AF]">
            <GripHorizontal className="h-3.5 w-3.5 text-[#7C83FF]" />
            Drag bubbles to move · Tap to check in
          </span>
        </div>

        {/* Scattered Draggable Floating Bubbles + Right Editorial Callout */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div
            ref={containerRef}
            className="flex min-h-[240px] flex-wrap items-center justify-center gap-3.5 rounded-[28px] border border-[#232632]/60 bg-[#15171E]/35 p-6 sm:gap-4 lg:col-span-8 lg:justify-start"
          >
            {HABIT_BUBBLES.map((bubble) => {
              const isChecked = checkedIds.includes(bubble.id);
              return (
                <motion.button
                  key={bubble.id}
                  type="button"
                  drag
                  dragConstraints={containerRef}
                  dragElastic={0.18}
                  dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
                  onDragStart={() => {
                    draggedRef.current = true;
                  }}
                  onDragEnd={() => {
                    setTimeout(() => {
                      draggedRef.current = false;
                    }, 80);
                  }}
                  onClick={() => toggleBubble(bubble.id)}
                  initial={{ y: bubble.yOffset, rotate: bubble.rotate }}
                  animate={{
                    y: [bubble.yOffset, bubble.yOffset - 8, bubble.yOffset],
                  }}
                  transition={{
                    duration: bubble.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: bubble.delay,
                  }}
                  whileHover={{ scale: 1.06, rotate: 0 }}
                  whileDrag={{ scale: 1.12, zIndex: 30 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex cursor-grab touch-none items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium select-none transition-colors active:cursor-grabbing"
                  style={{
                    backgroundColor: isChecked
                      ? `${bubble.color}20`
                      : "#15171E",
                    borderColor: isChecked ? bubble.color : "#232632",
                    color: isChecked ? "#FFFFFF" : "#9CA3AF",
                  }}
                >
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded-full border transition-colors"
                    style={{
                      backgroundColor: isChecked ? bubble.color : "transparent",
                      borderColor: isChecked ? bubble.color : "#34384A",
                    }}
                  >
                    {isChecked && <Check className="h-2.5 w-2.5 text-white" />}
                  </span>
                  <span>{bubble.label}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="border-l border-[#232632] pl-6 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              Build positive routines, quit bad habits, or log quick focus
              sessions. Drag bubbles around or tap any habit to check in — no
              complex setup, no account required.
            </p>
            <p className="mt-3 text-xs font-medium text-[#10B981]">
              {checkedIds.length} of {HABIT_BUBBLES.length} sample habits
              checked in
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
