import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Lock } from "lucide-react";
import { getModule, getTrackSlugs, getTrack, getAllPapers } from "@/lib/data";
import type { TrackSlug } from "@/lib/types";
import { TopicTag } from "@/components/ui/TopicTag";
import { MathConnectionBox } from "@/components/tracks/MathConnectionBox";

interface Props {
  params: Promise<{ track: string; module: string }>;
}

export async function generateStaticParams() {
  const params: { track: string; module: string }[] = [];
  for (const slug of getTrackSlugs()) {
    const track = getTrack(slug);
    if (!track) continue;
    for (const mod of track.modules) {
      params.push({ track: slug, module: mod.id });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props) {
  const { track, module: moduleId } = await params;
  const result = getModule(track as TrackSlug, moduleId);
  if (!result) return { title: "Module Not Found" };
  return { title: `${result.module.id}: ${result.module.title} — AI Atlas` };
}

export default async function ModulePage({ params }: Props) {
  const { track: trackSlug, module: moduleId } = await params;
  const result = getModule(trackSlug as TrackSlug, moduleId);
  if (!result) notFound();

  const { module: mod, track, prev, next } = result;

  // Find related papers
  const allPapers = getAllPapers();
  const relatedPapers = allPapers
    .filter((p) =>
      mod.topics.some(
        (topic) =>
          p.summary.toLowerCase().includes(topic.toLowerCase()) ||
          p.category.toLowerCase().includes(topic.toLowerCase())
      )
    )
    .slice(0, 3);

  return (
    <section className="py-20">
      <div className="container-content">
        {/* Breadcrumb */}
        <nav className="mb-6 text-[13px] text-text-secondary">
          <Link href="/" className="text-text-secondary no-underline hover:text-text">Home</Link>
          {" > "}
          <Link href="/tracks" className="text-text-secondary no-underline hover:text-text">Tracks</Link>
          {" > "}
          <Link href={`/tracks/${track.slug}`} className="text-text-secondary no-underline hover:text-text">
            {track.name}
          </Link>
          {" > "}
          <span className="text-text">{mod.id}</span>
        </nav>

        {/* Header */}
        <div className="mb-10 border-l-4 pl-5" style={{ borderColor: track.color }}>
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: track.color }}>
            {track.name} · {mod.id}
          </div>
          <h1 className="mb-2 font-display text-4xl leading-tight">{mod.title}</h1>
          <div className="flex items-center gap-3 text-sm text-text-secondary">
            <span className="flex items-center gap-1"><Clock size={14} /> {mod.time}</span>
          </div>
        </div>

        {/* Topics */}
        <div className="mb-8 flex flex-wrap gap-2">
          {mod.topics.map((topic) => <TopicTag key={topic} label={topic} />)}
        </div>

        {/* Prerequisites */}
        {mod.requires && (
          <div className="mb-8 rounded-xl border border-border bg-surface p-4 text-sm">
            <strong>Prerequisites:</strong> Before this module, make sure you understand{" "}
            {mod.requires === "all" ? (
              <span>all previous modules</span>
            ) : (
              <Link href={`/tracks/${track.slug}/${mod.requires}`} className="font-semibold text-accent">
                Module {mod.requires}
              </Link>
            )}
          </div>
        )}

        {/* Content */}
        <div className="mb-10 text-base leading-relaxed">
          <p className="mb-6">{mod.description}</p>
          <p className="mb-8 text-text-secondary">
            This module covers {mod.topics.length} key topics that build on each other
            sequentially. Take your time with each concept — understanding deeply at this
            stage pays dividends in every module that follows.
          </p>

          {mod.topics.map((topic, i) => (
            <div
              key={topic}
              className={`mb-8 pb-8 ${i < mod.topics.length - 1 ? "border-b border-border" : ""}`}
            >
              <h3 className="mb-3 text-xl font-semibold">{topic}</h3>
              <p className="text-text-secondary">
                A comprehensive exploration of {topic.toLowerCase()} and its role in{" "}
                {track.name.toLowerCase()}-level AI understanding. This topic connects
                directly to concepts you&apos;ll encounter in later modules and in the
                research literature.
              </p>
              {/* MDX content will be loaded here — see MDX_SETUP.md */}
            </div>
          ))}
        </div>

        {/* Math connection */}
        <div className="mb-10">
          <MathConnectionBox />
        </div>

        {/* Related papers */}
        {relatedPapers.length > 0 && (
          <div className="mb-10">
            <h3 className="mb-4 text-lg font-semibold">Related Papers</h3>
            <div className="flex flex-col gap-3">
              {relatedPapers.map((p) => (
                <Link
                  key={p.slug}
                  href={`/library/${p.slug}`}
                  className="card block p-4 no-underline"
                >
                  <div className="text-[15px] font-semibold text-text">{p.title}</div>
                  <div className="mt-1 text-[13px] text-text-secondary">
                    {p.authors} · {p.year}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Prev / Next navigation */}
        <div className="flex justify-between border-t border-border pt-8">
          {prev ? (
            <Link
              href={`/tracks/${track.slug}/${prev.id}`}
              className="btn btn-ghost no-underline"
            >
              <ArrowLeft size={16} /> {prev.id}: {prev.title}
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/tracks/${track.slug}/${next.id}`}
              className="btn btn-primary no-underline"
            >
              {next.id}: {next.title} <ArrowRight size={16} />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </section>
  );
}
