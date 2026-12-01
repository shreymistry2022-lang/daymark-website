import React from "react";

interface DaymarkLogoProps {
  className?: string;
  size?: number;
}

export function DaymarkLogo({ className = "", size = 32 }: DaymarkLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#15171E" />
      <rect
        x="0.5"
        y="0.5"
        width="35"
        height="35"
        rx="9.5"
        stroke="#232632"
      />
      {/* 2x2 Habit Heatmap Grid Mark */}
      <rect x="7" y="7" width="9" height="9" rx="2.5" fill="#7C83FF" fillOpacity="0.35" />
      <rect x="20" y="7" width="9" height="9" rx="2.5" fill="#7C83FF" fillOpacity="0.7" />
      <rect x="7" y="20" width="9" height="9" rx="2.5" fill="#7C83FF" />
      <rect x="20" y="20" width="9" height="9" rx="2.5" fill="#10B981" />
    </svg>
  );
}
