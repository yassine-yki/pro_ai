"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

interface FilterPillsProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
  accentColor?: string;
}

export function FilterPills({ options, selected, onChange, accentColor }: FilterPillsProps) {
  const { locale } = useLanguage();
  const labels: Record<string, string> = locale === "fr" ? {
    All: "Tous",
    "Beginner-friendly": "Accessible aux débutants",
    Intermediate: "Intermédiaire",
    Advanced: "Avancé",
    Foundational: "Fondamental",
    Architecture: "Architecture",
    Training: "Entraînement",
    Evaluation: "Évaluation",
    Alignment: "Alignement",
  } : {};
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`pill ${selected === option ? "pill-active" : ""}`}
          style={
            selected === option && accentColor
              ? { backgroundColor: accentColor, borderColor: accentColor, color: "white" }
              : undefined
          }
        >
          {labels[option] ?? option}
        </button>
      ))}
    </div>
  );
}
