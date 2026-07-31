"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  Database,
  Eye,
  Lightbulb,
  MessageSquareText,
  Music2,
  Network,
  Recycle,
  RotateCcw,
  ScanSearch,
  Sparkles,
  Sprout,
  Target,
  Trophy,
  WandSparkles,
  Zap,
} from "lucide-react";

import {
  KnowledgeCheck,
  type KnowledgeQuestion,
} from "@/components/math/KnowledgeCheck";
import type { Locale } from "@/lib/i18n/config";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const challengeItems = [
  {
    title: "A motion-sensor light",
    detail: "It turns on whenever its sensor detects movement.",
    answer: "rules",
    explanation:
      "This is fixed automation. A person wrote the rule: if motion is detected, switch on.",
    icon: Zap,
  },
  {
    title: "An email spam filter",
    detail: "It improves by studying messages people marked as spam.",
    answer: "learns",
    explanation:
      "This uses machine learning. It finds patterns from labeled examples instead of relying only on hand-written rules.",
    icon: MessageSquareText,
  },
  {
    title: "A pocket calculator",
    detail: "It follows exact arithmetic instructions when you press buttons.",
    answer: "rules",
    explanation:
      "A calculator is powerful automation, but it does not learn patterns or adapt from examples.",
    icon: Target,
  },
  {
    title: "A music recommender",
    detail: "It changes suggestions based on listening behavior.",
    answer: "learns",
    explanation:
      "This is a learned system. It estimates what you may enjoy from patterns across users, songs, and past choices.",
    icon: Music2,
  },
] as const;

const answerLabels = {
  learns: "Learns patterns",
  rules: "Follows fixed rules",
} as const;

const challengeItemsFr = [
  { ...challengeItems[0], title: "Une lampe à détecteur de mouvement", detail: "Elle s’allume dès que son capteur détecte un mouvement.", explanation: "Il s’agit d’une automatisation fixe : une personne a défini la règle « si un mouvement est détecté, allumer la lampe »." },
  { ...challengeItems[1], title: "Un filtre anti-spam", detail: "Il progresse en étudiant les messages que les utilisateurs ont signalés comme indésirables.", explanation: "Ce système utilise le Machine Learning : il estime des régularités à partir d’exemples labellisés plutôt que de dépendre uniquement de règles écrites à la main." },
  { ...challengeItems[2], title: "Une calculatrice de poche", detail: "Elle exécute des instructions arithmétiques précises lorsque vous appuyez sur ses touches.", explanation: "Une calculatrice est une automatisation puissante, mais elle n’apprend aucune régularité et ne s’adapte pas à partir d’exemples." },
  { ...challengeItems[3], title: "Un système de recommandation musicale", detail: "Il modifie ses suggestions en fonction des habitudes d’écoute.", explanation: "Il s’agit d’un système appris : il estime ce qui pourrait vous plaire à partir des utilisateurs, des morceaux et des choix passés." },
] as const;

