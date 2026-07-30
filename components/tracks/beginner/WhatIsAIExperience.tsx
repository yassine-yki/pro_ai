"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  BrainCircuit,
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

function AIOrNotChallenge() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const correct = Object.entries(answers).filter(
    ([index, answer]) => challengeItems[Number(index)].answer === answer
  ).length;
  const complete = Object.keys(answers).length === challengeItems.length;

  return (
    <div className="overflow-hidden rounded-[26px] border border-purple-300/25 bg-surface shadow-[0_24px_80px_rgba(55,27,110,0.14)]">
      <div className="flex items-center justify-between gap-4 border-b border-border p-5">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
            Opening challenge
          </div>
          <h2 className="mt-1 text-lg font-bold">AI or fixed rules?</h2>
        </div>
        <div className="rounded-full bg-beginner/10 px-3 py-1 text-xs font-bold text-beginner">
          {Object.keys(answers).length}/{challengeItems.length}
        </div>
      </div>

      <div className="grid gap-3 p-4 sm:p-5">
        {challengeItems.map((item, index) => {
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
                      {answerLabels[answer]}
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
                  <strong>{isCorrect ? "Exactly." : "Look again."}</strong>{" "}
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
              {correct === challengeItems.length
                ? "Perfect distinction."
                : `${correct} of ${challengeItems.length} correct`}
            </div>
            <p className="text-xs text-text-secondary">
              The important clue is whether behavior was learned from examples.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="btn btn-ghost shrink-0"
          >
            <RotateCcw size={14} /> Retry
          </button>
        </div>
      )}
    </div>
  );
}

