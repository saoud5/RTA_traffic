"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

const PUBLIC_PATHS = ["/login"];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (PUBLIC_PATHS.includes(pathname)) return;
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, pathname, router]);

  if (!PUBLIC_PATHS.includes(pathname) && !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
