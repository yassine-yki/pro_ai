"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function DarkModeToggle() {
  const [dark, setDark] = useState(false);
  const { locale } = useLanguage();

  useEffect(() => {
    // Check localStorage or system preference on mount
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggle() {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  }

  return (
    <button
      onClick={toggle}
      className="btn-ghost flex items-center justify-center rounded-lg border border-border p-2 text-text-secondary transition hover:bg-surface"
      aria-label={locale === "fr" ? "Changer le thème clair ou sombre" : "Toggle dark mode"}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
