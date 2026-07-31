"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Factory,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Music2,
  Scale,
  Sparkles,
  StepForward,
  Trophy,
  WandSparkles,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function HookPoll({
  question,
  options,
  answer,
  explanation,
}: {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const { locale } = useLanguage();

  return (
    <div className="rounded-[24px] border border-beginner/25 bg-surface p-5 shadow-[0_20px_70px_rgba(124,58,237,0.1)] sm:p-7">
      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
        {locale === "fr" ? "Commencez par une hypothèse" : "Start with a guess"}
      </div>
      <h2 className="mt-2 text-xl font-bold leading-snug">{question}</h2>
      <div className="mt-5 grid gap-2">
        {options.map((option, index) => (
          <button
            key={option}
            type="button"
            onClick={() => setSelected(index)}
            className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
              selected === index
                ? "border-beginner bg-beginner text-white"
                : "border-border bg-bg text-text-secondary hover:border-beginner/40 hover:text-text"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div
          className={`mt-4 rounded-xl p-4 text-sm leading-relaxed ${
            selected === answer
              ? "bg-intermediate/10 text-intermediate"
              : "bg-advanced/10 text-advanced"
          }`}
        >
          <strong>
            {selected === answer
              ? locale === "fr" ? "Bonne intuition." : "Good instinct."
              : locale === "fr" ? "Un piège instructif." : "A useful trap."}
          </strong>{" "}
          {explanation}
        </div>
      )}
    </div>
  );
}

export function BeginnerMission({
  title,
  prompt,
  steps,
  completion,
}: {
  title: string;
  prompt: string;
  steps: string[];
  completion: string;
}) {
  const [checked, setChecked] = useState<number[]>([]);
  const complete = checked.length === steps.length;
  const { t } = useLanguage();

  function toggle(index: number) {
    setChecked((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  }

  return (
    <div className="overflow-hidden rounded-[26px] border border-beginner/25 bg-surface">
      <div className="bg-beginner/7 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
          <Trophy size={16} />
          {t("finalMission")}
        </div>
        <h3 className="mt-3 font-display text-4xl">{title}</h3>
        <p className="mt-3 max-w-[620px] text-sm leading-relaxed text-text-secondary">
          {prompt}
        </p>
      </div>
      <div className="grid gap-3 p-5 sm:p-7">
        {steps.map((step, index) => {
          const done = checked.includes(index);
          return (
            <button
              key={step}
              type="button"
              onClick={() => toggle(index)}
              className={`flex items-start gap-4 rounded-2xl border p-4 text-left transition ${
                done
                  ? "border-intermediate/30 bg-intermediate/10"
                  : "border-border bg-bg hover:border-beginner/40"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                  done
                    ? "border-intermediate bg-intermediate text-white"
                    : "border-border bg-surface text-xs font-bold text-text-secondary"
                }`}
              >
                {done ? <Check size={15} strokeWidth={3} /> : index + 1}
              </span>
              <span className={`text-sm leading-relaxed ${done ? "text-text" : "text-text-secondary"}`}>
                {step}
              </span>
            </button>
          );
        })}
      </div>
      {complete && (
        <div className="flex items-center gap-3 border-t border-intermediate/20 bg-intermediate/10 p-5 text-sm text-intermediate">
          <Sparkles size={19} className="shrink-0" />
          <strong>{completion}</strong>
        </div>
      )}
    </div>
  );
}

export function LearningExperiment() {
  const [examples, setExamples] = useState(20);
  const [quality, setQuality] = useState(75);
  const [complexity, setComplexity] = useState(50);
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const trainScore = Math.min(99, 58 + examples * 0.9 + complexity * 0.2);
  const overfit = Math.max(0, complexity - quality) * 0.3;
  const testScore = Math.max(
    48,
    Math.min(96, 50 + examples * 0.65 + quality * 0.32 - overfit)
  );
  const gap = trainScore - testScore;
  const diagnosis =
    examples < 18
      ? fr ? "Davantage d’exemples sont nécessaires" : "Needs more examples"
      : quality < 45
        ? fr ? "Les données sont trop bruitées" : "Data is too messy"
        : gap > 12
          ? fr ? "Surapprentissage" : "Overfitting"
          : fr ? "Une régularité utile est en cours d’apprentissage" : "Learning a useful pattern";

  return (
    <InteractiveFrame
      title={fr ? "Menez une expérience d’apprentissage" : "Run a learning experiment"}
      description={fr ? "Équilibrez quantité d’exemples, qualité des données et flexibilité du modèle" : "Balance examples, data quality, and model flexibility"}
    >
      <div className="grid gap-6 bg-bg p-5 sm:p-7 md:grid-cols-[1fr_250px]">
        <div className="space-y-5">
          {[
            [fr ? "Exemples d’entraînement" : "Training examples", examples, setExamples, 5, 50],
            [fr ? "Données propres et représentatives" : "Clean, representative data", quality, setQuality, 10, 100],
            [fr ? "Flexibilité du modèle" : "Model flexibility", complexity, setComplexity, 10, 100],
          ].map(([label, value, setter, min, max]) => (
            <label key={label as string} className="block text-xs font-semibold text-text-secondary">
              {label as string}: {value as number}
              <input
                type="range"
                min={min as number}
                max={max as number}
                value={value as number}
                onChange={(event) =>
                  (setter as (value: number) => void)(Number(event.target.value))
                }
                className="mt-3 w-full accent-beginner"
              />
            </label>
          ))}
          <div className="grid grid-cols-10 gap-1.5 rounded-2xl border border-border bg-surface p-4">
            {Array.from({ length: 50 }).map((_, index) => (
              <span
                key={index}
                className={`aspect-square rounded-full transition ${
                  index < examples
                    ? index % 3 === 0
                      ? "bg-beginner"
                      : "bg-intermediate"
                    : "bg-surface-soft"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3">
          <ScoreCard label={fr ? "Score d’entraînement" : "Training score"} value={trainScore} color="bg-beginner" />
          <ScoreCard label={fr ? "Score sur données nouvelles" : "New-data score"} value={testScore} color="bg-intermediate" />
          <div className="rounded-2xl border border-beginner/20 bg-beginner/7 p-4 text-center">
            <div className="text-[10px] font-bold uppercase tracking-wider text-beginner">
              {fr ? "Diagnostic" : "Diagnosis"}
            </div>
            <div className="mt-2 text-sm font-bold">{diagnosis}</div>
          </div>
        </div>
      </div>
    </InteractiveFrame>
  );
}

function ScoreCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between text-xs font-semibold text-text-secondary">
        <span>{label}</span>
        <strong className="text-text">{value.toFixed(0)}%</strong>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-soft">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

const systemScenarios = [
  {
    title: "Photos labeled cat or dog",
    clue: "The correct answer is provided for every training image.",
    answer: "Supervised",
  },
  {
    title: "Group customers by behavior",
    clue: "No group names are provided. The system discovers structure.",
    answer: "Unsupervised",
  },
  {
    title: "Learn a game through rewards",
    clue: "Actions receive points or penalties from the environment.",
    answer: "Reinforcement",
  },
  {
    title: "Create a new product image",
    clue: "The system produces a new example from a prompt.",
    answer: "Generative",
  },
] as const;

const systemScenariosFr = [
  { ...systemScenarios[0], title: "Photos labellisées « chat » ou « chien »", clue: "La réponse correcte accompagne chaque image d’entraînement." },
  { ...systemScenarios[1], title: "Regrouper des clients selon leurs comportements", clue: "Aucun nom de groupe n’est fourni ; le système découvre une structure." },
  { ...systemScenarios[2], title: "Apprendre un jeu grâce à des récompenses", clue: "Les actions reçoivent des points ou des pénalités de l’environnement." },
  { ...systemScenarios[3], title: "Créer une nouvelle image de produit", clue: "Le système produit un nouvel exemple à partir d’un prompt." },
] as const;

export function SystemTypeSorter() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const scenarios = fr ? systemScenariosFr : systemScenarios;
  const scenario = scenarios[index];
  const selected = answers[index];
  const choices = ["Supervised", "Unsupervised", "Reinforcement", "Generative"];

  return (
    <InteractiveFrame
      title={fr ? "Associez le système à son mode d’apprentissage" : "Match the system to its learning style"}
      description={fr ? `Scénario ${index + 1} sur ${scenarios.length}` : `Scenario ${index + 1} of ${scenarios.length}`}
    >
      <div className="grid gap-6 bg-bg p-5 sm:p-7 md:grid-cols-[1fr_0.9fr]">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-beginner/10 text-beginner">
            <Bot size={24} />
          </div>
          <h3 className="mt-5 text-2xl font-bold">{scenario.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">{scenario.clue}</p>
          {selected && (
            <div
              className={`mt-5 rounded-xl p-4 text-sm ${
                selected === scenario.answer
                  ? "bg-intermediate/10 text-intermediate"
                  : "bg-advanced/10 text-advanced"
              }`}
            >
              <strong>{selected === scenario.answer ? fr ? "Exact." : "Correct." : fr ? "Essayez une autre famille." : "Try another type."}</strong>{" "}
              {fr ? `La meilleure correspondance est l’approche ${scenario.answer.toLowerCase()}.` : `The best match is ${scenario.answer.toLowerCase()} learning.`}
            </div>
          )}
        </div>
        <div className="grid gap-2">
          {choices.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setAnswers((current) => ({ ...current, [index]: choice }))}
              className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${
                selected === choice
                  ? "border-beginner bg-beginner text-white"
                  : "border-border bg-surface hover:border-beginner/40"
              }`}
            >
              {choice}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIndex((current) => (current + 1) % scenarios.length)}
            className="btn btn-ghost mt-2"
          >
            {fr ? "Scénario suivant" : "Next scenario"} <StepForward size={15} />
          </button>
        </div>
      </div>
    </InteractiveFrame>
  );
}

const impactDomains = [
  {
    label: "Health",
    icon: HeartPulse,
    input: "Scan + patient history",
    model: "Find patterns linked to risk",
    output: "A flag for clinical review",
    human: "A clinician makes the medical decision",
    color: "#DB2777",
  },
  {
    label: "Education",
    icon: GraduationCap,
    input: "Practice attempts",
    model: "Estimate which skill needs support",
    output: "A suggested next exercise",
    human: "Teacher and learner decide what helps",
    color: "#3C52D9",
  },
  {
    label: "Manufacturing",
    icon: Factory,
    input: "Sensor readings + images",
    model: "Detect unusual patterns",
    output: "A possible defect alert",
    human: "An operator inspects and responds",
    color: "#D97706",
  },
  {
    label: "Entertainment",
    icon: Music2,
    input: "Viewing or listening history",
    model: "Rank likely interests",
    output: "Recommended content",
    human: "The person chooses what to consume",
    color: "#059669",
  },
] as const;

const impactDomainsFr = [
  { ...impactDomains[0], label: "Santé", input: "Imagerie et dossier du patient", model: "Repérer les régularités associées à un risque", output: "Un signal destiné à l’examen clinique", human: "Un professionnel de santé prend la décision médicale" },
  { ...impactDomains[1], label: "Éducation", input: "Tentatives lors des exercices", model: "Estimer la compétence qui nécessite un soutien", output: "Un prochain exercice suggéré", human: "L’enseignant et l’apprenant décident de l’aide utile" },
  { ...impactDomains[2], label: "Industrie", input: "Mesures de capteurs et images", model: "Détecter des régularités inhabituelles", output: "Une alerte de défaut possible", human: "Un opérateur inspecte puis intervient" },
  { ...impactDomains[3], label: "Divertissement", input: "Historique de visionnage ou d’écoute", model: "Classer les centres d’intérêt probables", output: "Un contenu recommandé", human: "La personne choisit ce qu’elle souhaite consulter" },
] as const;

export function ImpactExplorer() {
  const [selected, setSelected] = useState(0);
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const domains = fr ? impactDomainsFr : impactDomains;
  const domain = domains[selected];

  return (
    <InteractiveFrame
      title={fr ? "Suivez l’IA dans un système réel" : "Follow AI through a real-world system"}
      description={fr ? "Changez de domaine : la structure générale reste reconnaissable" : "Change the domain; the pattern stays recognizable"}
    >
      <div className="grid grid-cols-2 border-b border-border sm:grid-cols-4">
        {domains.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setSelected(index)}
              className={`flex items-center justify-center gap-2 border-border px-3 py-4 text-xs font-bold ${
                index > 0 ? "border-l" : ""
              } ${selected === index ? "bg-surface-soft text-text" : "text-text-secondary hover:bg-bg"}`}
            >
              <Icon size={16} style={{ color: item.color }} />
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="grid gap-2 bg-bg p-5 sm:p-7 md:grid-cols-4">
        {[
          [fr ? "Entrée" : "Input", domain.input],
          [fr ? "Modèle" : "Model", domain.model],
          [fr ? "Sortie" : "Output", domain.output],
          [fr ? "Rôle humain" : "Human role", domain.human],
        ].map(([label, text], index) => (
          <div key={label} className="relative rounded-2xl border border-border bg-surface p-5">
            <span
              className="mb-4 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: domain.color }}
            >
              {index + 1}
            </span>
            <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{label}</div>
            <p className="mt-2 text-sm leading-relaxed">{text}</p>
            {index < 3 && (
              <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden text-text-secondary md:block" size={17} />
            )}
          </div>
        ))}
      </div>
    </InteractiveFrame>
  );
}

export function FairnessPlayground() {
  const [threshold, setThreshold] = useState(60);
  const [representation, setRepresentation] = useState(45);
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const groupA = Math.max(5, Math.min(95, 112 - threshold));
  const dataPenalty = Math.abs(50 - representation) * 0.42;
  const groupB = Math.max(5, Math.min(95, 106 - threshold - dataPenalty));
  const gap = Math.abs(groupA - groupB);

  return (
    <InteractiveFrame
      title={fr ? "Explorez un compromis d’équité" : "Explore a fairness tradeoff"}
      description={fr ? "Exemple simplifié de présélection pour un recrutement" : "A simplified hiring-screen example"}
    >
      <div className="grid gap-6 bg-bg p-5 sm:p-7 md:grid-cols-[1fr_270px]">
        <div className="space-y-6">
          <label className="block text-xs font-semibold text-text-secondary">
            {fr ? "Seuil d’acceptation" : "Acceptance threshold"}: {threshold}
            <input
              type="range"
              min="30"
              max="90"
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
              className="mt-3 w-full accent-beginner"
            />
          </label>
          <label className="block text-xs font-semibold text-text-secondary">
            {fr ? "Part du groupe B dans les exemples d’entraînement" : "Group B share of training examples"}: {representation}%
            <input
              type="range"
              min="10"
              max="50"
              value={representation}
              onChange={(event) => setRepresentation(Number(event.target.value))}
              className="mt-3 w-full accent-beginner"
            />
          </label>
          <div className="rounded-2xl border border-advanced/20 bg-advanced/7 p-4 text-xs leading-relaxed text-text-secondary">
            {fr ? "Cette simulation simplifiée ne constitue pas un test d’équité. Elle montre pourquoi les résultats doivent être mesurés pour chaque groupe concerné, et non à l’aide d’une seule accuracy globale." : "This simplified simulation is not a fairness test. It demonstrates why outcomes must be measured across affected groups, not only as one overall accuracy score."}
          </div>
        </div>
        <div className="space-y-3">
          <RateBar label={fr ? "Groupe A accepté" : "Group A accepted"} value={groupA} color="bg-beginner" />
          <RateBar label={fr ? "Groupe B accepté" : "Group B accepted"} value={groupB} color="bg-intermediate" />
          <div className={`rounded-2xl p-4 text-center ${gap < 5 ? "bg-intermediate/10" : "bg-advanced/10"}`}>
            <Scale className={`mx-auto ${gap < 5 ? "text-intermediate" : "text-advanced"}`} size={23} />
            <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-text-secondary">
              {fr ? "écart de résultat" : "outcome gap"}
            </div>
            <div className="mt-1 text-2xl font-bold">{gap.toFixed(1)} pts</div>
          </div>
        </div>
      </div>
    </InteractiveFrame>
  );
}

function RateBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex justify-between gap-2 text-xs font-semibold text-text-secondary">
        <span>{label}</span>
        <strong className="text-text">{value.toFixed(0)}%</strong>
      </div>
      <div className="mt-3 h-2 rounded-full bg-surface-soft">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

const promptGoals = [
  "Explain a difficult idea",
  "Brainstorm project ideas",
  "Improve a piece of writing",
] as const;
const promptAudiences = ["a curious 12-year-old", "a busy manager", "a beginner programmer"] as const;
const promptFormats = ["a five-bullet summary", "a step-by-step guide", "a comparison table"] as const;

export function PromptWorkshop() {
  const [goal, setGoal] = useState(0);
  const [audience, setAudience] = useState(0);
  const [format, setFormat] = useState(0);
  const [context, setContext] = useState(false);
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const goals = fr ? ["Expliquer une notion difficile", "Proposer des idées de projet", "Améliorer un texte"] : promptGoals;
  const audiences = fr ? ["une personne curieuse de 12 ans", "un responsable très occupé", "un programmeur débutant"] : promptAudiences;
  const formats = fr ? ["un résumé en cinq points", "un guide pas à pas", "un tableau comparatif"] : promptFormats;
  const score = 55 + (context ? 25 : 0) + 20;
  const prompt = fr
    ? `${goals[goal]} pour ${audiences[audience]}. Répondre sous la forme de ${formats[format]}.${context ? " Utiliser un exemple concret et signaler explicitement toute incertitude." : ""}`
    : `${goals[goal]} for ${audiences[audience]}. Return ${formats[format]}.${context ? " Use one concrete example and state any uncertainty." : ""}`;

  return (
    <InteractiveFrame
      title={fr ? "Construisez un prompt clair" : "Build a clear prompt"}
      description={fr ? "Précisez l’objectif, le public, le format et le contexte utile" : "Specify the goal, audience, format, and useful context"}
    >
      <div className="grid gap-6 bg-bg p-5 sm:p-7 md:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          <ChoiceGroup label={fr ? "Objectif" : "Goal"} values={goals} selected={goal} setter={setGoal} />
          <ChoiceGroup label={fr ? "Public" : "Audience"} values={audiences} selected={audience} setter={setAudience} />
          <ChoiceGroup label="Format" values={formats} selected={format} setter={setFormat} />
          <button
            type="button"
            onClick={() => setContext((current) => !current)}
            className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-xs font-semibold ${
              context ? "border-intermediate bg-intermediate/10" : "border-border bg-surface"
            }`}
          >
            <span className={`flex h-5 w-5 items-center justify-center rounded-md ${context ? "bg-intermediate text-white" : "border border-border"}`}>
              {context && <Check size={13} />}
            </span>
            {fr ? "Ajouter un exemple et demander à l’outil de signaler ses incertitudes" : "Add an example and ask the tool to state uncertainty"}
          </button>
        </div>
        <div className="flex flex-col rounded-2xl border border-beginner/25 bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-beginner">
              <WandSparkles size={17} /> {fr ? "Votre prompt" : "Your prompt"}
            </div>
            <span className="tag tag-accent">{score}% {fr ? "précis" : "specific"}</span>
          </div>
          <p className="mt-5 flex-1 rounded-xl bg-bg p-5 text-sm leading-relaxed">{prompt}</p>
          <div className="mt-4 flex gap-3 rounded-xl bg-surface-soft p-4 text-xs leading-relaxed text-text-secondary">
            <Lightbulb size={17} className="shrink-0 text-beginner" />
            {fr ? "Un prompt précis rend la demande vérifiable. Il ne garantit pas pour autant une réponse exacte : les résultats importants doivent toujours être contrôlés." : "Better prompts make the request testable. They do not guarantee a correct answer—important outputs still need verification."}
          </div>
        </div>
      </div>
    </InteractiveFrame>
  );
}

function ChoiceGroup({
  label,
  values,
  selected,
  setter,
}: {
  label: string;
  values: readonly string[];
  selected: number;
  setter: (value: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-text-secondary">{label}</div>
      <div className="flex flex-wrap gap-2">
        {values.map((value, index) => (
          <button
            key={value}
            type="button"
            onClick={() => setter(index)}
            className={`rounded-full border px-3 py-2 text-[11px] font-semibold transition ${
              selected === index
                ? "border-beginner bg-beginner text-white"
                : "border-border bg-surface text-text-secondary hover:border-beginner/40"
            }`}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}

function InteractiveFrame({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
      <div className="border-b border-border p-5 sm:p-6">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
          Interactive lab
        </div>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-bold">{title}</h3>
          <span className="text-xs text-text-secondary">{description}</span>
        </div>
      </div>
      {children}
    </div>
  );
}
