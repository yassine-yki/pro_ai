"use client";

import { Languages } from "lucide-react";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t, isPending } = useLanguage();
  const nextLocale = locale === "en" ? "fr" : "en";

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      disabled={isPending}
      className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-semibold text-text-secondary transition hover:bg-surface hover:text-text disabled:opacity-60"
      aria-label={`${t("language")}: ${locale === "en" ? t("english") : t("french")}`}
      title={locale === "en" ? t("french") : t("english")}
    >
      <Languages size={16} />
      <span>{nextLocale.toUpperCase()}</span>
      {!compact && (
        <span className="hidden xl:inline">
          {nextLocale === "fr" ? t("french") : t("english")}
        </span>
      )}
    </button>
  );
}
