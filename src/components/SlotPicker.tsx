"use client";

import { MORNING_SLOTS, EVENING_SLOTS } from "@/lib/constants";
import { getAllSlotCongestion, getBestSlotSuggestion } from "@/lib/mock-services";
import { CongestionBadge } from "./CongestionBadge";
import { useLanguage } from "@/context/LanguageContext";
import { Sparkles } from "lucide-react";

interface SlotPickerProps {
  schoolId: string;
  slotType: "morning" | "evening";
  selectedSlot: string | null;
  onSelect: (slot: string) => void;
}

export function SlotPicker({
  schoolId,
  slotType,
  selectedSlot,
  onSelect,
}: SlotPickerProps) {
  const { t } = useLanguage();
  const slots = slotType === "morning" ? MORNING_SLOTS : EVENING_SLOTS;
  const congestion = getAllSlotCongestion(schoolId, slotType);
  const suggestion = getBestSlotSuggestion(schoolId, slotType);
  const lowCount = Object.values(congestion).filter((c) => c === "low").length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm text-[var(--muted)]">
        <span className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-[var(--primary)]" />
        <span>{t.home.aiSuggest}: {suggestion.slot}</span>
        </span>
        <span>{lowCount} {t.home.slotsAvailable}</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {slots.map((slot) => {
          const level = congestion[slot];
          const isSelected = selectedSlot === slot;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => onSelect(slot)}
              className={`
                px-3 py-2.5 rounded-lg text-sm font-medium
                border-2 transition-all
                ${isSelected
                  ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                  : "border-[var(--card-border)] hover:border-[var(--primary)]/50 bg-[var(--card)]"
                }
              `}
            >
              <span className="block">{slot}</span>
              <CongestionBadge level={level} showLabel={false} size="sm" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
