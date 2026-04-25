import type {
  Track,
  TrackSlug,
  Paper,
  Resource,
  GlossaryTerm,
  MathTopic,
  Guide,
} from "@/lib/types";

import beginnerData from "@/data/tracks/beginner.json";
import intermediateData from "@/data/tracks/intermediate.json";
import advancedData from "@/data/tracks/advanced.json";
import papersData from "@/data/papers.json";
import resourcesData from "@/data/resources.json";
import glossaryData from "@/data/glossary.json";
import mathData from "@/data/math.json";
import guidesData from "@/data/guides.json";

// ── Tracks ────────────────────────────────────────────

const tracks: Record<TrackSlug, Track> = {
  beginner: beginnerData as Track,
  intermediate: intermediateData as Track,
  advanced: advancedData as Track,
};

export function getAllTracks(): Track[] {
  return Object.values(tracks);
}

export function getTrack(slug: TrackSlug): Track | undefined {
  return tracks[slug];
}

export function getTrackSlugs(): TrackSlug[] {
  return ["beginner", "intermediate", "advanced"];
}

export function getModule(trackSlug: TrackSlug, moduleId: string) {
  const track = tracks[trackSlug];
  if (!track) return undefined;
  const mod = track.modules.find((m) => m.id === moduleId);
  if (!mod) return undefined;
  const index = track.modules.findIndex((m) => m.id === moduleId);
  return {
    module: mod,
    track,
    index,
    prev: index > 0 ? track.modules[index - 1] : null,
    next: index < track.modules.length - 1 ? track.modules[index + 1] : null,
  };
}

// ── Papers ────────────────────────────────────────────

export function getAllPapers(): Paper[] {
  return papersData as Paper[];
}

export function getPaper(slug: string): Paper | undefined {
  return (papersData as Paper[]).find((p) => p.slug === slug);
}

export function getPaperCategories(): string[] {
  const cats = new Set((papersData as Paper[]).map((p) => p.category));
  return ["All", ...Array.from(cats)];
}

export function getRelatedPapers(slug: string, limit = 3): Paper[] {
  const paper = getPaper(slug);
  if (!paper) return [];
  return (papersData as Paper[])
    .filter((p) => p.slug !== slug && p.category === paper.category)
    .slice(0, limit);
}

// ── Resources ─────────────────────────────────────────

export function getAllResources(): Resource[] {
  return resourcesData as Resource[];
}

export function getResourceTypes(): string[] {
  const types = new Set((resourcesData as Resource[]).map((r) => r.type));
  return ["All", ...Array.from(types)];
}

// ── Glossary ──────────────────────────────────────────

export function getAllGlossaryTerms(): GlossaryTerm[] {
  return (glossaryData as GlossaryTerm[]).sort((a, b) =>
    a.term.localeCompare(b.term)
  );
}

// ── Math ──────────────────────────────────────────────

export function getAllMathTopics(): MathTopic[] {
  return mathData as MathTopic[];
}

export function getMathTopic(slug: string): MathTopic | undefined {
  return (mathData as MathTopic[]).find((m) => m.slug === slug);
}

// ── Guides ────────────────────────────────────────────

export function getAllGuides(): Guide[] {
  return guidesData as Guide[];
}
