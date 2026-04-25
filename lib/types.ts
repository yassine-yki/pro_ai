// ── Track & Module types ──────────────────────────────

export interface Module {
  id: string;
  title: string;
  time: string;
  topics: string[];
  requires: string | null;
  description: string;
}

export interface Track {
  name: string;
  slug: string;
  color: string;
  tagline: string;
  hours: number;
  prerequisites: string;
  modules: Module[];
}

export type TrackSlug = "beginner" | "intermediate" | "advanced";

// ── Paper types ───────────────────────────────────────

export interface Paper {
  slug: string;
  title: string;
  authors: string;
  year: number;
  category: string;
  difficulty: string;
  summary: string;
  impact: string;
  arxiv: string | null;
}

// ── Resource types ────────────────────────────────────

export interface Resource {
  id: string;
  name: string;
  type: string;
  level: string;
  free: boolean;
  starred: boolean;
  description: string;
  bestFor: string;
  link: string;
}

// ── Glossary types ────────────────────────────────────

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
  analogy: string;
}

// ── Math types ────────────────────────────────────────

export interface MathTopic {
  slug: string;
  title: string;
  description: string;
  tracks: string[];
  connection: string;
  subtopics: string[];
  goDeeper: { name: string; url: string }[];
}

// ── Guide types ───────────────────────────────────────

export interface Guide {
  slug: string;
  title: string;
  description: string;
}

// ── Database types (Supabase) ─────────────────────────

export interface UserProgress {
  id: string;
  user_id: string;
  track: TrackSlug;
  module_id: string;
  status: "not_started" | "in_progress" | "complete";
  completed_at: string | null;
  updated_at: string;
}

export interface PaperBookmark {
  id: string;
  user_id: string;
  paper_slug: string;
  created_at: string;
}

export interface ResourceBookmark {
  id: string;
  user_id: string;
  resource_id: string;
  created_at: string;
}
