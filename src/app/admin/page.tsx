"use client";

import { useState } from "react";
import {
  BarChart3,
  MapPin,
  AlertTriangle,
  Settings,
  Activity,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { MOCK_SCHOOLS } from "@/lib/mock-schools";
import { useAppStore } from "@/store/useAppStore";
import { Button } from "@/components/ui/Button";

export default function AdminDashboard() {
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const { bookings } = useAppStore();

  const bookingsBySchool = MOCK_SCHOOLS.map((school) => ({
    school,
    count: bookings.filter((b) => b.schoolId === school.id).length,
  }));

  const totalBookings = bookings.length;
  const highRiskSlots = 2; // Mock

  return (
    <div className="min-h-screen pb-8">
      <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-[var(--foreground)]">
              Admin Dashboard
            </h1>
            <p className="text-sm text-[var(--muted)]">
              School zone traffic management
            </p>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[var(--primary)]/20">
                <BarChart3 className="w-6 h-6 text-[var(--primary)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalBookings}</p>
                <p className="text-sm text-[var(--muted)]">Total Bookings</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/20">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{highRiskSlots}</p>
                <p className="text-sm text-[var(--muted)]">High-Risk Slots</p>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[var(--primary)]" />
            Bookings by School
          </h2>
          <div className="space-y-3">
            {bookingsBySchool.map(({ school, count }) => (
              <div
                key={school.id}
                className="flex justify-between items-center p-3 rounded-lg hover:bg-black/5 cursor-pointer"
                onClick={() =>
                  setSelectedSchool(selectedSchool === school.id ? null : school.id)
                }
              >
                <span className="font-medium">{school.nameEn}</span>
                <span className="text-sm text-[var(--muted)]">{count} bookings</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[var(--primary)]" />
            AI Congestion Analytics
          </h2>
          <p className="text-sm text-[var(--muted)] mb-4">
            Real-time traffic prediction based on historical data, RTA feeds, and
            school timings.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              View Heatmap
            </Button>
            <Button variant="outline" size="sm">
              Override Slot
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-[var(--primary)]" />
            Slot Management
          </h2>
          <p className="text-sm text-[var(--muted)] mb-4">
            Manually close or limit slots for specific schools. Changes apply
            immediately.
          </p>
          <Button variant="secondary" size="sm">
            Manage Slots
          </Button>
        </Card>
      </div>
    </div>
  );
}
