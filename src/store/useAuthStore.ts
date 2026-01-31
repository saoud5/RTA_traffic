import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isAuthenticated: boolean;
  phone: string | null;
  login: (phone: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      phone: null,
      login: (phone) => set({ isAuthenticated: true, phone }),
      logout: () => set({ isAuthenticated: false, phone: null }),
    }),
    { name: "dubai-school-auth" }
  )
);
