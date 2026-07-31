import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  Compass,
  Sigma,
} from "lucide-react";
import { getAllPapers, getAllTracks } from "@/lib/data";
import { TrackCard } from "@/components/tracks/TrackCard";
import { PaperCardCompact } from "@/components/papers/PaperCard";
import { getServerLocale } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

const principlesEn = [
  {
    icon: Compass,
    title: "One clear sequence",
    description:
      "Every concept earns its place. You always know what to learn now, why it matters, and what comes next.",
  },
  {
    icon: Sigma,
    title: "Math in context",
    description:
      "Meet the math at the exact moment an AI idea needs it, with a direct bridge from notation to intuition.",
  },
  {
    icon: BookOpen,
    title: "Research without the fog",
    description:
      "Landmark papers include plain-language context, prerequisites, and a reason to care before you open the PDF.",
  },
];

const principlesFr = [
  {
    icon: Compass,
    title: "Une progression lisible",
    description:
      "Chaque notion a une fonction précise. Vous savez toujours quoi étudier, pourquoi cela compte et quelle étape vient ensuite.",
  },
  {
    icon: Sigma,
    title: "Les mathématiques en contexte",
    description:
      "Les outils mathématiques apparaissent au moment où une idée d’IA en a besoin, avec un lien direct entre notation et intuition.",
  },
  {
    icon: BookOpen,
    title: "La recherche sans opacité",
    description:
      "Les articles majeurs sont accompagnés de leur contexte, de leurs prérequis et de leur intérêt avant même l’ouverture du PDF.",
  },
];

