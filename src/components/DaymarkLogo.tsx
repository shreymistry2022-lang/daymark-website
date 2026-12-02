import React from "react";
import Image from "next/image";

interface DaymarkLogoProps {
  className?: string;
  size?: number;
}

export function DaymarkLogo({ className = "", size = 32 }: DaymarkLogoProps) {
  return (
    <Image
      src="/daymark-logo.png"
      alt="Daymark app logo"
      width={size}
      height={size}
      className={`shrink-0 rounded-[22%] object-contain ${className}`}
      priority
    />
  );
}
