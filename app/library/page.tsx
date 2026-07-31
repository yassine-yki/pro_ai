"use client";

import { useState } from "react";
import { getAllPapers, getPaperCategories } from "@/lib/data";
import { PaperCard } from "@/components/papers/PaperCard";
import { FilterPills } from "@/components/ui/FilterPills";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const difficulties = ["All", "Beginner-friendly", "Intermediate", "Advanced"];

export default function LibraryPage() {
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const papers = getAllPapers(locale);
  const categories = getPaperCategories();
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = papers.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (difficulty !== "All" && p.difficulty !== difficulty) return false;
    if (
      search &&
      !p.title.toLowerCase().includes(search.toLowerCase()) &&
      !p.authors.toLowerCase().includes(search.toLowerCase()) &&
      !p.summary.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <section className="py-20">
      <div className="container-content">
        <h1 className="mb-3 font-display text-[40px]">{fr ? "Bibliothèque d’articles" : "Paper Library"}</h1>
        <p className="mb-8 text-base leading-relaxed text-text-secondary">
          {fr ? `${papers.length} articles majeurs, accompagnés de synthèses accessibles et d’une carte des prérequis. Chaque publication est replacée dans son contexte afin de savoir quand l’aborder.` : `${papers.length} landmark papers with plain-English summaries and prerequisite maps. Each paper is placed in context so you know exactly when to read it.`}
        </p>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={fr ? "Rechercher par titre, auteur ou sujet…" : "Search papers by title, author, or topic…"}
          className="mb-5 w-full rounded-xl border border-border bg-surface px-4 py-3 font-body text-sm text-text outline-none placeholder:text-text-secondary focus:border-accent"
        />

        <div className="mb-3">
          <FilterPills options={categories} selected={category} onChange={setCategory} />
        </div>
        <div className="mb-8">
          <FilterPills options={difficulties} selected={difficulty} onChange={setDifficulty} />
        </div>

        <div className="mb-5 text-[13px] text-text-secondary">
          {filtered.length} {fr ? `article${filtered.length !== 1 ? "s" : ""}` : `paper${filtered.length !== 1 ? "s" : ""}`}
        </div>

        <div className="flex flex-col gap-3">
          {filtered.map((paper) => (
            <PaperCard key={paper.slug} paper={paper} />
          ))}
        </div>
      </div>
    </section>
  );
}