export default function HomePage() {
  const locale = getServerLocale();
  const fr = locale === "fr";
  const tracks = getAllTracks(locale);
  const featuredPapers = getAllPapers(locale).slice(0, 6);
  const principles = fr ? principlesFr : principlesEn;
  const copy = fr
    ? {
        eyebrow: "Un programme pour les esprits curieux",
        title: "Apprenez l’IA avec",
        titleAccent: "une carte, pas un flux.",
        intro: "Un parcours serein et structuré, des principes fondamentaux jusqu’à l’entraînement de modèles et à la lecture d’articles scientifiques, sans avoir à deviner l’étape suivante.",
        start: "Commencer par les bases",
        choose: "Choisir mon niveau",
        sequenced: "modules organisés",
        guided: "heures guidées",
        noHunt: "Aucune chasse aux liens",
        map: "Votre carte d’apprentissage",
        mapSubtitle: "De l’intuition à l’implémentation",
        modules: "modules",
        destination: "Destination",
        destinationText: "Comprendre le domaine, pas seulement les gros titres.",
        trailhead: "Choisissez votre point de départ",
        startWhere: "Commencez là où vous en êtes.",
        help: "M’aider à choisir",
        designed: "Conçu pour comprendre",
        connecting: "Moins accumuler. Davantage relier.",
        notes: "Repères scientifiques",
        worth: "Des articles qui méritent d’être compris",
        browse: "Parcourir la bibliothèque",
      }
    : {
        eyebrow: "A curriculum for curious minds",
        title: "Learn AI with",
        titleAccent: "a map, not a feed.",
        intro: "A calm, structured route from first principles to training models and reading research—without guessing what to learn next.",
        start: "Start from the beginning",
        choose: "Choose my level",
        sequenced: "sequenced modules",
        guided: "guided hours",
        noHunt: "No random link hunting",
        map: "Your learning map",
        mapSubtitle: "From intuition to implementation",
        modules: "modules",
        destination: "Destination",
        destinationText: "Read the field, not just the headlines.",
        trailhead: "Pick your trailhead",
        startWhere: "Start where you are.",
        help: "Help me choose",
        designed: "Designed for understanding",
        connecting: "Less collecting. More connecting.",
        notes: "Field notes",
        worth: "Papers worth understanding",
        browse: "Browse library",
      };
  const totalModules = tracks.reduce(
    (total, track) => total + track.modules.length,
    0
  );
  const totalHours = tracks.reduce((total, track) => total + track.hours, 0);

  return (
    <>
      <section className="hero-grid overflow-hidden pb-20 pt-16 sm:pt-24">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="eyebrow mb-5">{copy.eyebrow}</div>
            <h1 className="max-w-[720px] font-display text-[clamp(3.6rem,8vw,6.7rem)] leading-[0.9] tracking-[-0.04em]">
              {copy.title}
              <em className="block text-accent">{copy.titleAccent}</em>
            </h1>
            <p className="mt-7 max-w-[610px] text-lg leading-relaxed text-text-secondary sm:text-xl">
              {copy.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/tracks/beginner"
                className="btn btn-primary px-6 py-3 text-base"
              >
                {copy.start} <ArrowRight size={18} />
              </Link>
              <Link href="/tracks" className="btn btn-ghost px-6 py-3 text-base">
                {copy.choose}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <Check size={15} className="text-intermediate" /> {totalModules} {copy.sequenced}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={15} className="text-intermediate" /> {totalHours}+ {copy.guided}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={15} className="text-intermediate" /> {copy.noHunt}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -inset-8 -z-10 rounded-full bg-accent/10 blur-3xl" />
            <div className="rounded-[26px] border border-border bg-surface/90 p-5 shadow-[var(--shadow)] backdrop-blur">
              <div className="mb-7 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <div className="eyebrow">{copy.map}</div>
                  <div className="mt-1 text-sm text-text-secondary">
                    {copy.mapSubtitle}
                  </div>
                </div>
                <Braces size={21} className="text-accent" />
              </div>

              <div className="relative space-y-3">
                <div className="absolute bottom-8 left-[30px] top-8 w-px bg-border" />
                {tracks.map((track, index) => (
                  <Link
                    key={track.slug}
                    href={`/tracks/${track.slug}`}
                    className="group relative flex items-center gap-4 rounded-2xl border border-transparent p-3 no-underline transition hover:border-border hover:bg-surface-soft"
                  >
                    <span
                      className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm"
                      style={{ backgroundColor: track.color }}
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-text">
                        {track.name}
                      </span>
                      <span className="block truncate text-xs text-text-secondary">
                        {track.modules.length} {copy.modules} · {track.tagline}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-text-secondary transition group-hover:translate-x-1 group-hover:text-text"
                    />
                  </Link>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-text-primary p-4 text-bg">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] opacity-60">
                  {copy.destination}
                </div>
                <div className="mt-1 font-display text-2xl">
                  {copy.destinationText}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tracks" className="border-y border-border bg-surface/55 py-20">
        <div className="container-wide">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="eyebrow mb-3">{copy.trailhead}</div>
              <h2 className="max-w-[600px] font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">
                {copy.startWhere}
              </h2>
            </div>
            <Link href="/guides" className="text-sm font-semibold text-accent no-underline">
              {copy.help} <ArrowRight size={15} className="ml-1 inline" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {tracks.map((track, index) => (
              <TrackCard key={track.slug} track={track} step={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide">
          <div className="mx-auto mb-14 max-w-[680px] text-center">
            <div className="eyebrow mb-3">{copy.designed}</div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">
              {copy.connecting}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="card min-h-[230px]">
                <div className="mb-9 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon size={21} />
                  </span>
                  <span className="font-display text-2xl text-text-secondary/50">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20">
        <div className="container-wide">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <div className="eyebrow mb-2">{copy.notes}</div>
              <h2 className="font-display text-[2.5rem] leading-none">
                {copy.worth}
              </h2>
            </div>
            <Link href="/library" className="text-sm font-semibold text-accent no-underline">
              {copy.browse} <ArrowRight size={15} className="ml-1 inline" />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {featuredPapers.map((paper) => (
              <PaperCardCompact key={paper.slug} paper={paper} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
