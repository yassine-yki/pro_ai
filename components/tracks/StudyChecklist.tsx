"use client";

import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";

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
  const [completed, setCompleted] = useState<string[]>([]);
  const key = `ai-atlas:study:${storageKey}`;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) setCompleted(JSON.parse(stored) as string[]);
    } catch {
      localStorage.removeItem(key);
    }
  }, [key]);

  const percentage = useMemo(
    () => Math.round((completed.length / topics.length) * 100),
    [completed.length, topics.length]
  );

  function toggle(topic: string) {
    setCompleted((current) => {
      const next = current.includes(topic)
        ? current.filter((item) => item !== topic)
        : [...current, topic];
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }

  return (
    <aside className="rounded-[20px] border border-border bg-surface p-5">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="eyebrow">Study checklist</div>
          <p className="mt-1 text-xs text-text-secondary">
            Saved on this device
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
        {topics.map((topic) => {
          const checked = completed.includes(topic);
          return (
            <label
              key={topic}
              className="flex cursor-pointer items-center gap-3 rounded-xl p-2 text-sm transition hover:bg-surface-soft"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(topic)}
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
