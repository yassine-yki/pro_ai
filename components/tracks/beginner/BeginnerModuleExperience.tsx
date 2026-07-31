import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Sparkles,
} from "lucide-react";

import type { KnowledgeQuestion } from "@/components/math/KnowledgeCheck";
import { KnowledgeCheck } from "@/components/math/KnowledgeCheck";
import {
  BeginnerMission,
  HookPoll,
} from "@/components/tracks/beginner/BeginnerModuleInteractives";
import type { Locale } from "@/lib/i18n/config";
import { formatMessage } from "@/lib/i18n/messages";

export interface BeginnerLessonDefinition {
  moduleId: string;
  number: string;
  hero: string;
  subtitle: string;
  duration: string;
  hook: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  };
  goals: string[];
  visualSteps: {
    label: string;
    title: string;
    text: string;
  }[];
  chapters: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    content: ReactNode;
  }[];
  questions: KnowledgeQuestion[];
  mission: {
    title: string;
    prompt: string;
    steps: string[];
    completion: string;
  };
  previous: {
    id: string;
    title: string;
  };
  next?: {
    id: string;
    title: string;
  };
}

export function BeginnerModuleExperience({
  lesson,
  locale,
}: {
  lesson: BeginnerLessonDefinition;
  locale: Locale;
}) {
  const fr = locale === "fr";
  const t = (key: Parameters<typeof formatMessage>[1], values?: Record<string, string | number>) =>
    formatMessage(locale, key, values);

  return (
    <main>
      <header className="hero-grid border-b border-border py-12 sm:py-20">
        <div className="container-wide">
          <nav
            aria-label={fr ? "Fil d’Ariane" : "Breadcrumb"}
            className="mb-9 flex flex-wrap items-center gap-2 text-xs font-semibold text-text-secondary"
          >
            <Link href="/tracks" className="no-underline hover:text-text">
              {t("tracks")}
            </Link>
            <span>/</span>
            <Link href="/tracks/beginner" className="no-underline hover:text-text">
              {fr ? "Débutant" : "Beginner"}
            </Link>
            <span>/</span>
            <span className="text-text">{lesson.moduleId}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-center">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="tag border-beginner/30 bg-beginner/10 text-beginner">
                  {fr ? "Débutant" : "Beginner"} · Mission {lesson.number}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary">
                  <Clock3 size={14} /> {lesson.duration}
                </span>
              </div>
              <h1 className="max-w-[760px] whitespace-pre-line font-display text-[clamp(3.6rem,9vw,7rem)] leading-[0.84] tracking-[-0.04em]">
                {lesson.hero}
              </h1>
              <p className="mt-7 max-w-[650px] text-lg leading-relaxed text-text-secondary">
                {lesson.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#chapter-1" className="btn btn-primary">
                  {t("startMission")} <ArrowRight size={16} />
                </a>
                <Link href="/tracks/beginner" className="btn btn-ghost">
                  {t("trackOverview")}
                </Link>
              </div>
            </div>
            <HookPoll {...lesson.hook} />
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {lesson.visualSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-border bg-surface/85 p-5 backdrop-blur"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-beginner">
                    {step.label}
                  </span>
                  <span className="font-mono text-[10px] text-text-secondary/55">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-3 font-bold">{step.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="sticky top-[68px] z-30 border-b border-border bg-bg/90 backdrop-blur">
        <nav
          aria-label={fr ? "Chapitres de la leçon" : "Lesson chapters"}
          className="container-wide flex gap-1 overflow-x-auto py-3"
        >
          {lesson.chapters.map((chapter, index) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-text-secondary no-underline transition hover:bg-surface hover:text-beginner"
            >
              <span className="font-mono text-[10px] opacity-55">
                {String(index + 1).padStart(2, "0")}
              </span>
              {chapter.title}
            </a>
          ))}
          <a
            href="#mission"
            className="flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-text-secondary no-underline transition hover:bg-surface hover:text-beginner"
          >
            <Sparkles size={13} />
            {t("finalMission")}
          </a>
        </nav>
      </div>

      <div className="container-content">
        <section className="py-12 sm:py-16">
          <div className="rounded-[24px] border border-beginner/20 bg-beginner/7 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
              <BookOpen size={15} />
              {t("byTheEnd")}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {lesson.goals.map((goal) => (
                <div key={goal} className="flex items-start gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-beginner text-white">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {goal}
                </div>
              ))}
            </div>
          </div>
        </section>

        {lesson.chapters.map((chapter, index) => (
          <section
            key={chapter.id}
            id={chapter.id}
            className="scroll-mt-24 border-t border-border py-14 sm:py-20"
          >
            <div className="mb-9 grid gap-4 sm:grid-cols-[48px_1fr]">
              <span className="font-mono text-xs text-text-secondary/60">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
                  {chapter.eyebrow}
                </div>
                <h2 className="mt-2 font-display text-[clamp(2.7rem,6vw,4.5rem)] leading-[0.95]">
                  {chapter.title}
                </h2>
                <p className="mt-5 max-w-[650px] text-base leading-relaxed text-text-secondary">
                  {chapter.intro}
                </p>
              </div>
            </div>
            <div>{chapter.content}</div>
          </section>
        ))}

        <section className="border-t border-border py-14 sm:py-20">
          <div className="mb-8">
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
              {t("retrievalPractice")}
            </div>
            <h2 className="mt-2 font-display text-5xl">{t("checkMentalModel")}</h2>
          </div>
          <KnowledgeCheck questions={lesson.questions} showHeader={false} />
        </section>

        <section id="mission" className="scroll-mt-24 border-t border-border py-14 sm:py-20">
          <BeginnerMission {...lesson.mission} />
        </section>

        <section className="mb-16 overflow-hidden rounded-[26px] bg-text-primary p-7 text-bg sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.15em] text-beginner">
                {t("missionComplete", { number: lesson.number })}
              </div>
              <h2 className="mt-4 max-w-[600px] font-display text-4xl sm:text-5xl">
                {t("mapLayerComplete")}
              </h2>
            </div>
            {lesson.next ? (
              <Link
                href={`/tracks/beginner/${lesson.next.id}`}
                className="btn shrink-0 bg-bg text-text-primary hover:bg-beginner hover:text-white"
              >
                {lesson.next.id}: {lesson.next.title} <ArrowRight size={16} />
              </Link>
            ) : (
              <Link
                href="/tracks/intermediate"
                className="btn shrink-0 bg-bg text-text-primary hover:bg-beginner hover:text-white"
              >
                {t("exploreIntermediate")} <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </section>

        <div className="mb-14 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
          <Link
            href={`/tracks/beginner/${lesson.previous.id}`}
            className="btn btn-ghost justify-start"
          >
            <ArrowLeft size={16} /> {lesson.previous.id}: {lesson.previous.title}
          </Link>
          {lesson.next && (
            <Link
              href={`/tracks/beginner/${lesson.next.id}`}
              className="btn btn-primary justify-end sm:justify-self-end"
            >
              {lesson.next.id}: {lesson.next.title} <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
