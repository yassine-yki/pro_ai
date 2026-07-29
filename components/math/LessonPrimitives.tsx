import type { ReactNode } from "react";
import katex from "katex";

function renderLatex(math: string, displayMode: boolean) {
  return katex.renderToString(math, {
    displayMode,
    throwOnError: false,
    output: "htmlAndMathml",
    strict: "warn",
  });
}

export function InlineMath({ math }: { math: string }) {
  return (
    <span
      className="latex-inline text-text-primary"
      dangerouslySetInnerHTML={{ __html: renderLatex(math, false) }}
    />
  );
}

export function MathSteps({ math }: { math: string }) {
  return (
    <div
      className="latex-steps overflow-x-auto rounded-xl bg-bg px-4 py-5 text-text-primary"
      dangerouslySetInnerHTML={{ __html: renderLatex(math, true) }}
    />
  );
}

export function LessonSection({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-12">
      <div className="mb-8">
        <div className="eyebrow mb-2">{label}</div>
        <h2 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-none">
          {title}
        </h2>
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

export function NumberedParagraph({
  number,
  children,
}: {
  number: number;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[2rem_1fr] gap-3 text-[1.02rem] leading-[1.85] text-text-secondary sm:grid-cols-[2.5rem_1fr]">
      <span className="pt-0.5 font-mono text-xs text-text-secondary/55">
        {String(number).padStart(2, "0")}
      </span>
      <p>{children}</p>
    </div>
  );
}

export function Equation({
  math,
  label,
}: {
  math: string;
  label?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface px-5 py-6 text-center">
      <div
        className="latex-display text-[clamp(1.15rem,3vw,1.55rem)] text-text"
        dangerouslySetInnerHTML={{ __html: renderLatex(math, true) }}
      />
      {label && (
        <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
          {label}
        </div>
      )}
    </div>
  );
}

export function ConceptNote({
  title,
  children,
  tone = "accent",
}: {
  title: string;
  children: ReactNode;
  tone?: "accent" | "warm";
}) {
  return (
    <aside
      className={`rounded-2xl border p-5 ${
        tone === "warm"
          ? "border-advanced/30 bg-advanced/5"
          : "border-accent/25 bg-accent-soft"
      }`}
    >
      <div
        className={`mb-2 text-xs font-bold uppercase tracking-[0.14em] ${
          tone === "warm" ? "text-advanced" : "text-accent"
        }`}
      >
        {title}
      </div>
      <div className="text-sm leading-relaxed text-text-secondary">{children}</div>
    </aside>
  );
}

export function WorkedExample({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[22px] border border-border bg-surface p-6 sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-text-primary text-xs font-bold text-bg">
          {number}
        </span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-text-secondary">
            Worked example
          </div>
          <h3 className="text-lg font-bold">{title}</h3>
        </div>
      </div>
      <div className="space-y-4 text-sm leading-relaxed text-text-secondary">
        {children}
      </div>
    </div>
  );
}
