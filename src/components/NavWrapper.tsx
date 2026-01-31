"use client";

import { usePathname } from "next/navigation";
import { AppNav } from "./AppNav";

export function NavWrapper() {
  const pathname = usePathname();
  if (pathname === "/login" || pathname?.startsWith("/admin")) return null;
  return <AppNav />;
}
