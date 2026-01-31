import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Booking {
  id: string;
  schoolId: string;
  schoolName: string;
  slot: string;
  slotType: "morning" | "evening";
  date: string;
  status: "upcoming" | "completed" | "cancelled";
  createdAt: string;
}

interface UserProfile {
  preferredLocation?: string;
  vehiclePlate?: string;
  drivingLicense?: string;
  vehicleVerified: boolean;
  licenseVerified: boolean;
  smsAlerts: boolean;
  language: "en" | "ar";
}

interface AppState {
  bookings: Booking[];
  profile: UserProfile;
  addBooking: (booking: Omit<Booking, "id" | "createdAt" | "status">) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  selectedSchoolId: string | null;
  setSelectedSchool: (id: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      bookings: [],
      profile: {
        vehicleVerified: false,
        licenseVerified: false,
        smsAlerts: true,
        language: "en",
      },
      selectedSchoolId: null,
      addBooking: (booking) =>
        set((state) => ({
          bookings: [
            ...state.bookings,
            {
              ...booking,
              id: `b-${Date.now()}`,
              status: "upcoming" as const,
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),
      setSelectedSchool: (id) => set({ selectedSchoolId: id }),
    }),
    { name: "dubai-school-app" }
  )
);
