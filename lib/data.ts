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
import { defaultLocale, type Locale } from "@/lib/i18n/config";
import {
  localizeMathTopic,
  localizeGuide,
  localizePaper,
  localizeTrack,
} from "@/lib/i18n/content-fr";

// ── Tracks ────────────────────────────────────────────

const tracks: Record<TrackSlug, Track> = {
  beginner: beginnerData as Track,
  intermediate: intermediateData as Track,
  advanced: advancedData as Track,
};

export function getAllTracks(locale: Locale = defaultLocale): Track[] {
  return Object.values(tracks).map((track) => localizeTrack(track, locale));
}

export function getTrack(
  slug: TrackSlug,
  locale: Locale = defaultLocale
): Track | undefined {
  const track = tracks[slug];
  return track ? localizeTrack(track, locale) : undefined;
}

export function getTrackSlugs(): TrackSlug[] {
  return ["beginner", "intermediate", "advanced"];
}

export function getModule(
  trackSlug: TrackSlug,
  moduleId: string,
  locale: Locale = defaultLocale
) {
  const sourceTrack = tracks[trackSlug];
  const track = sourceTrack ? localizeTrack(sourceTrack, locale) : undefined;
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

export function getAllPapers(locale: Locale = defaultLocale): Paper[] {
  return (papersData as Paper[]).map((paper) => localizePaper(paper, locale));
}

export function getPaper(slug: string, locale: Locale = defaultLocale): Paper | undefined {
  const paper = (papersData as Paper[]).find((item) => item.slug === slug);
  return paper ? localizePaper(paper, locale) : undefined;
}

export function getPaperCategories(): string[] {
  const cats = new Set((papersData as Paper[]).map((p) => p.category));
  return ["All", ...Array.from(cats)];
}

export function getRelatedPapers(slug: string, limit = 3, locale: Locale = defaultLocale): Paper[] {
  const paper = getPaper(slug, locale);
  if (!paper) return [];
  return (papersData as Paper[])
    .filter((p) => p.slug !== slug && p.category === paper.category)
    .map((item) => localizePaper(item, locale))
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

export function getAllMathTopics(locale: Locale = defaultLocale): MathTopic[] {
  return (mathData as MathTopic[]).map((topic) =>
    localizeMathTopic(topic, locale)
  );
}

export function getMathTopic(
  slug: string,
  locale: Locale = defaultLocale
): MathTopic | undefined {
  const topic = (mathData as MathTopic[]).find((item) => item.slug === slug);
  return topic ? localizeMathTopic(topic, locale) : undefined;
}

// ── Guides ────────────────────────────────────────────

export function getAllGuides(locale: Locale = defaultLocale): Guide[] {
  return (guidesData as Guide[]).map((guide) => localizeGuide(guide, locale));
}
