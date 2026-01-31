"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Car,
  CreditCard,
  Bell,
  Globe,
  LogOut,
  Check,
  Clock,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/context/LanguageContext";
import { useAuthStore } from "@/store/useAuthStore";
import { useAppStore } from "@/store/useAppStore";
import {
  verifyVehiclePlate,
  verifyDrivingLicense,
} from "@/lib/mock-services";

export default function AccountPage() {
  const { t, locale, setLocale } = useLanguage();
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);
  const { profile, updateProfile, bookings } = useAppStore();

  const [vehiclePlate, setVehiclePlate] = useState(profile.vehiclePlate ?? "");
  const [licenseNumber, setLicenseNumber] = useState(
    profile.drivingLicense ?? ""
  );
  const [verifyingPlate, setVerifyingPlate] = useState(false);
  const [verifyingLicense, setVerifyingLicense] = useState(false);

  const upcomingBookings = bookings.filter((b) => b.status === "upcoming");
  const pastBookings = bookings.filter((b) => b.status === "completed");

  const handleVerifyPlate = async () => {
    setVerifyingPlate(true);
    try {
      const res = await verifyVehiclePlate(vehiclePlate);
      if (res.success) {
        updateProfile({
          vehiclePlate,
          vehicleVerified: true,
        });
      }
    } finally {
      setVerifyingPlate(false);
    }
  };

  const handleVerifyLicense = async () => {
    setVerifyingLicense(true);
    try {
      const res = await verifyDrivingLicense(licenseNumber);
      if (res.success) {
        updateProfile({
          drivingLicense: licenseNumber,
          licenseVerified: true,
        });
      }
    } finally {
      setVerifyingLicense(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        <header>
          <h1 className="text-xl font-bold text-[var(--foreground)]">
            {t.account.title}
          </h1>
        </header>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[var(--primary)]" />
            {t.account.preferredLocation}
          </h2>
          <Input
            placeholder="e.g. Jumeirah 1"
            value={profile.preferredLocation ?? ""}
            onChange={(e) =>
              updateProfile({ preferredLocation: e.target.value })
            }
          />
        </Card>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <Car className="w-5 h-5 text-[var(--primary)]" />
            {t.account.vehiclePlate}
          </h2>
          <div className="flex gap-2">
            <Input
              placeholder="e.g. A 12345"
              value={vehiclePlate}
              onChange={(e) => setVehiclePlate(e.target.value.toUpperCase())}
              disabled={profile.vehicleVerified}
            />
            {!profile.vehicleVerified && (
              <Button
                variant="outline"
                onClick={handleVerifyPlate}
                loading={verifyingPlate}
              >
                {t.account.verify}
              </Button>
            )}
            {profile.vehicleVerified && (
              <span className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                <Check className="w-5 h-5" />
                {t.account.verified}
              </span>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[var(--primary)]" />
            {t.account.drivingLicense}
          </h2>
          <div className="flex gap-2">
            <Input
              placeholder="License number"
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              disabled={profile.licenseVerified}
            />
            {!profile.licenseVerified && (
              <Button
                variant="outline"
                onClick={handleVerifyLicense}
                loading={verifyingLicense}
              >
                {t.account.verify}
              </Button>
            )}
            {profile.licenseVerified && (
              <span className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                <Check className="w-5 h-5" />
                {t.account.verified}
              </span>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <Bell className="w-5 h-5 text-[var(--primary)]" />
            {t.account.notifications}
          </h2>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[var(--foreground)]">SMS Alerts</span>
            <input
              type="checkbox"
              checked={profile.smsAlerts}
              onChange={(e) =>
                updateProfile({ smsAlerts: e.target.checked })
              }
              className="w-5 h-5 rounded border-[var(--card-border)] text-[var(--primary)] focus:ring-[var(--primary)]"
            />
          </label>
        </Card>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <Globe className="w-5 h-5 text-[var(--primary)]" />
            {t.account.language}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`flex-1 py-2 rounded-lg font-medium text-sm border-2 ${
                locale === "en"
                  ? "border-[var(--primary)] bg-[var(--primary)]/10"
                  : "border-[var(--card-border)]"
              }`}
            >
              {t.account.english}
            </button>
            <button
              type="button"
              onClick={() => setLocale("ar")}
              className={`flex-1 py-2 rounded-lg font-medium text-sm border-2 ${
                locale === "ar"
                  ? "border-[var(--primary)] bg-[var(--primary)]/10"
                  : "border-[var(--card-border)]"
              }`}
            >
              {t.account.arabic}
            </button>
          </div>
        </Card>

        <div className="space-y-4">
          <h2 className="font-semibold text-[var(--foreground)]">
            {t.account.upcomingBookings}
          </h2>
          {upcomingBookings.length === 0 ? (
            <p className="text-[var(--muted)] text-sm">{t.account.noBookings}</p>
          ) : (
            upcomingBookings.map((b) => (
              <Card key={b.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{b.schoolName}</p>
                    <p className="text-sm text-[var(--muted)]">
                      {b.slot} • {b.slotType} • {b.date}
                    </p>
                  </div>
                  <Clock className="w-5 h-5 text-[var(--primary)]" />
                </div>
              </Card>
            ))
          )}
        </div>

        <Button
          variant="ghost"
          fullWidth
          onClick={handleLogout}
          icon={<LogOut className="w-5 h-5" />}
        >
          {t.account.logout}
        </Button>
      </div>
    </div>
  );
}
