"use client";

import React from "react";

interface HeatmapGridProps {
  cells: number[];
  weeks: number;
  color: string;
  cellSize?: number;
  gap?: number;
  fadeLeft?: boolean;
  interactive?: boolean;
  onToggleCell?: (index: number) => void;
  className?: string;
}

const OPACITY_LEVELS = [0.1, 0.35, 0.65, 1];

export function HeatmapGrid({
  cells,
  weeks,
  color,
  cellSize = 7,
  gap = 2.5,
  fadeLeft = true,
  interactive = false,
  onToggleCell,
  className = "",
}: HeatmapGridProps) {
  return (
    <div
      className={`inline-grid grid-flow-col grid-rows-7 ${
        fadeLeft ? "heatmap-fade-left" : ""
      } ${className}`}
      style={{
        gap: `${gap}px`,
        gridTemplateColumns: `repeat(${weeks}, ${cellSize}px)`,
      }}
      role={interactive ? "grid" : undefined}
      aria-label={interactive ? "Interactive habit heatmap" : undefined}
    >
      {cells.map((level, idx) => {
        const isFilled = level > 0;
        const opacity = OPACITY_LEVELS[Math.min(Math.max(level, 0), 3)];

        if (interactive) {
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onToggleCell?.(idx)}
              title={`Day ${idx + 1}: ${isFilled ? "Completed" : "Missed"} (Click to toggle)`}
              className="rounded-[2px] transition-transform duration-150 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-white/50"
              style={{
                width: `${cellSize}px`,
                height: `${cellSize}px`,
                backgroundColor: isFilled ? color : "#232632",
                opacity: isFilled ? opacity : 0.7,
              }}
            />
          );
        }

        return (
          <span
            key={idx}
            className="rounded-[2px] transition-colors duration-200"
            style={{
              width: `${cellSize}px`,
              height: `${cellSize}px`,
              backgroundColor: isFilled ? color : "#232632",
              opacity: isFilled ? opacity : 0.65,
            }}
          />
        );
      })}
    </div>
  );
}
