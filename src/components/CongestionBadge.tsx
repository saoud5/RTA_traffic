"use client";

import { CONGESTION_COLORS, type CongestionLevel } from "@/lib/constants";

interface CongestionBadgeProps {
  level: CongestionLevel;
  showLabel?: boolean;
  size?: "sm" | "md";
}

export function CongestionBadge({
  level,
  showLabel = true,
  size = "md",
}: CongestionBadgeProps) {
  const { bg, label } = CONGESTION_COLORS[level];
  const dotSize = size === "sm" ? "w-2 h-2" : "w-3 h-3";

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`${dotSize} rounded-full ${bg} flex-shrink-0`} />
      {showLabel && (
        <span className="text-sm font-medium text-[var(--foreground)]">
          {label}
        </span>
      )}
    </span>
  );
}
