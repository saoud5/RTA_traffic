"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SchoolSearch } from "@/components/SchoolSearch";
import { SlotPicker } from "@/components/SlotPicker";
import { SchoolMap } from "@/components/SchoolMap";
import { useLanguage } from "@/context/LanguageContext";
import { useAppStore } from "@/store/useAppStore";
import { MOCK_SCHOOLS } from "@/lib/mock-schools";
import { sendBookingConfirmation } from "@/lib/mock-services";
import { useAuthStore } from "@/store/useAuthStore";
import type { School } from "@/lib/mock-schools";

export default function HomePage() {
  const { t } = useLanguage();
  const phone = useAuthStore((s) => s.phone);
  const { addBooking, selectedSchoolId, setSelectedSchool } = useAppStore();

  const [school, setSchool] = useState<School | null>(null);
  const [slotType, setSlotType] = useState<"morning" | "evening">("morning");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const selectedSchool = school ?? MOCK_SCHOOLS.find((s) => s.id === selectedSchoolId) ?? null;

  const handleSelectSchool = (s: School | null) => {
    setSchool(s);
    setSelectedSchool(s?.id ?? null);
    setSelectedSlot(null);
  };

  const handleConfirm = async () => {
    if (!selectedSchool || !selectedSlot || !phone) return;
    setConfirming(true);
    try {
      addBooking({
        schoolId: selectedSchool.id,
        schoolName: selectedSchool.nameEn,
        slot: selectedSlot,
        slotType,
        date: new Date().toISOString().split("T")[0],
      });
      await sendBookingConfirmation(phone, {
        school: selectedSchool,
        slot: selectedSlot,
        slotType,
        date: new Date().toLocaleDateString(),
      });
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
        setSelectedSlot(null);
      }, 2500);
    } finally {
      setConfirming(false);
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? t.home.greeting : "Good afternoon";

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        <header>
          <p className="text-[var(--muted)] text-sm">{greeting}</p>
          <h1 className="text-xl font-bold text-[var(--foreground)] mt-0.5">
            {t.appName}
          </h1>
        </header>

        <SchoolSearch onSelect={handleSelectSchool} selectedSchool={selectedSchool} />

        <AnimatePresence mode="wait">
          {selectedSchool ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <SchoolMap school={selectedSchool} />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { setSlotType("morning"); setSelectedSlot(null); }}
                  className={`flex-1 py-2.5 rounded-lg font-medium text-sm border-2 transition-all ${
                    slotType === "morning"
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                      : "border-[var(--card-border)] text-[var(--muted)]"
                  }`}
                >
                  {t.home.morningSlots}
                </button>
                <button
                  type="button"
                  onClick={() => { setSlotType("evening"); setSelectedSlot(null); }}
                  className={`flex-1 py-2.5 rounded-lg font-medium text-sm border-2 transition-all ${
                    slotType === "evening"
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                      : "border-[var(--card-border)] text-[var(--muted)]"
                  }`}
                >
                  {t.home.eveningSlots}
                </button>
              </div>

              <Card>
                <h3 className="font-semibold text-[var(--foreground)] mb-3">
                  {slotType === "morning" ? t.home.morningRange : t.home.eveningRange}
                </h3>
                <SlotPicker
                  schoolId={selectedSchool.id}
                  slotType={slotType}
                  selectedSlot={selectedSlot}
                  onSelect={setSelectedSlot}
                />
              </Card>

              {selectedSlot && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-3"
                >
                  <Button
                    fullWidth
                    size="lg"
                    onClick={handleConfirm}
                    loading={confirming}
                  >
                    {t.booking.confirm}
                  </Button>
                  {bookingSuccess && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-lg bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-center text-sm font-medium"
                    >
                      {t.booking.success} {t.booking.smsSent}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-[var(--muted)]"
            >
              <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>{t.home.selectSchool}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
