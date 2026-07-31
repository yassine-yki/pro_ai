"use client";

import Link from "next/link";
import { ArrowRight, Clock, LockKeyhole } from "lucide-react";
import type { Module } from "@/lib/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface ModuleCardProps {
  module: Module;
  trackSlug: string;
  trackColor: string;
  index?: number;
}

export function ModuleCard({
  module,
  trackSlug,
  trackColor,
  index,
}: ModuleCardProps) {
  const { locale } = useLanguage();

  return (
    <Link
      href={`/tracks/${trackSlug}/${module.id}`}
      className="card group grid gap-4 no-underline sm:grid-cols-[58px_1fr_auto] sm:items-center"
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold"
        style={{ backgroundColor: `${trackColor}16`, color: trackColor }}
      >
        {String((index ?? 0) + 1).padStart(2, "0")}
      </div>
      <div>
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: trackColor }}
          >
            {module.id}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
            <Clock size={13} /> {module.time}
          </span>
          {module.requires && (
            <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
              <LockKeyhole size={12} />{" "}
              {module.requires === "all"
                ? locale === "fr" ? "Modules précédents" : "Previous modules"
                : module.requires}
            </span>
          )}
        </div>
        <h2 className="text-lg font-bold text-text">{module.title}</h2>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-text-secondary">
          {module.description}
        </p>
        <div className="mt-3 text-xs font-semibold text-text-secondary">
          {module.topics.length} {locale === "fr" ? "notions" : "concepts"} · {module.topics.slice(0, 3).join(" · ")}
        </div>
      </div>
      <span
        className="hidden h-10 w-10 items-center justify-center rounded-full border border-border transition group-hover:translate-x-1 sm:flex"
        style={{ color: trackColor }}
      >
        <ArrowRight size={17} />
      </span>
    </Link>
  );
}
