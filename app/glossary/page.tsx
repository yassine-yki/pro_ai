"use client";

import { useState, useMemo } from "react";
import { getAllGlossaryTerms } from "@/lib/data";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function GlossaryPage() {
  const { locale, t } = useLanguage();
  const fr = locale === "fr";
  const allTerms = getAllGlossaryTerms();
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      allTerms.filter(
        (g) =>
          g.term.toLowerCase().includes(search.toLowerCase()) ||
          g.definition.toLowerCase().includes(search.toLowerCase())
      ),
    [allTerms, search]
  );

  const letters = useMemo(
    () =>
      Array.from(
        new Set(filtered.map((g) => g.term[0].toUpperCase()))
      ).sort(),
    [filtered]
  );

  return (
    <section className="py-20">
      <div className="container-content">
        <h1 className="mb-3 font-display text-[40px]">{t("glossary")}</h1>
        <p className="mb-8 text-base leading-relaxed text-text-secondary">
          {fr ? `Chaque terme d’IA est défini avec précision, puis éclairé par une analogie concrète. ${allTerms.length} termes sont actuellement disponibles.` : `Every AI term defined in plain English with an everyday analogy. ${allTerms.length} terms and growing.`}
        </p>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={fr ? "Rechercher un terme…" : "Search terms…"}
          className="mb-6 w-full rounded-xl border border-border bg-surface px-4 py-3 font-body text-sm text-text outline-none placeholder:text-text-secondary focus:border-accent"
        />

        {/* Letter jump links */}
        <div className="mb-8 flex flex-wrap gap-2">
          {letters.map((l) => (
            <a
              key={l}
              href={`#letter-${l}`}
              className="px-2 py-1 text-sm font-semibold text-accent no-underline"
            >
              {l}
            </a>
          ))}
        </div>

        {/* Terms grouped by letter */}
        {letters.map((letter) => {
          const terms = filtered.filter((g) => g.term[0].toUpperCase() === letter);
          return (
            <div key={letter} id={`letter-${letter}`} className="mb-8">
              <div className="mb-4 border-b-2 border-border pb-2 font-display text-xl font-bold">
                {letter}
              </div>
              <div className="flex flex-col gap-4">
                {terms.map((g) => (
                  <div
                    key={g.term}
                    id={g.term.toLowerCase().replace(/\s+/g, "-")}
                    className="border-b border-border pb-4"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <h3 className="text-[17px] font-semibold">{g.term}</h3>
                      <span className="tag">{g.category}</span>
                    </div>
                    <p className="mb-1.5 text-sm leading-relaxed text-text-secondary">
                      {g.definition}
                    </p>
                    <p className="text-sm italic text-text-secondary">{g.analogy}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
