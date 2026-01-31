"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { MOCK_SCHOOLS, type School } from "@/lib/mock-schools";
import { useLanguage } from "@/context/LanguageContext";

interface SchoolSearchProps {
  onSelect: (school: School) => void;
  selectedSchool: School | null;
}

export function SchoolSearch({ onSelect, selectedSchool }: SchoolSearchProps) {
  const { t, locale } = useLanguage();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return MOCK_SCHOOLS;
    const q = query.toLowerCase();
    return MOCK_SCHOOLS.filter(
      (s) =>
        s.nameEn.toLowerCase().includes(q) ||
        s.nameAr.includes(query) ||
        s.address.toLowerCase().includes(q)
    );
  }, [query]);

  const displayName = (s: School) => (locale === "ar" ? s.nameAr : s.nameEn);

  return (
    <div className="relative">
      <Input
        placeholder={t.home.searchPlaceholder}
        value={query || (selectedSchool ? displayName(selectedSchool) : "")}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          if (!e.target.value) onSelect(null as unknown as School);
        }}
        onFocus={() => setOpen(true)}
        icon={<Search className="w-5 h-5" />}
      />
      {open && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-1 bg-[var(--card)] rounded-[var(--radius)] border border-[var(--card-border)] shadow-[var(--shadow-md)] z-20 max-h-60 overflow-y-auto">
            {results.length === 0 ? (
              <div className="p-4 text-[var(--muted)] text-sm">
                No schools found
              </div>
            ) : (
              results.map((school) => (
                <button
                  key={school.id}
                  type="button"
                  className="w-full text-start px-4 py-3 hover:bg-black/5 transition-colors flex flex-col gap-0.5"
                  onClick={() => {
                    onSelect(school);
                    setQuery("");
                    setOpen(false);
                  }}
                >
                  <span className="font-medium text-[var(--foreground)]">
                    {displayName(school)}
                  </span>
                  <span className="text-sm text-[var(--muted)]">
                    {school.address}
                  </span>
                </button>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
