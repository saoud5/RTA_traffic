"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function AppNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { href: "/", icon: Home, label: t.nav.home },
    { href: "/account", icon: User, label: t.nav.account },
    { href: "/help", icon: HelpCircle, label: t.nav.help },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[var(--card)] border-t border-[var(--card-border)] z-50 safe-area-inset-bottom">
      <div className="flex justify-around items-center h-16 max-w-2xl mx-auto px-4">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors min-w-[64px] ${
                isActive ? "text-[var(--primary)]" : "text-[var(--muted)]"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
