// Dubai School Zone Traffic Management - Constants

export const APP_NAME = "Dubai School Zone";

// Dubai coordinates for map default
export const DUBAI_CENTER = { lat: 25.2048, lng: 55.2708 } as const;

// Time slots
export const MORNING_SLOTS = [
  "6:30 AM", "6:45 AM", "7:00 AM", "7:15 AM", "7:30 AM",
  "7:45 AM", "8:00 AM", "8:15 AM", "8:30 AM", "8:45 AM",
  "9:00 AM", "9:15 AM", "9:30 AM"
] as const;

export const EVENING_SLOTS = [
  "3:00 PM", "3:15 PM", "3:30 PM", "3:45 PM",
  "4:00 PM", "4:15 PM", "4:30 PM", "4:45 PM",
  "5:00 PM"
] as const;

// Congestion levels
export type CongestionLevel = "low" | "medium" | "high";

export const CONGESTION_COLORS = {
  low: { bg: "bg-emerald-500", text: "text-emerald-600", label: "Low" },
  medium: { bg: "bg-amber-500", text: "text-amber-600", label: "Medium" },
  high: { bg: "bg-rose-500", text: "text-rose-600", label: "High" },
} as const;

// Country code
export const DEFAULT_COUNTRY_CODE = "+971";
