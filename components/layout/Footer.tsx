"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border py-12">
      <div className="container-wide flex flex-wrap justify-between gap-12 text-sm text-text-secondary">
        <div>
          <div className="mb-2 font-display text-xl text-text">AI Atlas</div>
          <p>{t("footerTagline")}</p>
        </div>

        <div className="flex flex-wrap gap-12">
          <div className="flex flex-col gap-2">
            <div className="mb-1 font-semibold text-text">{t("learn")}</div>
            <Link href="/tracks/beginner" className="text-text-secondary no-underline hover:text-text">{t("beginnerTrack")}</Link>
            <Link href="/tracks/intermediate" className="text-text-secondary no-underline hover:text-text">{t("intermediateTrack")}</Link>
            <Link href="/tracks/advanced" className="text-text-secondary no-underline hover:text-text">{t("advancedTrack")}</Link>
          </div>
          <div className="flex flex-col gap-2">
            <div className="mb-1 font-semibold text-text">{t("explore")}</div>
            <Link href="/math" className="text-text-secondary no-underline hover:text-text">{t("mathFoundations")}</Link>
            <Link href="/library" className="text-text-secondary no-underline hover:text-text">{t("paperLibrary")}</Link>
            <Link href="/glossary" className="text-text-secondary no-underline hover:text-text">{t("glossary")}</Link>
            <Link href="/guides" className="text-text-secondary no-underline hover:text-text">{t("guides")}</Link>
          </div>
          <div className="flex flex-col gap-2">
            <div className="mb-1 font-semibold text-text">{t("account")}</div>
            <Link href="/dashboard" className="text-text-secondary no-underline hover:text-text">{t("dashboard")}</Link>
            <Link href="/resources" className="text-text-secondary no-underline hover:text-text">{t("resources")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
