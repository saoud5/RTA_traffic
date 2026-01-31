"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function HtmlDir() {
  const { dir } = useLanguage();
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === "rtl" ? "ar" : "en";
  }, [dir]);
  return null;
}
