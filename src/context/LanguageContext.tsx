"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import { translations, type Locale } from "@/lib/translations";
import { useAppStore } from "@/store/useAppStore";

type TranslationKeys = (typeof translations)["en"];

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: TranslationKeys;
  dir: "ltr" | "rtl";
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { profile, updateProfile } = useAppStore();
  const [locale, setLocaleState] = useState<Locale>(profile.language ?? "en");

  const setLocale = useCallback(
    (l: Locale) => {
      setLocaleState(l);
      updateProfile({ language: l });
    },
    [updateProfile]
  );

  useEffect(() => {
    if (profile.language && profile.language !== locale) {
      setLocaleState(profile.language);
    }
  }, [profile.language]);

  const dir = locale === "ar" ? "rtl" : "ltr";
  const t = translations[locale] as TranslationKeys;

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
