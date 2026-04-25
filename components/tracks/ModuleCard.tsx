import Link from "next/link";
import { Clock, Lock } from "lucide-react";
import type { Module } from "@/lib/types";
import { TopicTag } from "@/components/ui/TopicTag";

interface ModuleCardProps {
  module: Module;
  trackSlug: string;
  trackColor: string;
}

export function ModuleCard({ module, trackSlug, trackColor }: ModuleCardProps) {
  return (
    <Link
      href={`/tracks/${trackSlug}/${module.id}`}
      className="card block no-underline"
    >
      <div className="mb-2 flex items-start justify-between">
        <div>
          <span className="mr-2 text-[13px] font-semibold" style={{ color: trackColor }}>
            {module.id}
          </span>
          <span className="text-[17px] font-semibold text-text">{module.title}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-[13px] text-text-secondary">
          <Clock size={14} /> {module.time}
        </div>
      </div>

      <p className="mb-3 text-sm leading-relaxed text-text-secondary">{module.description}</p>

      <div className="flex flex-wrap gap-1.5">
        {module.topics.map((topic) => (
          <TopicTag key={topic} label={topic} />
        ))}
      </div>

      {module.requires && (
        <div className="mt-3 flex items-center gap-1 text-[13px] text-text-secondary">
          <Lock size={14} /> Requires {module.requires === "all" ? "all previous modules" : module.requires}
        </div>
      )}
    </Link>
  );
}
