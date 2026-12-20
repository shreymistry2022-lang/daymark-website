"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Archive,
  ArrowLeft,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Flame,
  Pause,
  Pencil,
  Plus,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import { useDemo } from "./DemoContext";
import {
  calculate30DayRate,
  calculateStreak,
  formatDateKey,
  getOffsetDateKey,
  getTodayKey,
} from "./demoSeed";
import { HabitIcon } from "./HabitIcon";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function HabitDetailModal({
  habitId,
  onClose,
  onEdit,
}: {
  habitId: string;
  onClose: () => void;
  onEdit: () => void;
}) {
  const {
    state,
    toggleHabitDate,
    saveNote,
    deleteNote,
    pauseHabit,
    toggleArchiveHabit,
    deleteHabit,
  } = useDemo();

  const habit = state.habits.find((h) => h.id === habitId);
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [showMonthPicker, setShowMonthPicker] = useState(false);

  // Sub-views & sheets
  const [showAllNotes, setShowAllNotes] = useState(false);
  const [noteSheetOpen, setNoteSheetOpen] = useState(false);
  const [noteDate, setNoteDate] = useState(getTodayKey());
  const [noteText, setNoteText] = useState("");
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  const [showPauseModal, setShowPauseModal] = useState(false);
  const [pauseEndDate, setPauseEndDate] = useState(getOffsetDateKey(-7));
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!habit) return null;

  const streak = calculateStreak(habit);
  const rate30 = calculate30DayRate(habit);
  const habitNotes = state.notes
    .filter((n) => n.habitId === habit.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const openNoteSheetForDate = (dateStr: string) => {
    const existing = habitNotes.find((n) => n.date === dateStr);
    setNoteDate(dateStr);
    setNoteText(existing?.text ?? "");
    setEditingNoteId(existing?.id ?? null);
    setNoteSheetOpen(true);
  };

  // Monthly Calendar Calculations
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="absolute inset-0 z-30 flex flex-col bg-[#0D0E12] text-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#232632] px-4 py-3">
        <button
          type="button"
          onClick={() => (showAllNotes ? setShowAllNotes(false) : onClose())}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9CA3AF] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {showAllNotes ? "Back to Detail" : "Back"}
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onEdit}
            className="rounded-lg border border-[#232632] bg-[#15171E] p-1.5 text-[#9CA3AF] hover:text-white"
            title="Edit habit"
          >
            <Edit3 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowPauseModal(true)}
            className="rounded-lg border border-[#232632] bg-[#15171E] p-1.5 text-[#9CA3AF] hover:text-white"
            title="Pause habit"
          >
            <Pause className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              toggleArchiveHabit(habit.id);
              onClose();
            }}
            className="rounded-lg border border-[#232632] bg-[#15171E] p-1.5 text-[#9CA3AF] hover:text-white"
            title={habit.archived ? "Restore" : "Archive"}
          >
            <Archive className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="rounded-lg border border-[#232632] bg-[#15171E] p-1.5 text-red-400 hover:bg-red-500/15"
            title="Delete habit"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="scrollbar-subtle flex-1 space-y-4 overflow-y-auto p-4">
        {/* Title & Pills */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: `${habit.color}25`,
              color: habit.color,
            }}
          >
            <HabitIcon name={habit.icon} className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold">{habit.name}</h3>
            <div className="mt-1 flex flex-wrap gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#15171E] px-2.5 py-0.5 font-semibold text-[#F59E0B]">
                <Flame className="h-3 w-3" /> {streak}d streak
              </span>
              <span className="rounded-full bg-[#15171E] px-2.5 py-0.5 font-semibold text-[#10B981]">
                {rate30}% (30 days)
              </span>
            </div>
          </div>
        </div>

        {/* 365-Day Scrollable Heatmap */}
        <div className="rounded-[20px] border border-[#232632] bg-[#15171E] p-3.5">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
            365-Day Activity Heatmap
          </p>
          <div className="scrollbar-subtle overflow-x-auto pb-1">
            <div
              className="inline-grid grid-flow-col grid-rows-7 gap-[3px]"
              style={{ gridTemplateColumns: "repeat(52, 8px)" }}
            >
              {Array.from({ length: 52 * 7 }, (_, i) => {
                const daysAgo = 52 * 7 - 1 - i;
                const key = getOffsetDateKey(daysAgo);
                const done = Boolean(habit.completions[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleHabitDate(habit.id, key)}
                    title={`${key}: ${done ? "Done" : "Missed"}`}
                    className="h-[8px] w-[8px] rounded-[2px]"
                    style={{
                      backgroundColor: done ? habit.color : "#232632",
                      opacity: done ? 1 : 0.65,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {showAllNotes ? (
          /* ALL NOTES SCREEN */
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold">
                All Notes ({habitNotes.length})
              </h4>
              <button
                type="button"
                onClick={() => openNoteSheetForDate(getTodayKey())}
                className="inline-flex items-center gap-1 rounded-full bg-[#7C83FF] px-3 py-1 text-xs font-semibold text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Add Note
              </button>
            </div>
            {habitNotes.length === 0 ? (
              <p className="rounded-2xl border border-[#232632] bg-[#15171E] p-4 text-center text-xs text-[#9CA3AF]">
                No notes yet for this habit.
              </p>
            ) : (
              habitNotes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-2xl border border-[#232632] bg-[#15171E] p-3.5"
                >
                  <div className="mb-1 flex items-center justify-between text-[11px] text-[#9CA3AF]">
                    <span className="font-mono text-white">{n.date}</span>
                    <button
                      type="button"
                      onClick={() => openNoteSheetForDate(n.date)}
                      className="inline-flex items-center gap-1 text-[#7C83FF] hover:underline"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-[#9CA3AF]">
                    {n.text}
                  </p>
                </div>
              ))
            )}
          </div>
        ) : (
          <>
            {/* Interactive Monthly Calendar */}
            <div className="rounded-[20px] border border-[#232632] bg-[#15171E] p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (viewMonth === 0) {
                        setViewMonth(11);
                        setViewYear((y) => y - 1);
                      } else {
                        setViewMonth((m) => m - 1);
                      }
                    }}
                    className="rounded-lg p-1 text-[#9CA3AF] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMonthPicker((s) => !s)}
                    className="rounded-lg px-2 py-0.5 text-xs font-bold hover:bg-[#0D0E12]"
                  >
                    {MONTHS[viewMonth]} {viewYear}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (viewMonth === 11) {
                        setViewMonth(0);
                        setViewYear((y) => y + 1);
                      } else {
                        setViewMonth((m) => m + 1);
                      }
                    }}
                    className="rounded-lg p-1 text-[#9CA3AF] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMonth(today.getMonth());
                    setViewYear(today.getFullYear());
                  }}
                  className="rounded-lg border border-[#232632] bg-[#0D0E12] px-2.5 py-1 text-[10px] font-semibold text-[#7C83FF]"
                >
                  Today
                </button>
              </div>

              {showMonthPicker && (
                <div className="mb-3 grid grid-cols-4 gap-1.5 rounded-xl border border-[#232632] bg-[#0D0E12] p-2">
                  {MONTHS.map((m, idx) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setViewMonth(idx);
                        setShowMonthPicker(false);
                      }}
                      className={`rounded-lg py-1 text-[10px] font-semibold ${
                        viewMonth === idx
                          ? "bg-[#7C83FF] text-white"
                          : "text-[#9CA3AF]"
                      }`}
                    >
                      {m.slice(0, 3)}
                    </button>
                  ))}
                </div>
              )}

              <div className="mb-1.5 grid grid-cols-7 text-center text-[10px] text-[#9CA3AF]">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: firstDay }).map((_, idx) => (
                  <span key={`empty-${idx}`} />
                ))}
                {calendarDays.map((day) => {
                  const key = formatDateKey(
                    new Date(viewYear, viewMonth, day)
                  );
                  const done = Boolean(habit.completions[key]);
                  const hasNote = habitNotes.some((n) => n.date === key);
                  const isToday = key === getTodayKey();

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleHabitDate(habit.id, key)}
                      className={`relative flex h-8 flex-col items-center justify-center rounded-xl text-[11px] font-semibold transition-transform active:scale-90 ${
                        isToday ? "ring-1 ring-[#7C83FF]" : ""
                      }`}
                      style={{
                        backgroundColor: done ? habit.color : "#0D0E12",
                        color: done ? "#FFFFFF" : "#9CA3AF",
                      }}
                    >
                      <span>{day}</span>
                      {hasNote && (
                        <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#F59E0B]" />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-center text-[10px] text-[#9CA3AF]">
                Tap any date to toggle completion · Orange dot = has note
              </p>
            </div>

            {/* Notes Card */}
            <div className="rounded-[20px] border border-[#232632] bg-[#15171E] p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold">
                  <StickyNote className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Notes
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openNoteSheetForDate(getTodayKey())}
                    className="rounded-lg bg-[#7C83FF]/20 px-2 py-1 text-[10px] font-semibold text-[#7C83FF]"
                  >
                    + Quick Note
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAllNotes(true)}
                    className="text-[10px] font-semibold text-[#9CA3AF] hover:text-white"
                  >
                    All Notes ({habitNotes.length})
                  </button>
                </div>
              </div>
              {habitNotes[0] ? (
                <div className="rounded-xl border border-[#232632] bg-[#0D0E12] p-2.5 text-xs">
                  <p className="font-mono text-[10px] text-[#9CA3AF]">
                    {habitNotes[0].date}
                  </p>
                  <p className="mt-1 text-white/90">{habitNotes[0].text}</p>
                </div>
              ) : (
                <p className="text-xs text-[#9CA3AF]">
                  Tap + Quick Note to add a reflection for any date.
                </p>
              )}
            </div>
          </>
        )}
      </div>

      {/* Quick Note Bottom Sheet with Calendar Date Picker */}
      {noteSheetOpen && (
        <div className="absolute inset-0 z-40 flex items-end bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full rounded-t-[26px] border-t border-[#232632] bg-[#15171E] p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-bold">Habit Note</h4>
              <button
                type="button"
                onClick={() => setNoteSheetOpen(false)}
                className="rounded-full bg-[#0D0E12] p-1 text-[#9CA3AF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2">
              <CalendarIcon className="h-4 w-4 text-[#7C83FF]" />
              <input
                type="date"
                value={noteDate}
                onChange={(e) => {
                  const d = e.target.value;
                  setNoteDate(d);
                  const found = habitNotes.find((n) => n.date === d);
                  setNoteText(found?.text ?? "");
                  setEditingNoteId(found?.id ?? null);
                }}
                className="w-full bg-transparent text-xs text-white focus:outline-none"
              />
            </div>
            <textarea
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write your note for this date..."
              className="w-full resize-none rounded-xl border border-[#232632] bg-[#0D0E12] p-3 text-xs text-white focus:border-[#7C83FF] focus:outline-none"
            />
            <div className="mt-3 flex gap-2">
              {editingNoteId && (
                <button
                  type="button"
                  onClick={() => {
                    deleteNote(editingNoteId);
                    setNoteSheetOpen(false);
                  }}
                  className="rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300"
                >
                  Delete
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (noteText.trim()) {
                    saveNote(habit.id, noteDate, noteText);
                  }
                  setNoteSheetOpen(false);
                }}
                className="flex-1 rounded-full bg-[#7C83FF] py-2 text-xs font-semibold text-white"
              >
                Save Note
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Pause Modal */}
      {showPauseModal && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 p-5">
          <div className="w-full rounded-[24px] border border-[#232632] bg-[#15171E] p-5">
            <h4 className="text-base font-bold">Pause Habit</h4>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Freeze your streak without losing progress until:
            </p>
            <input
              type="date"
              value={pauseEndDate}
              onChange={(e) => setPauseEndDate(e.target.value)}
              className="mt-3 w-full rounded-xl border border-[#232632] bg-[#0D0E12] px-3 py-2 text-xs text-white"
            />
            <div className="mt-4 flex gap-2">
              {habit.pausedUntil && (
                <button
                  type="button"
                  onClick={() => {
                    pauseHabit(habit.id, null);
                    setShowPauseModal(false);
                  }}
                  className="rounded-full bg-[#10B981] px-4 py-2 text-xs font-semibold text-white"
                >
                  Resume Now
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowPauseModal(false)}
                className="flex-1 rounded-full border border-[#232632] bg-[#0D0E12] py-2 text-xs font-semibold text-[#9CA3AF]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  pauseHabit(habit.id, pauseEndDate);
                  setShowPauseModal(false);
                }}
                className="flex-1 rounded-full bg-[#F59E0B] py-2 text-xs font-semibold text-black"
              >
                Pause
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Dark Confirmation Dialog for Delete */}
      {confirmDelete && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 p-5">
          <div className="w-full rounded-[24px] border border-[#232632] bg-[#15171E] p-5 text-center">
            <Trash2 className="mx-auto h-7 w-7 text-red-400" />
            <h4 className="mt-2 text-base font-bold">Delete Habit?</h4>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              This will remove &ldquo;{habit.name}&rdquo; and its notes from
              this demo.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="flex-1 rounded-full border border-[#232632] bg-[#0D0E12] py-2 text-xs font-semibold text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteHabit(habit.id);
                  onClose();
                }}
                className="flex-1 rounded-full bg-red-500 py-2 text-xs font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