function LearningLoopPlayground() {
  const [examples, setExamples] = useState(6);
  const [noise, setNoise] = useState(20);
  const confidence = Math.max(
    51,
    Math.min(97, 54 + examples * 2.3 - noise * 0.28)
  );
  const prediction = noise > 65 && examples < 9 ? "Uncertain" : "Apple";

  return (
    <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
      <div className="border-b border-border p-5 sm:p-6">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
          Try it
        </div>
        <h3 className="mt-1 text-xl font-bold">Teach a tiny fruit sorter</h3>
        <p className="mt-2 max-w-[620px] text-sm text-text-secondary">
          Give the model examples, then make the examples messier. Watch its
          confidence change.
        </p>
      </div>

      <div className="grid gap-6 bg-bg p-5 sm:p-6 lg:grid-cols-[1fr_210px]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
              Training examples
            </span>
            <span className="tag tag-accent">{examples} examples</span>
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
              Number of examples: {examples}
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
              Messy data: {noise}%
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
            New object
          </div>
          <div className="mt-1 text-2xl font-bold">{prediction}</div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-beginner transition-all"
              style={{ width: `${confidence}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-text-secondary">
            {confidence.toFixed(0)}% confidence
          </div>
        </div>
      </div>

      <div className="grid border-t border-border sm:grid-cols-3">
        {[
          [Database, "1. Examples", "Show labeled apples and oranges"],
          [Network, "2. Pattern", "Learn useful differences"],
          [Sparkles, "3. Prediction", "Classify something new"],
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

const familyLevels = {
  ai: {
    label: "Artificial intelligence",
    short: "The big field",
    detail:
      "Any engineered system designed to perform tasks associated with perception, language, reasoning, prediction, or decision-making.",
  },
  ml: {
    label: "Machine learning",
    short: "Learns from data",
    detail:
      "A part of AI where behavior is learned from examples instead of specifying every rule by hand.",
  },
  dl: {
    label: "Deep learning",
    short: "Uses layered neural networks",
    detail:
      "A part of machine learning built from neural networks with many layers. It powers much of modern vision, speech, and generative AI.",
  },
} as const;

function AIFamilyMap() {
  const [selected, setSelected] = useState<keyof typeof familyLevels>("ml");
  const current = familyLevels[selected];

  return (
    <div className="grid gap-5 rounded-[24px] border border-border bg-surface p-5 sm:p-7 md:grid-cols-[1.05fr_0.95fr]">
      <div
        className="flex min-h-[340px] items-center justify-center rounded-2xl bg-bg p-4"
        aria-label="Nested relationship between AI, machine learning, and deep learning"
      >
        <div className="relative h-[290px] w-[290px]">
          <button
            type="button"
            onClick={() => setSelected("ai")}
            aria-label="Artificial intelligence: the full field"
            className={`absolute inset-0 flex items-start justify-center rounded-full border-2 pt-7 transition ${
              selected === "ai"
                ? "border-beginner bg-beginner/12"
                : "border-beginner/25 bg-beginner/5"
            }`}
          >
            <span className="text-xs font-bold text-beginner">AI</span>
          </button>
          <button
            type="button"
            onClick={() => setSelected("ml")}
            aria-label="Machine learning: a subset of artificial intelligence"
            className={`absolute left-1/2 top-[76px] z-10 flex h-[205px] w-[205px] -translate-x-1/2 items-start justify-center rounded-full border-2 pt-7 transition ${
              selected === "ml"
                ? "border-intermediate bg-intermediate/15"
                : "border-intermediate/30 bg-[color-mix(in_srgb,var(--surface)_92%,#059669)]"
            }`}
          >
            <span className="text-xs font-bold text-intermediate">ML</span>
          </button>
          <button
            type="button"
            onClick={() => setSelected("dl")}
            aria-label="Deep learning: a subset of machine learning"
            className={`absolute bottom-[9px] left-1/2 z-20 flex h-[120px] w-[120px] -translate-x-1/2 items-center justify-center rounded-full border-2 transition ${
              selected === "dl"
                ? "border-advanced bg-advanced/20"
                : "border-advanced/30 bg-[color-mix(in_srgb,var(--surface)_90%,#D97706)]"
            }`}
          >
            <span className="text-xs font-bold text-advanced">Deep learning</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
          Tap a circle
        </div>
        <h3 className="mt-2 font-display text-4xl">{current.label}</h3>
        <div className="mt-3 text-sm font-bold text-beginner">{current.short}</div>
        <p className="mt-4 leading-relaxed text-text-secondary">
          {current.detail}
        </p>
        <div className="mt-6 rounded-xl bg-surface-soft p-4 text-sm text-text-secondary">
          <strong className="text-text">Remember:</strong> all deep learning is
          machine learning, and all machine learning belongs to AI—but AI also
          includes systems that use explicit rules and search.
        </div>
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

function CapabilityExplorer() {
  const [selected, setSelected] = useState(0);
  const capability = capabilities[selected];
  const Icon = capability.icon;

  return (
    <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
      <div className="grid grid-cols-2 border-b border-border sm:grid-cols-4">
        {capabilities.map((item, index) => {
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
            AI capability
          </div>
          <h3 className="mt-2 font-display text-4xl">{capability.label}</h3>
          <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="rounded-xl bg-bg p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                Input
              </div>
              <div className="mt-1 text-sm font-semibold">{capability.input}</div>
            </div>
            <ArrowRight className="mx-auto rotate-90 text-text-secondary sm:rotate-0" size={18} />
            <div className="rounded-xl bg-bg p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                Output
              </div>
              <div className="mt-1 text-sm font-semibold">{capability.output}</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-text-secondary">
            <strong className="text-text">Examples:</strong> {capability.example}
          </p>
        </div>
      </div>
    </div>
  );
}

const milestones = [
  {
    year: "1950",
    title: "The question",
    text: "Alan Turing asks whether machines can think and proposes an imitation game.",
  },
  {
    year: "1956",
    title: "A field gets its name",
    text: "The Dartmouth workshop popularizes the term “artificial intelligence.”",
  },
  {
    year: "1997",
    title: "Chess breakthrough",
    text: "IBM Deep Blue defeats world chess champion Garry Kasparov.",
  },
  {
    year: "2012",
    title: "Deep learning takes off",
    text: "A neural network called AlexNet transforms computer vision.",
  },
  {
    year: "2017",
    title: "Transformers arrive",
    text: "The transformer architecture creates a powerful new way to process sequences.",
  },
  {
    year: "Today",
    title: "AI becomes a general tool",
    text: "Models can work across language, images, audio, science, and software—while remaining imperfect.",
  },
] as const;

function HistoryTimeline() {
  const [selected, setSelected] = useState(0);
  const milestone = milestones[selected];

  return (
    <div className="rounded-[24px] border border-border bg-surface p-5 sm:p-7">
      <div className="mb-8 overflow-x-auto pb-2">
        <div className="relative flex min-w-[620px] justify-between">
          <div className="absolute left-4 right-4 top-4 h-px bg-border" />
          {milestones.map((item, index) => (
            <button
              key={item.year}
              type="button"
              onClick={() => setSelected(index)}
              className="relative z-10 flex w-20 flex-col items-center gap-2"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${
                  selected === index
                    ? "border-beginner bg-beginner text-white"
                    : "border-border bg-surface text-text-secondary hover:border-beginner/50"
                }`}
              >
                {selected === index ? <Check size={14} /> : index + 1}
              </span>
              <span
                className={`text-xs font-bold ${
                  selected === index ? "text-beginner" : "text-text-secondary"
                }`}
              >
                {item.year}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 rounded-2xl bg-bg p-6 sm:grid-cols-[110px_1fr] sm:items-center">
        <div className="font-display text-5xl text-beginner">{milestone.year}</div>
        <div>
          <h3 className="text-xl font-bold">{milestone.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            {milestone.text}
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

function MissionBuilder() {
  const [selected, setSelected] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const mission = missions[selected];
  const Icon = mission.icon;

  return (
    <div className="overflow-hidden rounded-[26px] border border-beginner/25 bg-surface shadow-[0_20px_70px_rgba(124,58,237,0.12)]">
      <div className="border-b border-border bg-beginner/5 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-beginner">
          <Trophy size={16} />
          Final mission
        </div>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">
          Design your first AI system
        </h2>
        <p className="mt-3 max-w-[650px] text-sm leading-relaxed text-text-secondary">
          Choose a problem. Your mission brief will connect the task, the
          examples needed to learn, and the evidence that the system works.
        </p>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-3 sm:p-7">
        {missions.map((item, index) => {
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
              Think for a moment: what should it do, what examples would it
              learn from, and how would you know it works?
            </p>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="btn btn-primary mt-6"
            >
              Build mission brief <Sparkles size={16} />
            </button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["The task", mission.task],
              ["Learning data", mission.data],
              ["Success means", mission.metric],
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
                  <div className="font-bold text-intermediate">Mission complete</div>
                  <div className="text-xs text-text-secondary">
                    You defined a task, data source, and success measure.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRevealed(false)}
                className="btn btn-ghost"
              >
                <RotateCcw size={14} /> Try another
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
    prompt: "Which relationship is correct?",
    options: [
      "AI is inside deep learning",
      "Deep learning is inside machine learning, which is inside AI",
      "AI, ML, and deep learning are unrelated",
    ],
    answer: 1,
    explanation:
      "Deep learning is one family of machine learning methods, and machine learning is one approach within the wider AI field.",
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

const chapters = [
  ["hook", "Spot the difference"],
  ["idea", "The big idea"],
  ["learning", "How learning works"],
  ["family", "AI, ML & deep learning"],
  ["capabilities", "What AI can do"],
  ["history", "How we got here"],
  ["mission", "Your mission"],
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

export function WhatIsAIExperience() {
  const [journeyOpen, setJourneyOpen] = useState(false);
  const chapterCount = chapters.length;
  const duration = useMemo(() => "15–20 min", []);

  return (
    <main>
      <header className="hero-grid border-b border-border pb-14 pt-8 sm:pb-20">
        <div className="container-wide">
          <nav
            aria-label="Breadcrumb"
            className="mb-9 flex flex-wrap items-center gap-2 text-xs font-semibold text-text-secondary"
          >
            <Link href="/tracks" className="no-underline hover:text-text">
              Tracks
            </Link>
            <span>/</span>
            <Link href="/tracks/beginner" className="no-underline hover:text-text">
              Beginner
            </Link>
            <span>/</span>
            <span className="text-text">M1</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(430px,0.7fr)] lg:items-center">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="tag border-beginner/30 bg-beginner/10 text-beginner">
                  Beginner · Mission 01
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary">
                  <Clock3 size={14} /> {duration}
                </span>
              </div>
              <h1 className="max-w-[720px] font-display text-[clamp(4rem,10vw,8rem)] leading-[0.82] tracking-[-0.04em]">
                What is
                <br />
                <em className="text-beginner">AI?</em>
              </h1>
              <p className="mt-7 max-w-[610px] text-lg leading-relaxed text-text-secondary">
                You already use AI every day. The interesting part is learning
                to see where it begins, where ordinary automation ends, and what
                makes a machine capable of learning.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#hook" className="btn btn-primary">
                  Start the challenge <ArrowRight size={16} />
                </a>
                <button
                  type="button"
                  onClick={() => setJourneyOpen((current) => !current)}
                  className="btn btn-ghost lg:hidden"
                >
                  View journey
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
            aria-label="Module journey"
            className={`${journeyOpen ? "flex" : "hidden"} gap-1 overflow-x-auto py-3 lg:flex`}
          >
            {chapters.map(([id, label], index) => (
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
          id="hook"
          number="01"
          eyebrow="Notice the clue"
          title="Not every smart-looking machine is AI"
          intro="A system can look impressive while following a small set of instructions. The clue is not whether it uses a computer—it is how its behavior was created."
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Fixed automation",
                text: "A person specifies the decision rules.",
                color: "text-advanced",
              },
              {
                icon: BrainCircuit,
                title: "Machine learning",
                text: "The system estimates rules from examples.",
                color: "text-beginner",
              },
              {
                icon: Bot,
                title: "AI",
                text: "The wider goal: machines performing intelligent tasks.",
                color: "text-intermediate",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-border bg-surface p-5">
                  <Icon size={22} className={item.color} />
                  <h3 className="mt-4 font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </JourneyChapter>

        <JourneyChapter
          id="idea"
          number="02"
          eyebrow="One-sentence definition"
          title="AI is the craft of making machines perform intelligent tasks"
          intro="Those tasks include recognizing objects, understanding language, predicting what may happen, generating new material, and choosing actions."
        >
          <div className="rounded-[24px] border border-beginner/25 bg-gradient-to-br from-beginner/10 via-surface to-surface p-6 sm:p-9">
            <div className="grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  Traditional programming
                </div>
                <div className="mt-3 text-2xl font-bold">Rules + input</div>
                <p className="mt-2 text-sm text-text-secondary">
                  Humans write the procedure. The machine executes it.
                </p>
              </div>
              <ChevronRight className="mx-auto rotate-90 text-beginner md:rotate-0" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  Machine learning
                </div>
                <div className="mt-3 text-2xl font-bold">Examples + feedback</div>
                <p className="mt-2 text-sm text-text-secondary">
                  The machine finds a useful pattern for the task.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-3 rounded-2xl border border-border bg-surface-soft p-5 text-sm leading-relaxed text-text-secondary">
            <Lightbulb size={20} className="mt-0.5 shrink-0 text-beginner" />
            <p>
              <strong className="text-text">Useful, not magical:</strong> an AI
              model is a learned mathematical system. It can be remarkably
              capable without understanding the world exactly as a person does.
            </p>
          </div>
        </JourneyChapter>

        <JourneyChapter
          id="learning"
          number="03"
          eyebrow="See the mechanism"
          title="Learning means improving from examples"
          intro="Instead of listing every possible rule, we show a model examples and feedback. Training changes the model until its predictions become more useful."
        >
          <LearningLoopPlayground />
        </JourneyChapter>

        <JourneyChapter
          id="family"
          number="04"
          eyebrow="Build the map"
          title="AI, machine learning, and deep learning are nested ideas"
          intro="These terms are often used as if they mean the same thing. They describe related layers of one field."
        >
          <AIFamilyMap />
        </JourneyChapter>

        <JourneyChapter
          id="capabilities"
          number="05"
          eyebrow="Explore the toolbox"
          title="Most AI systems are specialists, not general minds"
          intro="Modern systems can be excellent at one family of tasks and unreliable outside it. Tap each capability to see what goes in and what comes out."
        >
          <CapabilityExplorer />
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-intermediate/25 bg-intermediate/10 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-intermediate">
                Narrow AI · exists today
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Built for particular capabilities or domains—even when it can
                perform many related tasks.
              </p>
            </div>
            <div className="rounded-2xl border border-advanced/25 bg-advanced/10 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-advanced">
                General AI · an open goal
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                A hypothetical system able to learn and reason flexibly across
                the full range of intellectual tasks.
              </p>
            </div>
          </div>
        </JourneyChapter>

        <JourneyChapter
          id="history"
          number="06"
          eyebrow="Six turning points"
          title="AI grew through waves of ideas, data, and computing power"
          intro="The field did not suddenly appear with chatbots. Move through a few milestones to see how today’s systems became possible."
        >
          <HistoryTimeline />
        </JourneyChapter>

        <JourneyChapter
          id="mission"
          number="07"
          eyebrow="Put it together"
          title="A good AI project begins with the problem—not the model"
          intro="Before choosing an algorithm, define what the system should do, what it can learn from, and how people will judge its behavior."
        >
          <MissionBuilder />
        </JourneyChapter>

        <section className="border-t border-border py-14 sm:py-20">
          <div className="mb-8">
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-beginner">
              Retrieval practice
            </div>
            <h2 className="mt-2 font-display text-5xl">Check your mental model</h2>
          </div>
          <KnowledgeCheck questions={beginnerQuestions} showHeader={false} />
        </section>

        <section className="mb-16 overflow-hidden rounded-[26px] bg-text-primary p-7 text-bg sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-beginner">
                <Trophy size={16} />
                Mission 01 complete
              </div>
              <h2 className="mt-4 max-w-[620px] font-display text-4xl sm:text-5xl">
                You can now see AI as a system—not a magic trick.
              </h2>
              <p className="mt-4 max-w-[600px] text-sm leading-relaxed opacity-70">
                Next, you&apos;ll look inside the learning process and see how
                examples become predictions.
              </p>
            </div>
            <Link
              href="/tracks/beginner/M2"
              className="btn shrink-0 bg-bg text-text-primary hover:bg-beginner hover:text-white"
            >
              M2: How Machines Learn <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <div className="mb-14 flex items-center justify-between border-t border-border pt-8">
          <Link href="/tracks/beginner" className="btn btn-ghost">
            <ArrowLeft size={16} /> Beginner track
          </Link>
          <span className="text-xs font-semibold text-text-secondary">
            {chapterCount} short chapters
          </span>
        </div>
      </div>
    </main>
  );
}
