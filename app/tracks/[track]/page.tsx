import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock3, Flag, Layers3 } from "lucide-react";
import { getTrack, getTrackSlugs } from "@/lib/data";
import type { TrackSlug } from "@/lib/types";
import { ModuleCard } from "@/components/tracks/ModuleCard";
import { getServerLocale } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ track: string }>;
}

export async function generateStaticParams() {
  return getTrackSlugs().map((slug) => ({ track: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { track: slug } = await params;
  const track = getTrack(slug as TrackSlug);
  if (!track) return { title: "Track Not Found" };
  return { title: `${track.name} Track` };
}

export default async function TrackPage({ params }: Props) {
  const { track: slug } = await params;
  const locale = getServerLocale();
  const fr = locale === "fr";
  const track = getTrack(slug as TrackSlug, locale);
  if (!track) notFound();

  const stats = [
    { icon: Layers3, value: track.modules.length, label: "modules" },
    { icon: Clock3, value: `~${track.hours}`, label: fr ? "heures" : "hours" },
    { icon: Flag, value: track.name, label: fr ? "niveau" : "level" },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="container-wide">
        <Link
          href="/tracks"
          className="mb-7 inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary no-underline hover:text-text"
        >
          <ArrowLeft size={16} /> {fr ? "Tous les parcours" : "All Tracks"}
        </Link>

        <div
          className="mb-12 grid gap-8 border-b pb-10 lg:grid-cols-[1fr_auto]"
          style={{ borderColor: track.color }}
        >
          <div>
            <div
              className="mb-3 text-xs font-bold uppercase tracking-[0.14em]"
              style={{ color: track.color }}
            >
              {fr ? `Parcours ${track.name.toLowerCase()}` : `${track.name} Track`}
            </div>
            <h1 className="mb-4 max-w-[720px] font-display text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95]">
              {track.tagline}
            </h1>
            <p className="max-w-[650px] text-base leading-relaxed text-text-secondary">
              {fr
                ? "Suivez les modules dans l’ordre, validez chaque notion lorsque vous pouvez l’expliquer et consultez les articles ou rappels mathématiques au moment où ils deviennent utiles."
                : "Follow the modules in sequence, check off concepts as you understand them, and use each paper and math connection when it appears—not months before."}
            </p>
          </div>
          <div className="grid min-w-[280px] grid-cols-3 gap-2 self-end">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-border bg-surface p-3 text-center"
              >
                <Icon size={16} className="mx-auto mb-1 text-text-secondary" />
                <div className="truncate text-sm font-bold">{value}</div>
                <div className="text-[10px] uppercase tracking-wider text-text-secondary">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <div className="eyebrow">{fr ? "Plan du parcours" : "Course roadmap"}</div>
          <p className="mt-1 text-sm text-text-secondary">
            {fr ? "Prérequis" : "Prerequisites"}: {track.prerequisites}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {track.modules.map((mod, index) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              trackSlug={track.slug}
              trackColor={track.color}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
