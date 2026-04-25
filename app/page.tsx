import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllTracks, getAllPapers } from "@/lib/data";
import { TrackCard } from "@/components/tracks/TrackCard";
import { PaperCardCompact } from "@/components/papers/PaperCard";

export default function HomePage() {
  const tracks = getAllTracks();
  const featuredPapers = getAllPapers().slice(0, 6);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────── */}
      <section className="pb-16 pt-24">
        <div className="container-content text-center">
          <h1 className="mb-5 font-display text-[clamp(40px,7vw,72px)] leading-[1.1] tracking-tight">
            Learn AI.<br />
            <em>In order.</em>
          </h1>
          <p className="mx-auto mb-8 max-w-[520px] text-lg leading-relaxed text-text-secondary">
            The internet has infinite AI content but no structure. This site gives you a clear path
            from curious beginner to reading research papers — with the math and code built in.
          </p>
          <a
            href="#tracks"
            className="btn btn-primary px-7 py-3.5 text-base no-underline"
          >
            Find your starting point <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* ── Track selector ────────────────────────────── */}
      <section id="tracks" className="py-12">
        <div className="container-wide">
          <div className="grid gap-5 md:grid-cols-3">
            {tracks.map((track) => (
              <TrackCard key={track.slug} track={track} />
            ))}
          </div>
          <div className="mt-5 text-center">
            <Link href="/guides" className="text-sm text-text-secondary no-underline hover:text-text">
              Not sure? Read the "Start Here" guide →
            </Link>
          </div>
        </div>
      </section>

      {/* ── What makes this different ─────────────────── */}
      <section className="py-20">
        <div className="container-wide">
          <h2 className="mb-12 text-center font-display text-[32px]">What makes this different</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: "📐",
                title: "Math when you need it",
                desc: "Every math concept introduced right when an AI concept requires it, with the connection made explicit. No abstract math for its own sake.",
              },
              {
                icon: "📄",
                title: "Papers with context",
                desc: "Landmark papers with plain-English summaries, difficulty levels, and what to understand before reading. Never dropped into the deep end.",
              },
              {
                icon: "🗺️",
                title: "Structured, not curated",
                desc: "Not another list of links. A sequence that builds understanding progressively — each concept prepared by everything that came before it.",
              },
            ].map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="mb-3 text-[28px]">{feature.icon}</div>
                <h3 className="mb-2 text-[17px] font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured papers ───────────────────────────── */}
      <section className="border-t border-border py-12">
        <div className="container-wide">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-[28px]">Featured papers</h2>
            <Link href="/library" className="text-sm font-medium text-accent no-underline">
              View all →
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-3">
            {featuredPapers.map((paper) => (
              <PaperCardCompact key={paper.slug} paper={paper} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
