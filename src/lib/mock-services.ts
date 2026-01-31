// Mock services for RTA integration, AI traffic, and SMS

import type { CongestionLevel } from "./constants";
import { MORNING_SLOTS, EVENING_SLOTS } from "./constants";
import type { School } from "./mock-schools";

// Simulated delay
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Mock OTP - in production, integrate with SMS gateway
export async function sendOTP(phone: string): Promise<{ success: boolean; message: string }> {
  await delay(800);
  console.log(`[MOCK SMS] OTP sent to ${phone}: 123456`);
  return { success: true, message: "OTP sent successfully" };
}

export async function verifyOTP(phone: string, otp: string): Promise<{ success: boolean }> {
  await delay(600);
  // Accept any 6-digit OTP in mock
  return { success: otp.length === 6 };
}

// Mock RTA verification
export async function verifyVehiclePlate(plate: string): Promise<{
  success: boolean;
  vehicle?: { make: string; model: string; color: string };
}> {
  await delay(1000);
  if (plate.length >= 4) {
    return {
      success: true,
      vehicle: { make: "Toyota", model: "Camry", color: "White" },
    };
  }
  return { success: false };
}

export async function verifyDrivingLicense(licenseNumber: string): Promise<{
  success: boolean;
  expiryDate?: string;
}> {
  await delay(1000);
  if (licenseNumber.length >= 8) {
    return {
      success: true,
      expiryDate: "2027-12-31",
    };
  }
  return { success: false };
}

// AI Traffic Intelligence - Mock
export function getSlotCongestion(
  schoolId: string,
  slotType: "morning" | "evening",
  slotIndex: number
): CongestionLevel {
  // Deterministic pseudo-random based on inputs for consistent UX
  const seed = schoolId.charCodeAt(0) + slotType.length * 10 + slotIndex * 3;
  const rand = (seed % 100) / 100;
  if (rand < 0.4) return "low";
  if (rand < 0.75) return "medium";
  return "high";
}

export function getAllSlotCongestion(
  schoolId: string,
  slotType: "morning" | "evening"
): Record<string, CongestionLevel> {
  const slots = slotType === "morning" ? MORNING_SLOTS : EVENING_SLOTS;
  const result: Record<string, CongestionLevel> = {};
  slots.forEach((slot, i) => {
    result[slot] = getSlotCongestion(schoolId, slotType, i);
  });
  return result;
}

export function getBestSlotSuggestion(
  schoolId: string,
  slotType: "morning" | "evening"
): { slot: string; reason: string } {
  const congestion = getAllSlotCongestion(schoolId, slotType);
  const lowSlots = Object.entries(congestion).filter(([, c]) => c === "low");
  if (lowSlots.length > 0) {
    return {
      slot: lowSlots[0][0],
      reason: "Low congestion - optimal for quick pickup/drop-off",
    };
  }
  const mediumSlots = Object.entries(congestion).filter(([, c]) => c === "medium");
  return {
    slot: mediumSlots[0]?.[0] ?? Object.keys(congestion)[0],
    reason: "Moderate traffic - arrive a few minutes early",
  };
}

// Mock booking confirmation SMS
export async function sendBookingConfirmation(
  phone: string,
  booking: { school: School; slot: string; slotType: string; date: string }
): Promise<boolean> {
  await delay(500);
  console.log(`[MOCK SMS] Booking confirmed to ${phone}:`, booking);
  return true;
}
