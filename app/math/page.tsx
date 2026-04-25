import { getAllMathTopics } from "@/lib/data";
import { ExternalLink } from "lucide-react";

export const metadata = { title: "Math Foundations — AI Atlas" };

export default function MathPage() {
  const topics = getAllMathTopics();

  return (
    <section className="py-20">
      <div className="container-content">
        <h1 className="mb-3 font-display text-[40px]">Math Foundations</h1>
        <p className="mb-12 max-w-[560px] text-base leading-relaxed text-text-secondary">
          Every math concept introduced right when an AI concept needs it. Start with any topic —
          they&apos;re designed to be accessible with just high-school math.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {topics.map((topic) => (
            <div key={topic.slug} id={topic.slug} className="card">
              <h3 className="mb-2 text-lg font-semibold">{topic.title}</h3>
              <p className="mb-3 text-sm leading-relaxed text-text-secondary">{topic.description}</p>

              {/* AI Connection box */}
              <div className="mb-3 rounded-lg border border-border border-l-[3px] border-l-accent bg-bg p-3">
                <div className="mb-1 text-xs font-semibold text-accent">AI Connection</div>
                <p className="text-[13px] italic leading-snug text-text-secondary">
                  {topic.connection}
                </p>
              </div>

              {/* Subtopics */}
              <div className="mb-3">
                <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Topics covered
                </div>
                <ul className="ml-4 list-disc text-sm text-text-secondary">
                  {topic.subtopics.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              {/* Go deeper */}
              <div className="border-t border-border pt-3">
                <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Go deeper
                </div>
                <div className="flex flex-col gap-1">
                  {topic.goDeeper.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-accent no-underline hover:underline"
                    >
                      {link.name} <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-3 text-xs text-text-secondary">
                Used in: {topic.tracks.join(", ")} track{topic.tracks.length > 1 ? "s" : ""}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
