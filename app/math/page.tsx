import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, Sparkles } from "lucide-react";

import { getAllMathTopics } from "@/lib/data";
import { getServerLocale } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Math Foundations — AI Atlas",
  description:
    "Visual, interactive math lessons that connect each idea to modern AI.",
};

export default function MathPage() {
  const locale = getServerLocale();
  const fr = locale === "fr";
  const topics = getAllMathTopics(locale);

  return (
    <main>
      <header className="hero-grid border-b border-border py-16 sm:py-24">
        <div className="container-wide">
          <div className="eyebrow mb-5 flex items-center gap-2">
            <Sparkles size={14} />
            {fr ? "Apprendre en observant et en expérimentant" : "Learn by seeing and doing"}
          </div>
          <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <h1 className="max-w-[800px] font-display text-[clamp(3.6rem,9vw,7rem)] leading-[0.88] tracking-[-0.035em]">
                {fr ? "Les mathématiques pour celles et ceux" : "Math for people"}
                <br />
                {fr ? "qui construisent l’IA." : "building AI."}
              </h1>
              <p className="mt-7 max-w-[620px] text-lg leading-relaxed text-text-secondary">
                {fr
                  ? "Partez de l’intuition, manipulez la notion, puis introduisez les symboles. Chaque leçon relie les mathématiques à un calcul réellement effectué par un modèle."
                  : "Start with intuition, make the idea move, then work through the symbols. Every lesson connects the mathematics to something a real model computes."}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 rounded-[22px] border border-border bg-surface/80 p-4 text-center backdrop-blur">
              <div>
                <div className="font-display text-3xl">6</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  {fr ? "Notions" : "Topics"}
                </div>
              </div>
              <div className="border-x border-border">
                <div className="font-display text-3xl">8</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  {fr ? "Activités" : "Interactives"}
                </div>
              </div>
              <div>
                <div className="font-display text-3xl">0</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  {fr ? "Prérequis" : "Prereqs"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-16 sm:py-20">
        <div className="container-wide">
          <div className="mb-9 flex items-end justify-between gap-6">
            <div>
              <div className="eyebrow mb-2">{fr ? "Programme" : "Curriculum"}</div>
              <h2 className="font-display text-4xl sm:text-5xl">
                {fr ? "Choisissez votre point de départ" : "Choose a starting point"}
              </h2>
            </div>
            <p className="hidden max-w-[330px] text-sm leading-relaxed text-text-secondary md:block">
              {fr
                ? "Six leçons complètes relient l’intuition mathématique aux calculs employés par les systèmes d’IA modernes."
                : "Six complete lessons connect mathematical intuition to the calculations used by modern AI systems."}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {topics.map((topic, index) => {
              const featured = topic.slug === "linear-algebra";

              return (
                <article
                  key={topic.slug}
                  id={topic.slug}
                  className={`card relative overflow-hidden ${
                    featured ? "border-accent/35 md:col-span-2" : ""
                  }`}
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-2 font-mono text-[10px] text-text-secondary">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <h3 className="font-display text-3xl">{topic.title}</h3>
                    </div>
                    <span className={`tag ${featured ? "tag-accent" : ""}`}>
                      {fr ? "Leçon complète" : "Full lesson"}
                    </span>
                  </div>

                  <p className="mb-3 text-sm leading-relaxed text-text-secondary">
                    {topic.description}
                  </p>

                  <div className="mb-3 rounded-lg border border-border border-l-[3px] border-l-accent bg-bg p-3">
                    <div className="mb-1 text-xs font-semibold text-accent">
                      {fr ? "Lien avec l’IA" : "AI Connection"}
                    </div>
                    <p className="text-[13px] italic leading-snug text-text-secondary">
                      {topic.connection}
                    </p>
                  </div>

                  <div className="mb-3">
                    <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                      {fr ? "Notions abordées" : "Topics covered"}
                    </div>
                    <ul className="ml-4 list-disc text-sm text-text-secondary">
                      {topic.subtopics.map((subtopic) => (
                        <li key={subtopic}>{subtopic}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-3">
                    <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                      {fr ? "Pour aller plus loin" : "Go deeper"}
                    </div>
                    <div className="flex flex-col gap-1">
                      {topic.goDeeper.map((resource) => (
                        <a
                          key={resource.url}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-accent no-underline hover:underline"
                        >
                          {resource.name} <ExternalLink size={12} />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-text-secondary">
                    {fr ? "Mobilisé dans les parcours" : "Used in"}: {topic.tracks.join(", ")}
                    {!fr && <> track{topic.tracks.length > 1 ? "s" : ""}</>}
                  </div>

                  <Link
                    href={`/math/${topic.slug}`}
                    className="btn btn-primary mt-6 w-full sm:w-auto"
                  >
                    <BookOpen size={16} />
                    {fr ? "Commencer la leçon visuelle" : "Start visual lesson"}
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
