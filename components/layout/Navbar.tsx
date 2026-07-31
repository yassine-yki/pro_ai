"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Route, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { DarkModeToggle } from "@/components/ui/DarkModeToggle";
import { SearchButton, SearchDialog } from "@/components/ui/SearchDialog";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();
  const navLinks = [
    { label: t("tracks"), href: "/tracks" },
    { label: t("math"), href: "/math" },
    { label: t("papers"), href: "/library" },
    { label: t("resources"), href: "/resources" },
    { label: t("glossary"), href: "/glossary" },
  ];

  return (
    <>
      <nav
        aria-label={t("primaryNavigation")}
        className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-xl"
      >
        <div className="container-wide flex h-[68px] items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-text no-underline"
            aria-label="AI Atlas home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-text-primary text-bg transition group-hover:bg-accent group-hover:text-white">
              <Route size={17} />
            </span>
            <span className="font-display text-[23px] leading-none">AI Atlas</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold no-underline transition ${
                    active
                      ? "bg-surface-soft text-text"
                      : "text-text-secondary hover:text-text"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <SearchButton />
            <LanguageSwitcher compact />
            <DarkModeToggle />
            <Link
              href="/dashboard"
              className="btn btn-primary hidden text-sm sm:inline-flex"
            >
              {t("myLearning")}
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-text lg:hidden"
              aria-label={t("openMenu")}
              aria-expanded={mobileOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="animate-fade-in fixed inset-0 z-[99] bg-bg p-6 pt-20">
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute right-4 top-4 rounded-lg p-2 text-text"
            aria-label={t("closeMenu")}
          >
            <X size={24} />
          </button>
          <div className="mb-8 font-display text-3xl">{t("whereNext")}</div>
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border-b border-border py-4 font-display text-2xl text-text no-underline"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/guides"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border-b border-border py-4 font-display text-2xl text-text no-underline"
            >
              {t("guides")}
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary mt-5 text-base"
            >
              {t("myLearning")}
            </Link>
          </div>
        </div>
      )}

      <SearchDialog />
    </>
  );
}
