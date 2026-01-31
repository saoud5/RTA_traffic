"use client";

import dynamic from "next/dynamic";
import type { School } from "@/lib/mock-schools";

const MapContent = dynamic(() => import("./SchoolMapClient"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] bg-[var(--card-border)] animate-shimmer rounded-[var(--radius)]" />
  ),
});

interface SchoolMapProps {
  school: School;
  className?: string;
}

export function SchoolMap({ school, className = "" }: SchoolMapProps) {
  return (
    <div className={`w-full ${className}`}>
      <MapContent school={school} />
    </div>
  );
}
