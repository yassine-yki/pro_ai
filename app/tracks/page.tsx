import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllTracks } from "@/lib/data";
import { getServerLocale } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export const metadata = { title: "Learning Tracks — AI Atlas" };

export default function TracksPage() {
  const locale = getServerLocale();
  const fr = locale === "fr";
  const tracks = getAllTracks(locale);

  return (
    <section className="py-20">
      <div className="container-content">
        <h1 className="mb-3 font-display text-[40px]">
          {fr ? "Parcours d’apprentissage" : "Learning Tracks"}
        </h1>
        <p className="mb-12 max-w-[560px] text-base leading-relaxed text-text-secondary">
          {fr
            ? "Trois parcours structurés, de la découverte de l’IA jusqu’au niveau recherche. Chaque module s’appuie sur les acquis précédents, sans saut conceptuel."
            : "Three structured paths from complete beginner to research-level understanding. Each module builds on the last — no gaps, no jumps."}
        </p>

        <div className="flex flex-col gap-5">
          {tracks.map((track) => (
            <Link
              key={track.slug}
              href={`/tracks/${track.slug}`}
              className="card flex items-center gap-6 no-underline"
              style={{ borderLeft: `4px solid ${track.color}` }}
            >
              <div className="flex-1">
                <div
                  className="mb-1 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: track.color }}
                >
                  {track.name}
                </div>
                <h2 className="mb-1.5 text-xl font-semibold text-text">{track.tagline}</h2>
                <div className="text-[13px] text-text-secondary">
                  {track.modules.length} modules · ~{track.hours} {fr ? "heures" : "hours"} · {fr ? "Prérequis" : "Prerequisites"}:{" "}
                  {track.prerequisites}
                </div>
              </div>
              <ArrowRight size={20} className="shrink-0 text-text-secondary" style={{ color: track.color }} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
