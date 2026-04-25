import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Track } from "@/lib/types";

export function TrackCard({ track }: { track: Track }) {
  return (
    <Link
      href={`/tracks/${track.slug}`}
      className="card block text-left no-underline"
      style={{ borderTop: `3px solid ${track.color}` }}
    >
      <div
        className="mb-2 text-xs font-semibold uppercase tracking-wider"
        style={{ color: track.color }}
      >
        {track.name}
      </div>
      <p className="mb-4 text-[15px] leading-relaxed text-text-secondary">
        {track.tagline}
      </p>
      <div className="mb-4 text-[13px] text-text-secondary">
        {track.modules.length} modules · ~{track.hours} hours ·{" "}
        {track.prerequisites === "None" ? "No prerequisites" : track.prerequisites}
      </div>
      <span
        className="inline-flex items-center gap-1.5 text-sm font-medium"
        style={{ color: track.color }}
      >
        Start here <ArrowRight size={16} />
      </span>
    </Link>
  );
}
