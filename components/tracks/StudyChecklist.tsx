"use client";

import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface StudyChecklistProps {
  storageKey: string;
  topics: string[];
  color: string;
}

export function StudyChecklist({
  storageKey,
  topics,
  color,
}: StudyChecklistProps) {
  const [completed, setCompleted] = useState<number[]>([]);
  const { locale } = useLanguage();
  const key = `ai-atlas:study:${storageKey}`;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        const parsed = JSON.parse(stored) as unknown[];
        setCompleted(parsed.filter((item): item is number => typeof item === "number"));
      }
    } catch {
      localStorage.removeItem(key);
    }
  }, [key]);

  const percentage = useMemo(
    () => Math.round((completed.length / topics.length) * 100),
    [completed.length, topics.length]
  );

  function toggle(index: number) {
    setCompleted((current) => {
      const next = current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index];
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }

  return (
    <aside className="rounded-[20px] border border-border bg-surface p-5">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="eyebrow">{locale === "fr" ? "Liste de révision" : "Study checklist"}</div>
          <p className="mt-1 text-xs text-text-secondary">
            {locale === "fr" ? "Enregistrée sur cet appareil" : "Saved on this device"}
          </p>
        </div>
        <span className="text-sm font-bold" style={{ color }}>
          {percentage}%
        </span>
      </div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-surface-soft">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
      <div className="space-y-2">
        {topics.map((topic, index) => {
          const checked = completed.includes(index);
          return (
            <label
              key={topic}
              className="flex cursor-pointer items-center gap-3 rounded-xl p-2 text-sm transition hover:bg-surface-soft"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(index)}
                className="sr-only"
              />
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border"
                style={{
                  borderColor: checked ? color : "var(--border-strong)",
                  backgroundColor: checked ? color : "transparent",
                  color: "white",
                }}
              >
                {checked && <Check size={13} strokeWidth={3} />}
              </span>
              <span className={checked ? "text-text-secondary line-through" : "text-text"}>
                {topic}
              </span>
            </label>
          );
        })}
      </div>
    </aside>
  );
}
