"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Check,
  Clock3,
  Network,
} from "lucide-react";

import type { MathTopic } from "@/lib/types";
import {
  KnowledgeCheck,
  type KnowledgeQuestion,
} from "@/components/math/KnowledgeCheck";
import { LessonSection } from "@/components/math/LessonPrimitives";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export interface LessonDefinition {
  number: string;
  hero: string;
  subtitle: string;
  time: string;
  interactiveCount: number;
  objectives: string[];
  aiConnection: string;
  sections: {
    id: string;
    label: string;
    title: string;
    content: ReactNode;
  }[];
  questions: KnowledgeQuestion[];
  next: {
    title: string;
    description: string;
    href: string;
  };
  application: {
    title: string;
    description: string;
  };
}

export function MathTopicLesson({
  topic,
  lesson,
}: {
  topic: MathTopic;
  lesson: LessonDefinition;
}) {
  const { locale } = useLanguage();
  const fr = locale === "fr";

  return (
    <main>
      <header className="hero-grid border-b border-border py-14 sm:py-20">
        <div className="container-wide">
          <Link
            href="/math"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-text-secondary no-underline transition hover:text-accent"
          >
            <ArrowLeft size={16} />
            {fr ? "Fondements mathématiques" : "Math foundations"}
          </Link>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_310px] lg:items-end">
            <div>
              <div className="eyebrow mb-4">{fr ? "Leçon de mathématiques" : "Math lesson"} {lesson.number}</div>
              <h1 className="max-w-[850px] whitespace-pre-line font-display text-[clamp(3.3rem,9vw,7.5rem)] leading-[0.84] tracking-[-0.035em]">
                {lesson.hero}
              </h1>
              <p className="mt-7 max-w-[680px] text-lg leading-relaxed text-text-secondary">
                {lesson.subtitle}
              </p>
            </div>

            <div className="rounded-[22px] border border-border bg-surface/85 p-5 shadow-sm backdrop-blur">
              <div className="mb-4 flex items-center gap-2 text-sm font-bold">
                <BrainCircuit size={18} className="text-accent" />
                {fr ? "Ce que vous saurez faire" : "What you will be able to do"}
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-text-secondary">
                {lesson.objectives.map((goal) => (
                  <li key={goal} className="flex items-start gap-2">
                    <Check
                      size={15}
                      className="mt-1 shrink-0 text-intermediate"
                    />
                    {goal}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold text-text-secondary">
                <Clock3 size={14} />
                {lesson.time} · {lesson.interactiveCount} {fr ? `diagramme${lesson.interactiveCount === 1 ? "" : "s"} interactif${lesson.interactiveCount === 1 ? "" : "s"}` : `interactive diagram${lesson.interactiveCount === 1 ? "" : "s"}`}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container-wide grid gap-12 py-10 lg:grid-cols-[190px_minmax(0,720px)] lg:justify-center">
        <aside className="hidden lg:block">
          <nav
            aria-label={fr ? "Plan de la leçon" : "Lesson outline"}
            className="sticky top-24 border-l border-border pl-4"
          >
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-text-secondary">
              {fr ? "Dans cette leçon" : "In this lesson"}
            </div>
            <ol className="space-y-2">
              {lesson.sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex gap-2 text-xs text-text-secondary no-underline transition hover:text-accent"
                  >
                    <span className="font-mono text-[10px] opacity-50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#check"
                  className="flex gap-2 text-xs text-text-secondary no-underline transition hover:text-accent"
                >
                  <span className="font-mono text-[10px] opacity-50">
                    {String(lesson.sections.length + 1).padStart(2, "0")}
                  </span>
                  {fr ? "Vérification des acquis" : "Knowledge check"}
                </a>
              </li>
            </ol>
          </nav>
        </aside>

        <article className="min-w-0">
          <div className="pb-12">
            <div className="math-connection">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                <Network size={16} />
                {fr ? "Lien avec l’IA" : "The AI connection"}
              </div>
              <p className="leading-relaxed text-text-secondary">
                {lesson.aiConnection}
              </p>
            </div>
          </div>

          {lesson.sections.map((section) => (
            <LessonSection
              key={section.id}
              id={section.id}
              label={section.label}
              title={section.title}
            >
              {section.content}
            </LessonSection>
          ))}

          <section id="check" className="scroll-mt-24 border-t border-border py-12">
            <KnowledgeCheck questions={lesson.questions} />
          </section>

          <section className="border-t border-border py-12">
            <div className="eyebrow mb-3">{fr ? "Carte conceptuelle" : "Concept map"}</div>
            <h2 className="mb-8 font-display text-4xl">{fr ? "La prochaine étape" : "Where this leads next"}</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="mb-2 text-xs font-bold text-accent">{fr ? "VOUS ÊTES ICI" : "YOU ARE HERE"}</div>
                <h3 className="font-semibold">{topic.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {topic.description}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="mb-2 text-xs font-bold text-intermediate">{fr ? "ENSUITE" : "NEXT"}</div>
                <h3 className="font-semibold">{lesson.next.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {lesson.next.description}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="mb-2 text-xs font-bold text-advanced">{fr ? "APPLIQUER" : "APPLY"}</div>
                <h3 className="font-semibold">{lesson.application.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {lesson.application.description}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/math" className="btn btn-ghost">
                <ArrowLeft size={16} />
                {fr ? "Toutes les notions" : "All math topics"}
              </Link>
              <Link href={lesson.next.href} className="btn btn-primary">
                {fr ? "Continuer vers" : "Continue to"} {lesson.next.title}
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
