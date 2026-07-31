import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
} from "lucide-react";
import { getAllPapers, getModule, getTrack, getTrackSlugs } from "@/lib/data";
import type { TrackSlug } from "@/lib/types";
import { MathConnectionBox } from "@/components/tracks/MathConnectionBox";
import { StudyChecklist } from "@/components/tracks/StudyChecklist";
import { BeginnerModuleExperience } from "@/components/tracks/beginner/BeginnerModuleExperience";
import { otherBeginnerLessons } from "@/components/tracks/beginner/OtherBeginnerLessons";
import { WhatIsAIExperience } from "@/components/tracks/beginner/WhatIsAIExperience";
import { getServerLocale } from "@/lib/i18n/server";
import { localizeBeginnerLesson } from "@/lib/i18n/beginner-fr";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ track: string; module: string }>;
}

export async function generateStaticParams() {
  const params: { track: string; module: string }[] = [];
  for (const slug of getTrackSlugs()) {
    const track = getTrack(slug);
    if (!track) continue;
    for (const lesson of track.modules) {
      params.push({ track: slug, module: lesson.id });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props) {
  const { track, module: moduleId } = await params;
  const result = getModule(track as TrackSlug, moduleId);
  if (!result) return { title: "Module Not Found" };
  return { title: `${result.module.id}: ${result.module.title}` };
}

export default async function ModulePage({ params }: Props) {
  const { track: trackSlug, module: moduleId } = await params;
  const locale = getServerLocale();
  const fr = locale === "fr";
  const result = getModule(trackSlug as TrackSlug, moduleId, locale);
  if (!result) notFound();

  if (trackSlug === "beginner" && moduleId === "M1") {
    return <WhatIsAIExperience locale={locale} />;
  }

  const beginnerLesson = otherBeginnerLessons[moduleId];
  if (trackSlug === "beginner" && beginnerLesson) {
    return (
      <BeginnerModuleExperience
        lesson={localizeBeginnerLesson(beginnerLesson, locale)}
        locale={locale}
      />
    );
  }

  const { module: lesson, track, index, prev, next } = result;
  const relatedPapers = getAllPapers()
    .filter((paper) =>
      lesson.topics.some(
        (topic) =>
          paper.summary.toLowerCase().includes(topic.toLowerCase()) ||
          paper.category.toLowerCase().includes(topic.toLowerCase())
      )
    )
    .slice(0, 3);

  return (
    <section className="py-12 sm:py-16">
      <div className="container-wide">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-text-secondary"
        >
          <Link href="/tracks" className="no-underline hover:text-text">
            {fr ? "Parcours" : "Tracks"}
          </Link>
          <span>/</span>
          <Link
            href={`/tracks/${track.slug}`}
            className="no-underline hover:text-text"
          >
            {track.name}
          </Link>
          <span>/</span>
          <span className="text-text">{lesson.id}</span>
        </nav>

        <header className="mb-12 max-w-[880px]">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span
              className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
              style={{
                backgroundColor: `${track.color}16`,
                color: track.color,
              }}
            >
              Module {index + 1} {fr ? "sur" : "of"} {track.modules.length}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
              <Clock size={15} /> {lesson.time}
            </span>
          </div>
          <h1 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.93] tracking-[-0.03em]">
            {lesson.title}
          </h1>
          <p className="mt-6 max-w-[760px] text-lg leading-relaxed text-text-secondary">
            {lesson.description}
          </p>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_310px]">
          <div className="min-w-0">
            {lesson.requires && (
              <div className="mb-8 flex gap-3 rounded-2xl border border-border bg-surface-soft p-4 text-sm">
                <Lightbulb size={19} className="mt-0.5 shrink-0 text-accent" />
                <p>
                  <strong>{fr ? "Avant de commencer :" : "Before you begin:"}</strong>{" "}
                  {lesson.requires === "all" ? (
                    fr ? "Terminez les modules précédents afin d’aborder cette matière sur des bases solides." : "Complete the previous modules so this material has a firm base."
                  ) : (
                    <>
                      {fr ? "Assurez-vous de maîtriser" : "Be comfortable with"}{" "}
                      <Link
                        href={`/tracks/${track.slug}/${lesson.requires}`}
                        className="font-semibold text-accent"
                      >
                        Module {lesson.requires}
                      </Link>
                      .
                    </>
                  )}
                </p>
              </div>
            )}

            <div className="mb-12 rounded-[22px] border border-border bg-surface p-6 sm:p-8">
              <div className="eyebrow mb-4">{fr ? "Ce que vous saurez faire" : "What you will be able to do"}</div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.topics.map((topic) => (
                  <li key={topic} className="flex gap-2 text-sm leading-relaxed">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0"
                      style={{ color: track.color }}
                    />
                    {fr ? "Expliquer" : "Explain"} <strong>{topic}</strong> {fr ? "avec vos propres mots et le relier à l’idée centrale du module." : "in your own words and connect it to the module's main idea."}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-8">
                <div className="eyebrow mb-2">{fr ? "Carte de la leçon" : "Lesson map"}</div>
                <h2 className="font-display text-4xl">{fr ? "Construisez votre modèle mental" : "Build the mental model"}</h2>
                <p className="mt-3 max-w-[680px] text-sm leading-relaxed text-text-secondary">
                  {fr
                    ? "Progressez notion par notion. Après chaque section, faites une pause et tentez de l’expliquer sans consulter la page avant de la valider."
                    : "Move through one concept at a time. Pause after each section and explain it without looking before checking it off."}
                </p>
              </div>

              <div className="space-y-6">
                {lesson.topics.map((topic, topicIndex) => (
                  <article
                    key={topic}
                    className="rounded-[20px] border border-border bg-surface p-6 sm:p-8"
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: track.color }}
                      >
                        {topicIndex + 1}
                      </span>
                      <h3 className="text-xl font-bold">{topic}</h3>
                    </div>
                    <p className="leading-relaxed text-text-secondary">
                      {fr ? "Étudiez" : "Explore"} {topic.toLowerCase()} {fr ? "dans le cadre de" : "as part of"} {lesson.title.toLowerCase()}.
                      {fr
                        ? " Commencez par l’intuition, examinez ensuite le mécanisme, puis identifiez les situations où l’approche réussit ou atteint ses limites."
                        : " Focus first on the intuition, then the mechanism, and finally where the idea succeeds or breaks down in practice."}
                    </p>
                    <div className="mt-6 rounded-xl bg-surface-soft p-4 text-sm">
                      <strong>{fr ? "Question de rappel actif :" : "Retrieval prompt:"}</strong>{" "}
                      {fr ? `Comment expliqueriez-vous ${topic.toLowerCase()} à une personne qui maîtrise la notion précédente, mais n’a jamais rencontré celle-ci ?` : `How would you explain ${topic.toLowerCase()} to someone who understands the previous concept but has never encountered this one?`}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="my-10">
              <MathConnectionBox />
            </div>

            {relatedPapers.length > 0 && (
              <div className="mb-10">
                <div className="eyebrow mb-2">{fr ? "Pour aller plus loin" : "Go deeper"}</div>
                <h2 className="mb-5 font-display text-3xl">{fr ? "Articles associés" : "Related papers"}</h2>
                <div className="grid gap-3">
                  {relatedPapers.map((paper) => (
                    <Link
                      key={paper.slug}
                      href={`/library/${paper.slug}`}
                      className="card group flex items-center justify-between gap-4 p-4 no-underline"
                    >
                      <span>
                        <span className="block text-[15px] font-bold text-text">
                          {paper.title}
                        </span>
                        <span className="mt-1 block text-xs text-text-secondary">
                          {paper.authors} · {paper.year}
                        </span>
                      </span>
                      <ArrowRight
                        size={17}
                        className="shrink-0 text-text-secondary transition group-hover:translate-x-1"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            <StudyChecklist
              storageKey={`${track.slug}:${lesson.id}`}
              topics={lesson.topics}
              color={track.color}
            />
            <div className="rounded-[20px] border border-border bg-surface p-5">
              <div className="eyebrow mb-3">{fr ? "Rythme d’étude" : "Study rhythm"}</div>
              <ol className="space-y-3 text-sm text-text-secondary">
                <li><strong className="text-text">1.</strong> {fr ? "Lire pour saisir l’idée centrale." : "Read for the main idea."}</li>
                <li><strong className="text-text">2.</strong> {fr ? "Fermer la page et reformuler de mémoire." : "Close the page and recall it."}</li>
                <li><strong className="text-text">3.</strong> {fr ? "Revenir sur ce qui reste imprécis." : "Revisit what felt fuzzy."}</li>
                <li><strong className="text-text">4.</strong> {fr ? "Valider la notion une fois maîtrisée." : "Mark the concept complete."}</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/tracks/${track.slug}/${prev.id}`}
              className="btn btn-ghost justify-start"
            >
              <ArrowLeft size={16} /> {prev.id}: {prev.title}
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/tracks/${track.slug}/${next.id}`}
              className="btn btn-primary justify-end sm:justify-self-end"
            >
              {next.id}: {next.title} <ArrowRight size={16} />
            </Link>
          ) : (
            <Link
              href="/tracks"
              className="btn btn-primary justify-end sm:justify-self-end"
            >
              {fr ? "Choisir un autre parcours" : "Choose another track"} <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