function AIOrNotChallenge() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const items = fr ? challengeItemsFr : challengeItems;
  const labels = fr
    ? { learns: "Apprend des régularités", rules: "Suit des règles fixes" }
    : answerLabels;
  const correct = Object.entries(answers).filter(
    ([index, answer]) => items[Number(index)].answer === answer
  ).length;
  const complete = Object.keys(answers).length === items.length;

  return (
    <div className="overflow-hidden rounded-[26px] border border-purple-300/25 bg-surface shadow-[0_24px_80px_rgba(55,27,110,0.14)]">
      <div className="flex items-center justify-between gap-4 border-b border-border p-5">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
            {fr ? "Question d’ouverture" : "Opening challenge"}
          </div>
          <h2 className="mt-1 text-lg font-bold">{fr ? "IA ou règles fixes ?" : "AI or fixed rules?"}</h2>
        </div>
        <div className="rounded-full bg-beginner/10 px-3 py-1 text-xs font-bold text-beginner">
          {Object.keys(answers).length}/{items.length}
        </div>
      </div>

      <div className="grid gap-3 p-4 sm:p-5">
        {items.map((item, index) => {
          const Icon = item.icon;
          const selected = answers[index];
          const isCorrect = selected === item.answer;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-bg p-4"
            >
              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-beginner/10 text-beginner">
                  <Icon size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    {item.detail}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {(Object.keys(answerLabels) as Array<keyof typeof answerLabels>).map(
                  (answer) => (
                    <button
                      key={answer}
                      type="button"
                      onClick={() =>
                        setAnswers((current) => ({
                          ...current,
                          [index]: answer,
                        }))
                      }
                      className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        selected === answer
                          ? "border-beginner bg-beginner text-white"
                          : "border-border bg-surface text-text-secondary hover:border-beginner/50 hover:text-text"
                      }`}
                    >
                      {labels[answer]}
                    </button>
                  )
                )}
              </div>

              {selected && (
                <div
                  className={`mt-3 rounded-xl p-3 text-xs leading-relaxed ${
                    isCorrect
                      ? "bg-intermediate/10 text-intermediate"
                      : "bg-advanced/10 text-advanced"
                  }`}
                >
                  <strong>{isCorrect ? fr ? "Exact." : "Exactly." : fr ? "Examinez à nouveau l’indice." : "Look again."}</strong>{" "}
                  {item.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {complete && (
        <div className="flex items-center justify-between gap-3 border-t border-border bg-beginner/5 p-5">
          <div>
            <div className="text-sm font-bold">
              {correct === items.length
                ? fr ? "Distinction parfaitement comprise." : "Perfect distinction."
                : fr ? `${correct} réponses correctes sur ${items.length}` : `${correct} of ${items.length} correct`}
            </div>
            <p className="text-xs text-text-secondary">
              {fr ? "L’indice essentiel consiste à déterminer si le comportement a été appris à partir d’exemples." : "The important clue is whether behavior was learned from examples."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="btn btn-ghost shrink-0"
          >
            <RotateCcw size={14} /> {fr ? "Recommencer" : "Retry"}
          </button>
        </div>
      )}
    </div>
  );
}

function LearningLoopPlayground() {
  const [examples, setExamples] = useState(6);
  const [noise, setNoise] = useState(20);
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const confidence = Math.max(
    51,
    Math.min(97, 54 + examples * 2.3 - noise * 0.28)
  );
  const prediction = noise > 65 && examples < 9
    ? fr ? "Incertain" : "Uncertain"
    : fr ? "Pomme" : "Apple";

  return (
    <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
      <div className="border-b border-border p-5 sm:p-6">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
          {fr ? "À vous d’essayer" : "Try it"}
        </div>
        <h3 className="mt-1 text-xl font-bold">{fr ? "Entraînez un petit trieur de fruits" : "Teach a tiny fruit sorter"}</h3>
        <p className="mt-2 max-w-[620px] text-sm text-text-secondary">
          {fr ? "Fournissez des exemples au modèle, puis dégradez leur qualité. Observez l’évolution de sa confiance." : "Give the model examples, then make the examples messier. Watch its confidence change."}
        </p>
      </div>

      <div className="grid gap-6 bg-bg p-5 sm:p-6 lg:grid-cols-[1fr_210px]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
              {fr ? "Exemples d’entraînement" : "Training examples"}
            </span>
            <span className="tag tag-accent">{examples} {fr ? "exemples" : "examples"}</span>
          </div>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {Array.from({ length: 20 }).map((_, index) => {
              const visible = index < examples;
              const apple = index % 2 === 0;
              const noisy = visible && index < Math.round((noise / 100) * examples);
              return (
                <div
                  key={index}
                  className={`flex aspect-square items-center justify-center rounded-full border text-[10px] font-black transition-all ${
                    visible
                      ? apple
                        ? "border-red-400/40 bg-red-400/15 text-red-600 dark:text-red-300"
                        : "border-amber-400/40 bg-amber-400/15 text-amber-700 dark:text-amber-300"
                      : "scale-90 border-border bg-surface opacity-25"
                  }`}
                  title={
                    visible
                      ? `${apple ? "Apple" : "Orange"} example${noisy ? " with a confusing feature" : ""}`
                      : "Add more examples with the slider"
                  }
                >
                  {visible ? (noisy ? "?" : apple ? "A" : "O") : ""}
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-semibold text-text-secondary">
              {fr ? "Nombre d’exemples" : "Number of examples"}: {examples}
              <input
                type="range"
                min="2"
                max="20"
                value={examples}
                onChange={(event) => setExamples(Number(event.target.value))}
                className="mt-3 w-full accent-beginner"
              />
            </label>
            <label className="text-xs font-semibold text-text-secondary">
              {fr ? "Données bruitées" : "Messy data"}: {noise}%
              <input
                type="range"
                min="0"
                max="80"
                step="5"
                value={noise}
                onChange={(event) => setNoise(Number(event.target.value))}
                className="mt-3 w-full accent-beginner"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-beginner/20 bg-beginner/5 p-5 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-dashed border-beginner/35 bg-surface text-3xl">
            🍎
          </div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-beginner">
            {fr ? "Nouvel objet" : "New object"}
          </div>
          <div className="mt-1 text-2xl font-bold">{prediction}</div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-beginner transition-all"
              style={{ width: `${confidence}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-text-secondary">
            {confidence.toFixed(0)}% {fr ? "de confiance" : "confidence"}
          </div>
        </div>
      </div>

      <div className="grid border-t border-border sm:grid-cols-3">
        {[
          [Database, fr ? "1. Exemples" : "1. Examples", fr ? "Présenter des pommes et oranges labellisées" : "Show labeled apples and oranges"],
          [Network, fr ? "2. Régularité" : "2. Pattern", fr ? "Apprendre des différences utiles" : "Learn useful differences"],
          [Sparkles, fr ? "3. Prédiction" : "3. Prediction", fr ? "Classer un nouvel objet" : "Classify something new"],
        ].map(([Icon, title, text], index) => {
          const StepIcon = Icon as typeof Database;
          return (
            <div
              key={title as string}
              className={`p-4 ${index > 0 ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}
            >
              <StepIcon size={17} className="mb-2 text-beginner" />
              <div className="text-xs font-bold">{title as string}</div>
              <div className="mt-1 text-[11px] text-text-secondary">
                {text as string}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const capabilities = [
  {
    id: "see",
    label: "Perceive",
    icon: Eye,
    color: "#3C52D9",
    input: "Pixels from a camera",
    output: "“A bicycle is ahead”",
    example: "Photo tagging, medical scans, quality inspection",
  },
  {
    id: "predict",
    label: "Predict",
    icon: ScanSearch,
    color: "#059669",
    input: "Past events and current signals",
    output: "“Demand may rise tomorrow”",
    example: "Forecasting, fraud alerts, maintenance",
  },
  {
    id: "language",
    label: "Use language",
    icon: MessageSquareText,
    color: "#D97706",
    input: "Text or speech",
    output: "A summary, answer, or translation",
    example: "Chatbots, transcription, search",
  },
  {
    id: "create",
    label: "Generate",
    icon: WandSparkles,
    color: "#DB2777",
    input: "A prompt and learned patterns",
    output: "New text, images, audio, or code",
    example: "Creative tools, prototyping, assistants",
  },
] as const;

const capabilitiesFr = [
  { ...capabilities[0], label: "Percevoir", input: "Pixels issus d’une caméra", output: "« Un vélo se trouve devant »", example: "Annotation d’images, imagerie médicale, contrôle qualité" },
  { ...capabilities[1], label: "Prédire", input: "Événements passés et signaux actuels", output: "« La demande pourrait augmenter demain »", example: "Prévision, détection de fraude, maintenance" },
  { ...capabilities[2], label: "Traiter le langage", input: "Texte ou parole", output: "Un résumé, une réponse ou une traduction", example: "Chatbots, transcription, recherche" },
  { ...capabilities[3], label: "Générer", input: "Un prompt et des régularités apprises", output: "Nouveau texte, image, son ou code", example: "Outils créatifs, prototypage, assistants" },
] as const;

function CapabilityExplorer() {
  const [selected, setSelected] = useState(0);
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const localizedCapabilities = fr ? capabilitiesFr : capabilities;
  const capability = localizedCapabilities[selected];
  const Icon = capability.icon;

  return (
    <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
      <div className="grid grid-cols-2 border-b border-border sm:grid-cols-4">
        {localizedCapabilities.map((item, index) => {
          const ItemIcon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(index)}
              className={`flex items-center justify-center gap-2 border-border px-3 py-4 text-xs font-bold transition ${
                index > 0 ? "border-l" : ""
              } ${selected === index ? "bg-surface-soft text-text" : "text-text-secondary hover:bg-bg"}`}
            >
              <ItemIcon size={16} style={{ color: item.color }} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[180px_1fr] md:items-center">
        <div
          className="mx-auto flex h-40 w-40 items-center justify-center rounded-[38px]"
          style={{
            background: `color-mix(in srgb, ${capability.color} 12%, var(--surface))`,
            color: capability.color,
          }}
        >
          <Icon size={62} strokeWidth={1.4} />
        </div>
        <div>
          <div className="eyebrow" style={{ color: capability.color }}>
            {fr ? "Capacité d’IA" : "AI capability"}
          </div>
          <h3 className="mt-2 font-display text-4xl">{capability.label}</h3>
          <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="rounded-xl bg-bg p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                {fr ? "Entrée" : "Input"}
              </div>
              <div className="mt-1 text-sm font-semibold">{capability.input}</div>
            </div>
            <ArrowRight className="mx-auto rotate-90 text-text-secondary sm:rotate-0" size={18} />
            <div className="rounded-xl bg-bg p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                {fr ? "Sortie" : "Output"}
              </div>
              <div className="mt-1 text-sm font-semibold">{capability.output}</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-text-secondary">
            <strong className="text-text">{fr ? "Exemples :" : "Examples:"}</strong> {capability.example}
          </p>
        </div>
      </div>
    </div>
  );
}

const missions = [
  {
    id: "recycling",
    title: "Sort recycling",
    icon: Recycle,
    task: "Classify an object as paper, glass, plastic, or waste.",
    data: "Photos labeled by recycling experts",
    metric: "Percentage sorted into the correct bin",
  },
  {
    id: "plants",
    title: "Spot plant disease",
    icon: Sprout,
    task: "Recognize visible signs of disease on a leaf.",
    data: "Leaf photos reviewed by plant specialists",
    metric: "Diseased plants found without too many false alarms",
  },
  {
    id: "music",
    title: "Suggest music",
    icon: Music2,
    task: "Rank songs a listener may want to hear next.",
    data: "Listening history, skips, likes, and song features",
    metric: "Useful recommendations—not just more listening time",
  },
] as const;

const missionsFr = [
  { ...missions[0], title: "Trier les déchets", task: "Classer un objet comme papier, verre, plastique ou déchet non recyclable.", data: "Photographies labellisées par des spécialistes du recyclage", metric: "Proportion d’objets placés dans le bac approprié" },
  { ...missions[1], title: "Détecter une maladie végétale", task: "Reconnaître les signes visibles d’une maladie sur une feuille.", data: "Photographies de feuilles examinées par des spécialistes", metric: "Plantes malades détectées sans produire trop de fausses alertes" },
  { ...missions[2], title: "Recommander de la musique", task: "Classer les morceaux qu’une personne pourrait souhaiter écouter ensuite.", data: "Historique d’écoute, morceaux ignorés, likes et caractéristiques audio", metric: "Recommandations pertinentes, et non simple augmentation du temps d’écoute" },
] as const;

function MissionBuilder() {
  const [selected, setSelected] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const localizedMissions = fr ? missionsFr : missions;
  const mission = localizedMissions[selected];
  const Icon = mission.icon;

  return (
    <div className="overflow-hidden rounded-[26px] border border-beginner/25 bg-surface shadow-[0_20px_70px_rgba(124,58,237,0.12)]">
      <div className="border-b border-border bg-beginner/5 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-beginner">
          <Trophy size={16} />
          {fr ? "Mission finale" : "Final mission"}
        </div>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">
          {fr ? "Concevez votre premier système d’IA" : "Design your first AI system"}
        </h2>
        <p className="mt-3 max-w-[650px] text-sm leading-relaxed text-text-secondary">
          {fr ? "Choisissez un problème. Votre fiche de mission reliera la tâche, les exemples nécessaires à l’apprentissage et les preuves permettant d’évaluer le système." : "Choose a problem. Your mission brief will connect the task, the examples needed to learn, and the evidence that the system works."}
        </p>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-3 sm:p-7">
        {localizedMissions.map((item, index) => {
          const ItemIcon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelected(index);
                setRevealed(false);
              }}
              className={`rounded-2xl border p-5 text-left transition ${
                selected === index
                  ? "border-beginner bg-beginner/10"
                  : "border-border bg-bg hover:border-beginner/40"
              }`}
            >
              <ItemIcon
                size={25}
                className={selected === index ? "text-beginner" : "text-text-secondary"}
              />
              <div className="mt-4 font-bold">{item.title}</div>
            </button>
          );
        })}
      </div>

      <div className="border-t border-border p-5 sm:p-7">
        {!revealed ? (
          <div className="flex flex-col items-center rounded-2xl bg-bg px-6 py-10 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-beginner/10 text-beginner">
              <Icon size={30} />
            </span>
            <h3 className="mt-4 text-xl font-bold">{mission.title}</h3>
            <p className="mt-2 max-w-[430px] text-sm text-text-secondary">
              {fr ? "Réfléchissez un instant : que doit faire le système, à partir de quels exemples apprendra-t-il et comment sa réussite sera-t-elle établie ?" : "Think for a moment: what should it do, what examples would it learn from, and how would you know it works?"}
            </p>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="btn btn-primary mt-6"
            >
              {fr ? "Construire la fiche de mission" : "Build mission brief"} <Sparkles size={16} />
            </button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              [fr ? "La tâche" : "The task", mission.task],
              [fr ? "Données d’apprentissage" : "Learning data", mission.data],
              [fr ? "Critère de réussite" : "Success means", mission.metric],
            ].map(([label, text], index) => (
              <div key={label} className="rounded-2xl bg-bg p-5">
                <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-beginner text-xs font-bold text-white">
                  {index + 1}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-beginner">
                  {label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {text}
                </p>
              </div>
            ))}
            <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-intermediate/25 bg-intermediate/10 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-intermediate text-white">
                  <Check size={20} strokeWidth={3} />
                </span>
                <div>
                  <div className="font-bold text-intermediate">{fr ? "Mission terminée" : "Mission complete"}</div>
                  <div className="text-xs text-text-secondary">
                    {fr ? "Vous avez défini une tâche, une source de données et un critère de réussite." : "You defined a task, data source, and success measure."}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRevealed(false)}
                className="btn btn-ghost"
              >
                <RotateCcw size={14} /> {fr ? "Essayer une autre mission" : "Try another"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const beginnerQuestions: KnowledgeQuestion[] = [
  {
    prompt: "What most clearly distinguishes machine learning from fixed automation?",
    options: [
      "It learns behavior from examples",
      "It always uses a robot",
      "It never makes mistakes",
    ],
    answer: 0,
    explanation:
      "Machine learning estimates useful patterns from data instead of requiring a person to specify every decision rule.",
  },
  {
    prompt: "What does narrow AI mean?",
    options: [
      "A system built for particular capabilities or domains",
      "A system with no data",
      "A system that thinks exactly like a person",
    ],
    answer: 0,
    explanation:
      "Narrow AI can be highly capable, but it is built and evaluated for a limited set of tasks or domains.",
  },
  {
    prompt: "What should an AI mission define before training begins?",
    options: [
      "A task, useful data, and a success measure",
      "Only the model's name",
      "A promise of perfect accuracy",
    ],
    answer: 0,
    explanation:
      "A clear task, representative data, and an appropriate measure of success make the system's goal testable.",
  },
];

const beginnerQuestionsFr: KnowledgeQuestion[] = [
  {
    prompt: "Qu’est-ce qui distingue le plus clairement le Machine Learning d’une automatisation à règles fixes ?",
    options: ["Le comportement est appris à partir d’exemples", "Il utilise toujours un robot", "Il ne commet jamais d’erreur"],
    answer: 0,
    explanation: "Le Machine Learning estime des régularités utiles à partir des données, au lieu d’exiger qu’une personne décrive chaque règle de décision.",
  },
  {
    prompt: "Que désigne une IA spécialisée, ou Narrow AI ?",
    options: ["Un système conçu pour des capacités ou des domaines particuliers", "Un système qui n’utilise aucune donnée", "Un système qui pense exactement comme une personne"],
    answer: 0,
    explanation: "Une IA spécialisée peut être très performante, mais elle est conçue et évaluée pour un ensemble limité de tâches ou de domaines.",
  },
  {
    prompt: "Que faut-il définir avant d’entraîner un système d’IA ?",
    options: ["Une tâche, des données pertinentes et un critère de réussite", "Uniquement le nom du modèle", "La promesse d’une accuracy parfaite"],
    answer: 0,
    explanation: "Une tâche claire, des données représentatives et un critère de réussite adapté rendent l’objectif du système réellement testable.",
  },
];

const chapters = [
  ["idea", "The big idea"],
  ["learning", "How learning works"],
  ["capabilities", "What AI can do"],
  ["mission", "Your mission"],
] as const;

const chaptersFr = [
  ["idea", "L’idée centrale"],
  ["learning", "Comment fonctionne l’apprentissage"],
  ["capabilities", "Ce que l’IA sait faire"],
  ["mission", "Votre mission"],
] as const;

function JourneyChapter({
  id,
  number,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-14 sm:py-20">
      <div className="mb-9 grid gap-4 sm:grid-cols-[48px_1fr]">
        <span className="font-mono text-xs text-text-secondary/60">{number}</span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
            {eyebrow}
          </div>
          <h2 className="mt-2 max-w-[720px] font-display text-[clamp(2.7rem,6vw,4.5rem)] leading-[0.95]">
            {title}
          </h2>
          <p className="mt-5 max-w-[650px] text-base leading-relaxed text-text-secondary">
            {intro}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

export function WhatIsAIExperience({ locale }: { locale: Locale }) {
  const [journeyOpen, setJourneyOpen] = useState(false);
  const fr = locale === "fr";
  const localizedChapters = fr ? chaptersFr : chapters;
  const chapterCount = localizedChapters.length;
  const duration = useMemo(() => "15 min", []);

  return (
    <main>
      <header className="hero-grid border-b border-border pb-14 pt-8 sm:pb-20">
        <div className="container-wide">
          <nav
            aria-label={fr ? "Fil d’Ariane" : "Breadcrumb"}
            className="mb-9 flex flex-wrap items-center gap-2 text-xs font-semibold text-text-secondary"
          >
            <Link href="/tracks" className="no-underline hover:text-text">
              {fr ? "Parcours" : "Tracks"}
            </Link>
            <span>/</span>
            <Link href="/tracks/beginner" className="no-underline hover:text-text">
              {fr ? "Débutant" : "Beginner"}
            </Link>
            <span>/</span>
            <span className="text-text">M1</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(430px,0.7fr)] lg:items-center">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="tag border-beginner/30 bg-beginner/10 text-beginner">
                  {fr ? "Débutant" : "Beginner"} · Mission 01
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary">
                  <Clock3 size={14} /> {duration}
                </span>
              </div>
              <h1 className="max-w-[720px] font-display text-[clamp(4rem,10vw,8rem)] leading-[0.82] tracking-[-0.04em]">
                {fr ? "Qu’est-ce que" : "What is"}
                <br />
                <em className="text-beginner">{fr ? "l’IA ?" : "AI?"}</em>
              </h1>
              <p className="mt-7 max-w-[610px] text-lg leading-relaxed text-text-secondary">
                {fr
                  ? "Vous utilisez déjà l’IA au quotidien. L’enjeu consiste maintenant à reconnaître où elle commence, où s’arrête l’automatisation classique et ce qui permet à une machine d’apprendre."
                  : "You already use AI every day. The interesting part is learning to see where it begins, where ordinary automation ends, and what makes a machine capable of learning."}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#idea" className="btn btn-primary">
                  {fr ? "Commencer l’activité" : "Start the challenge"} <ArrowRight size={16} />
                </a>
                <button
                  type="button"
                  onClick={() => setJourneyOpen((current) => !current)}
                  className="btn btn-ghost lg:hidden"
                >
                  {fr ? "Voir le parcours" : "View journey"}
                </button>
              </div>
            </div>

            <AIOrNotChallenge />
          </div>
        </div>
      </header>

      <div className="sticky top-[68px] z-30 border-b border-border bg-bg/90 backdrop-blur">
        <div className="container-wide">
          <nav
            aria-label={fr ? "Progression du module" : "Module journey"}
            className={`${journeyOpen ? "flex" : "hidden"} gap-1 overflow-x-auto py-3 lg:flex`}
          >
            {localizedChapters.map(([id, label], index) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setJourneyOpen(false)}
                className="flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-text-secondary no-underline transition hover:bg-surface hover:text-beginner"
              >
                <span className="font-mono text-[10px] opacity-55">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container-content">
        <JourneyChapter
          id="idea"
          number="01"
          eyebrow={fr ? "Une définition en une phrase" : "One-sentence definition"}
          title={fr ? "L’IA consiste à concevoir des machines capables d’accomplir des tâches dites intelligentes" : "AI is the craft of making machines perform intelligent tasks"}
          intro={fr ? "Ces tâches comprennent notamment la reconnaissance d’objets, le traitement du langage, la prédiction, la génération de contenu et le choix d’actions." : "Those tasks include recognizing objects, understanding language, predicting what may happen, generating new material, and choosing actions."}
        >
          <div className="rounded-[24px] border border-beginner/25 bg-gradient-to-br from-beginner/10 via-surface to-surface p-6 sm:p-9">
            <div className="grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  {fr ? "Programmation classique" : "Traditional programming"}
                </div>
                <div className="mt-3 text-2xl font-bold">{fr ? "Règles + entrée" : "Rules + input"}</div>
                <p className="mt-2 text-sm text-text-secondary">
                  {fr ? "Une personne écrit la procédure ; la machine l’exécute." : "Humans write the procedure. The machine executes it."}
                </p>
              </div>
              <ChevronRight className="mx-auto rotate-90 text-beginner md:rotate-0" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  Machine Learning
                </div>
                <div className="mt-3 text-2xl font-bold">{fr ? "Exemples + feedback" : "Examples + feedback"}</div>
                <p className="mt-2 text-sm text-text-secondary">
                  {fr ? "La machine estime une régularité utile pour la tâche." : "The machine finds a useful pattern for the task."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-3 rounded-2xl border border-border bg-surface-soft p-5 text-sm leading-relaxed text-text-secondary">
            <Lightbulb size={20} className="mt-0.5 shrink-0 text-beginner" />
            <p>
              <strong className="text-text">{fr ? "Utile, mais pas magique :" : "Useful, not magical:"}</strong>{" "}
              {fr ? "un modèle d’IA est un système mathématique appris. Il peut être très performant sans comprendre le monde de la même manière qu’une personne." : "an AI model is a learned mathematical system. It can be remarkably capable without understanding the world exactly as a person does."}
            </p>
          </div>
        </JourneyChapter>

        <JourneyChapter
          id="learning"
          number="02"
          eyebrow={fr ? "Observez le mécanisme" : "See the mechanism"}
          title={fr ? "Apprendre signifie progresser à partir d’exemples" : "Learning means improving from examples"}
          intro={fr ? "Plutôt que d’énumérer toutes les règles possibles, on fournit au modèle des exemples et un feedback. L’entraînement le modifie progressivement afin de rendre ses prédictions plus utiles." : "Instead of listing every possible rule, we show a model examples and feedback. Training changes the model until its predictions become more useful."}
        >
          <LearningLoopPlayground />
        </JourneyChapter>

        <JourneyChapter
          id="capabilities"
          number="03"
          eyebrow={fr ? "Explorez la boîte à outils" : "Explore the toolbox"}
          title={fr ? "La plupart des systèmes d’IA sont spécialisés" : "Most AI systems are specialists, not general minds"}
          intro={fr ? "Un système moderne peut exceller dans une famille de tâches et devenir peu fiable hors de ce cadre. Sélectionnez chaque capacité pour observer ses entrées et ses sorties." : "Modern systems can be excellent at one family of tasks and unreliable outside it. Tap each capability to see what goes in and what comes out."}
        >
          <CapabilityExplorer />
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-intermediate/25 bg-intermediate/10 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-intermediate">
                {fr ? "Narrow AI · existe aujourd’hui" : "Narrow AI · exists today"}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {fr ? "Conçue pour des capacités ou des domaines particuliers, même lorsqu’elle accomplit de nombreuses tâches associées." : "Built for particular capabilities or domains—even when it can perform many related tasks."}
              </p>
            </div>
            <div className="rounded-2xl border border-advanced/25 bg-advanced/10 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-advanced">
                {fr ? "IA générale · un objectif ouvert" : "General AI · an open goal"}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {fr ? "Un système hypothétique capable d’apprendre et de raisonner avec souplesse dans l’ensemble des tâches intellectuelles." : "A hypothetical system able to learn and reason flexibly across the full range of intellectual tasks."}
              </p>
            </div>
          </div>
        </JourneyChapter>

        <JourneyChapter
          id="mission"
          number="04"
          eyebrow={fr ? "Assemblez les éléments" : "Put it together"}
          title={fr ? "Un bon projet d’IA commence par le problème, pas par le modèle" : "A good AI project begins with the problem—not the model"}
          intro={fr ? "Avant de choisir un algorithme, définissez la tâche, les données à partir desquelles le système pourra apprendre et les critères selon lesquels son comportement sera évalué." : "Before choosing an algorithm, define what the system should do, what it can learn from, and how people will judge its behavior."}
        >
          <MissionBuilder />
        </JourneyChapter>

        <section className="border-t border-border py-14 sm:py-20">
          <div className="mb-8">
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
              {fr ? "Rappel actif" : "Retrieval practice"}
            </div>
            <h2 className="mt-2 font-display text-5xl">{fr ? "Vérifiez votre modèle mental" : "Check your mental model"}</h2>
          </div>
          <KnowledgeCheck questions={fr ? beginnerQuestionsFr : beginnerQuestions} showHeader={false} />
        </section>

        <section className="mb-16 overflow-hidden rounded-[26px] bg-text-primary p-7 text-bg sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-beginner">
                <Trophy size={16} />
                {fr ? "Mission 01 terminée" : "Mission 01 complete"}
              </div>
              <h2 className="mt-4 max-w-[620px] font-display text-4xl sm:text-5xl">
                {fr ? "Vous pouvez désormais considérer l’IA comme un système, et non comme un tour de magie." : "You can now see AI as a system—not a magic trick."}
              </h2>
              <p className="mt-4 max-w-[600px] text-sm leading-relaxed opacity-70">
                {fr ? "La prochaine leçon vous fera entrer dans le processus d’apprentissage pour comprendre comment des exemples deviennent des prédictions." : "Next, you'll look inside the learning process and see how examples become predictions."}
              </p>
            </div>
            <Link
              href="/tracks/beginner/M2"
              className="btn shrink-0 bg-bg text-text-primary hover:bg-beginner hover:text-white"
            >
              M2: {fr ? "Comment les machines apprennent" : "How Machines Learn"} <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <div className="mb-14 flex items-center justify-between border-t border-border pt-8">
          <Link href="/tracks/beginner" className="btn btn-ghost">
            <ArrowLeft size={16} /> {fr ? "Parcours débutant" : "Beginner track"}
          </Link>
          <span className="text-xs font-semibold text-text-secondary">
            {chapterCount} {fr ? "chapitres courts" : "short chapters"}
          </span>
        </div>
      </div>
    </main>
  );
}
