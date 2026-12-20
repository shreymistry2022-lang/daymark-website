"use client";

import React from "react";
import {
  Ban,
  BookOpen,
  Brain,
  Code,
  Droplets,
  Dumbbell,
  Heart,
  Moon,
  Sun,
  Zap,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Zap,
  BookOpen,
  Droplets,
  Dumbbell,
  Brain,
  Ban,
  Moon,
  Code,
  Heart,
  Sun,
};

export function HabitIcon({
  name,
  className = "h-4 w-4",
  style,
}: {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const Icon = ICON_MAP[name] ?? Zap;
  return <Icon className={className} style={style} />;
}
