"use client";

import Link from "next/link";
import type { Paper } from "@/lib/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";

function localLabel(value: string, fr: boolean) {
  if (!fr) return value;
  return ({
    Foundational: "Fondamental",
    Architecture: "Architecture",
    Training: "Entraînement",
    Evaluation: "Évaluation",
    Alignment: "Alignement",
    Interpretability: "Interprétabilité",
    "Beginner-friendly": "Accessible aux débutants",
    Intermediate: "Intermédiaire",
    Advanced: "Avancé",
  } as Record<string, string>)[value] ?? value;
}

export function PaperCard({ paper }: { paper: Paper }) {
  const { locale } = useLanguage();
  const fr = locale === "fr";
  return (
    <Link href={`/library/${paper.slug}`} className="card block no-underline">
      <div className="mb-2 flex flex-wrap gap-2">
        <span className="tag tag-accent">{localLabel(paper.category, fr)}</span>
        <span className="tag">{localLabel(paper.difficulty, fr)}</span>
      </div>
      <h3 className="mb-1 text-base font-semibold leading-snug text-text">
        {paper.title}
      </h3>
      <div className="mb-2 text-[13px] text-text-secondary">
        {paper.authors} · {paper.year}
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{paper.summary}</p>
    </Link>
  );
}

export function PaperCardCompact({ paper }: { paper: Paper }) {
  return (
    <Link
      href={`/library/${paper.slug}`}
      className="card block min-w-[260px] flex-shrink-0 no-underline"
    >
      <div className="mb-1 text-[13px] text-text-secondary">
        {paper.authors} · {paper.year}
      </div>
      <div className="mb-2 text-[15px] font-semibold leading-snug text-text">
        {paper.title.length > 60 ? paper.title.slice(0, 60) + "…" : paper.title}
      </div>
      <div className="text-[13px] leading-snug text-text-secondary">
        {paper.summary.length > 100 ? paper.summary.slice(0, 100) + "…" : paper.summary}
      </div>
    </Link>
  );
}
