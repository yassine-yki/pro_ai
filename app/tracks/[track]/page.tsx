import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTrack, getTrackSlugs } from "@/lib/data";
import type { TrackSlug } from "@/lib/types";
import { ModuleCard } from "@/components/tracks/ModuleCard";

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
  return { title: `${track.name} Track — AI Atlas` };
}

export default async function TrackPage({ params }: Props) {
  const { track: slug } = await params;
  const track = getTrack(slug as TrackSlug);
  if (!track) notFound();

  return (
    <section className="py-20">
      <div className="container-content">
        <Link
          href="/tracks"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-text-secondary no-underline hover:text-text"
        >
          <ArrowLeft size={16} /> All Tracks
        </Link>

        <div className="mb-10 border-b-[3px] pb-6" style={{ borderColor: track.color }}>
          <div
            className="mb-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: track.color }}
          >
            {track.name} Track
          </div>
          <h1 className="mb-2 font-display text-4xl">{track.tagline}</h1>
          <div className="text-sm text-text-secondary">
            {track.modules.length} modules · ~{track.hours} hours · Prerequisites:{" "}
            {track.prerequisites}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {track.modules.map((mod) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              trackSlug={track.slug}
              trackColor={track.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
