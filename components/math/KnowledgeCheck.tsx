"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export interface KnowledgeQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

const linearAlgebraQuestions: KnowledgeQuestion[] = [
  {
    prompt: "What does the dot product measure geometrically?",
    options: [
      "The area between two vectors",
      "How strongly two vectors point in the same direction",
      "The coordinates of a new basis",
    ],
    answer: 1,
    explanation:
      "The dot product combines magnitudes with directional alignment. After normalization, it becomes cosine similarity.",
  },
  {
    prompt: "What is a matrix doing when it multiplies a vector?",
    options: [
      "Applying a linear transformation",
      "Sorting the vector's components",
      "Converting every component to a probability",
    ],
    answer: 0,
    explanation:
      "A matrix maps one vector to another while preserving vector addition and scalar multiplication.",
  },
  {
    prompt: "In a neural layer y = Wx + b, what does one row of W produce?",
    options: [
      "One input feature",
      "One weighted sum for an output neuron",
      "The final loss value",
    ],
    answer: 1,
    explanation:
      "Each row stores the weights for one output neuron. Its dot product with x produces that neuron's pre-activation value.",
  },
];

export function KnowledgeCheck({
  questions = linearAlgebraQuestions,
  showHeader = true,
}: {
  questions?: KnowledgeQuestion[];
  showHeader?: boolean;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const { locale } = useLanguage();
  const fr = locale === "fr";

  return (
    <div className="space-y-5">
      {showHeader && (
        <div className="mb-8">
          <div className="eyebrow mb-2">07 · {fr ? "Rappel actif" : "Retrieval practice"}</div>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-none">
            {fr ? "Vérifiez ce que vous avez compris" : "Check what you understood"}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            {fr
              ? "Répondez de mémoire. Le feedback apparaît immédiatement et vous pouvez recommencer autant de fois que nécessaire."
              : "Answer from memory. Feedback appears immediately, and you can try again as often as you like."}
          </p>
        </div>
      )}
      {questions.map((question, questionIndex) => {
        const selected = answers[questionIndex];
        const answered = selected !== undefined;
        const correct = selected === question.answer;

        return (
          <div
            key={question.prompt}
            className="rounded-[20px] border border-border bg-surface p-5 sm:p-6"
          >
            <div className="mb-4 flex gap-3">
              <span className="font-mono text-xs text-text-secondary/55">
                Q{questionIndex + 1}
              </span>
              <h3 className="font-bold">{question.prompt}</h3>
            </div>
            <div className="grid gap-2">
              {question.options.map((option, optionIndex) => {
                const isSelected = selected === optionIndex;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setAnswers((current) => ({
                        ...current,
                        [questionIndex]: optionIndex,
                      }))
                    }
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                      isSelected
                        ? "border-accent bg-accent-soft text-text"
                        : "border-border bg-bg text-text-secondary hover:[border-color:var(--border-strong)] hover:text-text"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div
                className={`mt-4 flex gap-2 rounded-xl p-3 text-sm ${
                  correct
                    ? "bg-intermediate/10 text-intermediate"
                    : "bg-red-500/10 text-red-700 dark:text-red-300"
                }`}
              >
                {correct ? (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                ) : (
                  <XCircle size={18} className="mt-0.5 shrink-0" />
                )}
                <span>
                  <strong>{correct ? fr ? "Exact." : "Exactly." : fr ? "Pas tout à fait." : "Not quite."}</strong>{" "}
                  {question.explanation}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {Object.keys(answers).length > 0 && (
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="btn btn-ghost"
        >
          <RotateCcw size={15} /> {fr ? "Réinitialiser" : "Reset check"}
        </button>
      )}
    </div>
  );
}
