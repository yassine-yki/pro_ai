import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getAllPapers, getPaper, getRelatedPapers } from "@/lib/data";
import { getServerLocale } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPapers().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const paper = getPaper(slug);
  if (!paper) return { title: "Paper Not Found" };
  return { title: `${paper.title} — AI Atlas` };
}

export default async function PaperPage({ params }: Props) {
  const { slug } = await params;
  const locale = getServerLocale();
  const fr = locale === "fr";
  const paper = getPaper(slug, locale);
  if (!paper) notFound();

  const related = getRelatedPapers(slug, 3, locale);

  return (
    <section className="py-20">
      <div className="container-content">
        <Link
          href="/library"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-text-secondary no-underline hover:text-text"
        >
          <ArrowLeft size={16} /> {fr ? "Bibliothèque d’articles" : "Paper Library"}
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="tag tag-accent">{paper.category}</span>
            <span className="tag">{paper.difficulty}</span>
          </div>
          <h1 className="mb-3 font-display text-[32px] leading-snug">{paper.title}</h1>
          <div className="text-[15px] text-text-secondary">
            {paper.authors} · {paper.year}
          </div>
        </div>

        {/* External links */}
        {paper.arxiv && (
          <div className="mb-8 flex flex-wrap gap-3">
            <a
              href={`https://arxiv.org/abs/${paper.arxiv}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost no-underline"
            >
              📄 arXiv PDF <ExternalLink size={14} />
            </a>
            <a
              href={`https://paperswithcode.com/search?q=${encodeURIComponent(paper.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost no-underline"
            >
              💻 Papers With Code <ExternalLink size={14} />
            </a>
          </div>
        )}

        {/* Summary */}
        <div className="mb-10">
          <h2 className="mb-3 text-lg font-semibold">{fr ? "Synthèse" : "Plain-English Summary"}</h2>
          <p className="text-base leading-relaxed text-text-secondary">{paper.summary}</p>
        </div>

        {/* Impact */}
        <div className="mb-10">
          <h2 className="mb-3 text-lg font-semibold">{fr ? "Pourquoi cet article est important" : "Why This Paper Matters"}</h2>
          <p className="text-base leading-relaxed text-text-secondary">{paper.impact}</p>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="border-t border-border pt-8">
            <h2 className="mb-4 text-lg font-semibold">{fr ? "Poursuivre la lecture" : "Read Next"}</h2>
            <div className="flex flex-col gap-3">
              {related.map((p) => (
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
      </div>
    </section>
  );
}
