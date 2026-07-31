"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";

import { getAllPapers, getAllGlossaryTerms, getAllMathTopics, getAllResources, getAllTracks } from "@/lib/data";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Locale } from "@/lib/i18n/config";

interface SearchItem {
  type: string;
  label: string;
  href: string;
}

function buildSearchIndex(locale: Locale): SearchItem[] {
  const items: SearchItem[] = [];
  const fr = locale === "fr";

  getAllTracks(locale).forEach((t) => {
    items.push({ type: fr ? "Parcours" : "Track", label: fr ? `Parcours ${t.name.toLowerCase()} — ${t.tagline}` : `${t.name} Track — ${t.tagline}`, href: `/tracks/${t.slug}` });
    t.modules.forEach((m) => {
      items.push({
        type: "Module",
        label: `${t.name} ${m.id}: ${m.title}`,
        href: `/tracks/${t.slug}/${m.id}`,
      });
    });
  });

  getAllPapers(locale).forEach((p) => {
    items.push({ type: fr ? "Article" : "Paper", label: `${p.title} (${p.authors}, ${p.year})`, href: `/library/${p.slug}` });
  });

  getAllGlossaryTerms().forEach((g) => {
    items.push({ type: fr ? "Terme" : "Term", label: `${g.term} — ${g.definition.slice(0, 80)}…`, href: `/glossary#${g.term.toLowerCase().replace(/\s+/g, "-")}` });
  });

  getAllMathTopics(locale).forEach((m) => {
    items.push({
      type: "Math",
      label: m.title,
      href: `/math/${m.slug}`,
    });
  });

  getAllResources().forEach((r) => {
    items.push({ type: fr ? "Ressource" : "Resource", label: r.name, href: `/resources` });
  });

  return items;
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { locale, t } = useLanguage();

  const items = useMemo(() => buildSearchIndex(locale), [locale]);
  const fuse = useMemo(() => new Fuse(items, { keys: ["label"], threshold: 0.35 }), [items]);

  const results = query.length > 0 ? fuse.search(query).slice(0, 8).map((r) => r.item) : [];

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      setQuery("");
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 pt-[120px] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="animate-fade-in w-full max-w-[560px] overflow-hidden rounded-2xl border border-border bg-bg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-5">
          <Search size={18} className="text-text-secondary" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="flex-1 bg-transparent py-4 font-body text-base text-text outline-none placeholder:text-text-secondary"
          />
          <button onClick={() => setOpen(false)} className="text-text-secondary">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {results.map((r, i) => (
            <button
              key={i}
              onClick={() => {
                router.push(r.href);
                setOpen(false);
              }}
              className="block w-full rounded-lg px-3 py-3 text-left transition hover:bg-surface"
            >
              <div className="mb-0.5 text-[11px] font-medium uppercase tracking-wider text-text-secondary">
                {r.type}
              </div>
              <div className="text-sm text-text">{r.label}</div>
            </button>
          ))}
          {query && results.length === 0 && (
            <div className="py-8 text-center text-sm text-text-secondary">{t("noResults")}</div>
          )}
          {!query && (
            <div className="py-8 text-center text-sm text-text-secondary">
              {t("searchHint")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SearchButton() {
  const { t } = useLanguage();
  // This component just renders the trigger button.
  // The dialog is rendered at layout level via SearchDialog.
  return (
    <button
      onClick={() => {
        // Simulate Cmd+K
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
      }}
      className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm text-text-secondary transition hover:bg-surface"
    >
      <Search size={16} />
      <span className="hidden sm:inline">{t("search")}</span>
      <kbd className="hidden rounded bg-surface px-1.5 py-0.5 text-[11px] sm:inline">⌘K</kbd>
    </button>
  );
}
