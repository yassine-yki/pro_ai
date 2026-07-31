"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Track } from "@/lib/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function TrackCard({ track, step }: { track: Track; step?: number }) {
  const { locale, t } = useLanguage();
  return (
    <Link
      href={`/tracks/${track.slug}`}
      className="card group relative block min-h-[290px] overflow-hidden text-left no-underline"
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: track.color }}
      />
      <div className="mb-12 flex items-center justify-between">
        <span
          className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
          style={{
            backgroundColor: `${track.color}16`,
            color: track.color,
          }}
        >
          {track.name}
        </span>
        {step && (
          <span className="font-display text-3xl text-text-secondary/35">
            0{step}
          </span>
        )}
      </div>
      <h3 className="mb-3 font-display text-[2rem] leading-[1.05] text-text">
        {track.tagline}
      </h3>
      <div className="mb-7 text-[13px] text-text-secondary">
        {track.modules.length} {t("modules")} · ~{track.hours} {t("hours")} ·{" "}
        {track.prerequisites === "None" || track.prerequisites === "Aucun"
          ? locale === "fr" ? "Aucun prérequis" : "No prerequisites"
          : track.prerequisites}
      </div>
      <span
        className="absolute bottom-6 inline-flex items-center gap-1.5 text-sm font-bold"
        style={{ color: track.color }}
      >
        {locale === "fr" ? "Explorer le parcours" : "Explore track"}{" "}
        <ArrowRight
          size={16}
          className="transition group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
