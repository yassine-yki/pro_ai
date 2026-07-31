import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Check,
  Clock3,
  Network,
} from "lucide-react";

import { KnowledgeCheck } from "@/components/math/KnowledgeCheck";
import {
  ConceptNote,
  Equation,
  InlineMath,
  LessonSection,
  MathSteps,
  NumberedParagraph,
  WorkedExample,
} from "@/components/math/LessonPrimitives";
import { MatrixPlayground } from "@/components/math/MatrixPlayground";
import { MathTopicLesson } from "@/components/math/MathTopicLesson";
import { remainingMathLessons } from "@/components/math/OtherMathLessons";
import {
  DotProductPlayground,
  VectorPlayground,
} from "@/components/math/VectorPlayground";
import { getAllMathTopics, getMathTopic } from "@/lib/data";
import { getServerLocale } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

const lessonSlug = "linear-algebra";

const outline = [
  ["vectors", "Vectors"],
  ["combinations", "Linear combinations"],
  ["dot-product", "Dot product"],
  ["matrices", "Matrices"],
  ["neural-layer", "A neural layer"],
  ["eigenvectors", "Eigenvectors"],
  ["check", "Knowledge check"],
] as const;

export function generateStaticParams() {
  return getAllMathTopics().map((topic) => ({ slug: topic.slug }));
}

export const dynamicParams = false;

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const topic = getMathTopic(params.slug);

  return {
    title: topic
      ? `${topic.title}: A Visual Introduction — AI Atlas`
      : "Math lesson — AI Atlas",
    description: topic?.description,
  };
}

export default function MathLessonPage({
  params,
}: {
  params: { slug: string };
}) {
  const locale = getServerLocale();
  const topic = getMathTopic(params.slug, locale);
  if (!topic) notFound();

  const expandedLesson = remainingMathLessons[params.slug];
  if (expandedLesson) {
    return <MathTopicLesson topic={topic} lesson={expandedLesson} />;
  }

  if (params.slug !== lessonSlug) notFound();

  return (
    <main>
      <header className="hero-grid border-b border-border py-14 sm:py-20">
        <div className="container-wide">
          <Link
            href="/math"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-text-secondary no-underline transition hover:text-accent"
          >
            <ArrowLeft size={16} />
            Math foundations
          </Link>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_310px] lg:items-end">
            <div>
              <div className="eyebrow mb-4">Math lesson 01</div>
              <h1 className="max-w-[850px] font-display text-[clamp(3.3rem,9vw,7.5rem)] leading-[0.84] tracking-[-0.035em]">
                Linear algebra,
                <br />
                made visual.
              </h1>
              <p className="mt-7 max-w-[680px] text-lg leading-relaxed text-text-secondary">
                Build intuition for vectors, dot products, and matrices—then
                use the same ideas to understand what a neural-network layer
                actually computes.
              </p>
            </div>

            <div className="rounded-[22px] border border-border bg-surface/85 p-5 shadow-sm backdrop-blur">
              <div className="mb-4 flex items-center gap-2 text-sm font-bold">
                <BrainCircuit size={18} className="text-accent" />
                What you will be able to do
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-text-secondary">
                {[
                  "Read and manipulate vectors",
                  "Interpret dot products as similarity",
                  "See matrices as transformations",
                  "Calculate one neural-network layer",
                ].map((goal) => (
                  <li key={goal} className="flex items-start gap-2">
                    <Check
                      size={15}
                      className="mt-1 shrink-0 text-intermediate"
                    />
                    {goal}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold text-text-secondary">
                <Clock3 size={14} />
                25–35 min · 3 interactive diagrams
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container-wide grid gap-12 py-10 lg:grid-cols-[190px_minmax(0,720px)] lg:justify-center">
        <aside className="hidden lg:block">
          <nav
            aria-label="Lesson outline"
            className="sticky top-24 border-l border-border pl-4"
          >
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-text-secondary">
              In this lesson
            </div>
            <ol className="space-y-2">
              {outline.map(([id, label], index) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group flex gap-2 text-xs text-text-secondary no-underline transition hover:text-accent"
                  >
                    <span className="font-mono text-[10px] opacity-50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0">
          <div className="pb-12">
            <div className="math-connection">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                <Network size={16} />
                The AI connection
              </div>
              <p className="leading-relaxed text-text-secondary">
                A model stores information as numbers. Vectors organize those
                numbers, dot products combine them, and matrices apply many dot
                products at once. Learning linear algebra means learning the
                grammar behind embeddings, attention, and neural layers.
              </p>
            </div>
          </div>

          <LessonSection
            id="vectors"
            label="01 · Objects"
            title="Vectors are ordered lists with direction"
          >
            <NumberedParagraph number={1}>
              A single number can describe one feature: the temperature, a
              price, or the brightness of one pixel. We call it a{" "}
              <strong className="text-text-primary">scalar</strong>. When one
              object needs several numbers—height, width, and depth—we collect
              them in an ordered list called a{" "}
              <strong className="text-text-primary">vector</strong>.
            </NumberedParagraph>

            <NumberedParagraph number={2}>
              In two dimensions, a vector can be drawn as an arrow. Its first
              component tells us how far to move horizontally; its second tells
              us how far to move vertically. The order matters:{" "}
              <InlineMath math="(3,1)" /> and <InlineMath math="(1,3)" /> end
              at different points.
            </NumberedParagraph>

            <Equation
              math={String.raw`\mathbf{v} = \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}`}
              label="A two-dimensional vector"
            />

            <VectorPlayground />

            <NumberedParagraph number={3}>
              The length of a vector is its{" "}
              <strong className="text-text-primary">magnitude</strong>, written
              {" "}
              <InlineMath math={String.raw`\lVert \mathbf{v} \rVert`} />. In
              two dimensions, the horizontal and vertical components
              form a right triangle, so Pythagoras gives the formula below.
            </NumberedParagraph>

            <Equation
              math={String.raw`\lVert \mathbf{v} \rVert = \sqrt{v_1^2 + v_2^2}`}
              label="Euclidean magnitude"
            />

            <WorkedExample number={1} title="Turn features into a vector">
              <p>
                Suppose an apartment is represented by floor area and number of
                bedrooms. After scaling both features, one apartment becomes{" "}
                <InlineMath
                  math={String.raw`\mathbf{x} = \begin{pmatrix}3 & 4\end{pmatrix}`}
                />
                .
              </p>
              <p>
                Its magnitude is{" "}
                <InlineMath
                  math={String.raw`\sqrt{3^2 + 4^2} = \sqrt{25} = 5`}
                />
                . The direction captures the proportion between its two
                features; the magnitude captures their combined size.
              </p>
            </WorkedExample>

            <ConceptNote title="Why feature scaling matters">
              If one feature is measured in thousands and another between zero
              and one, the larger scale can dominate vector lengths and dot
              products. Standardizing features puts their numerical influence
              on a more comparable footing.
            </ConceptNote>
          </LessonSection>

          <LessonSection
            id="combinations"
            label="02 · Operations"
            title="Build new vectors from old ones"
          >
            <NumberedParagraph number={4}>
              Vector addition works component by component. Geometrically, place
              the tail of the second arrow at the head of the first. The arrow
              from the original start to the final point is their sum.
            </NumberedParagraph>

            <Equation
              math={String.raw`\begin{pmatrix}a\\b\end{pmatrix} + \begin{pmatrix}c\\d\end{pmatrix} = \begin{pmatrix}a+c\\b+d\end{pmatrix}`}
              label="Component-wise addition"
            />

            <NumberedParagraph number={5}>
              Multiplying by a scalar stretches a vector. A negative scalar
              also reverses its direction. Expressions such as{" "}
              <InlineMath
                math={String.raw`2\mathbf{u}-0.5\mathbf{v}`}
              />{" "}
              are called{" "}
              <strong className="text-text-primary">linear combinations</strong>
              : weighted sums of vectors.
            </NumberedParagraph>

            <WorkedExample number={2} title="Combine two learned directions">
              <p>
                Let <InlineMath math={String.raw`\mathbf{u}=(1,2)`} /> describe
                one pattern and{" "}
                <InlineMath math={String.raw`\mathbf{v}=(3,-1)`} /> another.
                Calculate <InlineMath math={String.raw`2\mathbf{u}+\mathbf{v}`} />{" "}
                one component at a time:
              </p>
              <MathSteps
                math={String.raw`\begin{aligned}
                  2\mathbf{u}+\mathbf{v}
                  &= 2(1,2) + (3,-1) \\
                  &= (2,4) + (3,-1) \\
                  &= (5,3)
                \end{aligned}`}
              />
              <p>
                Neural models repeatedly form linear combinations: each output
                feature mixes input features using learned weights.
              </p>
            </WorkedExample>
          </LessonSection>

          <LessonSection
            id="dot-product"
            label="03 · Similarity"
            title="The dot product measures alignment"
          >
            <NumberedParagraph number={6}>
              The dot product multiplies matching components and adds the
              results. It accepts two vectors and returns one scalar.
            </NumberedParagraph>

            <Equation
              math={String.raw`\mathbf{u}\cdot\mathbf{v} = \sum_{i=1}^{n}u_i v_i = u_1v_1 + u_2v_2 + \cdots + u_nv_n`}
              label="Algebraic definition"
            />

            <NumberedParagraph number={7}>
              The same operation has a geometric meaning. It multiplies both
              magnitudes by the cosine of the angle between them. Similar
              directions give a positive result, perpendicular directions give
              zero, and opposing directions give a negative result.
            </NumberedParagraph>

            <Equation
              math={String.raw`\mathbf{u}\cdot\mathbf{v} = \lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos(\theta)`}
              label="Geometric definition"
            />

            <DotProductPlayground />

            <WorkedExample number={3} title="Compare two embeddings">
              <p>
                Let <InlineMath math={String.raw`\mathbf{a}=(1,2)`} /> and{" "}
                <InlineMath math={String.raw`\mathbf{b}=(2,1)`} />. Their dot
                product is <InlineMath math={String.raw`1(2)+2(1)=4`} />. Their
                magnitudes are both <InlineMath math={String.raw`\sqrt{5}`} />.
              </p>
              <MathSteps
                math={String.raw`\operatorname{cosine\ similarity}
                  = \frac{\mathbf{a}\cdot\mathbf{b}}
                  {\lVert\mathbf{a}\rVert\lVert\mathbf{b}\rVert}
                  = \frac{4}{\sqrt{5}\sqrt{5}}
                  = \frac{4}{5}
                  = 0.8`}
              />
              <p>
                A cosine similarity near 1 means the vectors point in similar
                directions. Embedding systems use this idea to retrieve text,
                images, or products with related meaning.
              </p>
            </WorkedExample>

            <ConceptNote title="Dot product versus cosine similarity" tone="warm">
              A raw dot product changes when either vector gets longer. Cosine
              similarity divides by both magnitudes, so it compares direction
              only. Use the normalized version when scale should not affect
              similarity.
            </ConceptNote>
          </LessonSection>

          <LessonSection
            id="matrices"
            label="04 · Transformations"
            title="Matrices move an entire space"
          >
            <NumberedParagraph number={8}>
              A matrix is a rectangular table of numbers. Multiplying a matrix
              by a vector creates a new vector. Each row takes a dot product
              with the input, so one matrix can calculate several weighted sums
              at once.
            </NumberedParagraph>

            <Equation
              math={String.raw`\begin{pmatrix}a&b\\c&d\end{pmatrix}
                \begin{pmatrix}x\\y\end{pmatrix}
                =
                \begin{pmatrix}ax+by\\cx+dy\end{pmatrix}`}
              label="A 2 × 2 matrix acting on a vector"
            />

            <NumberedParagraph number={9}>
              There is a useful visual interpretation: the matrix transforms
              the whole coordinate grid. It may stretch, rotate, shear, or
              reflect space. Every vector moves with the grid while straight
              lines and the origin remain intact.
            </NumberedParagraph>

            <MatrixPlayground />

            <WorkedExample number={4} title="Multiply a matrix by a vector">
              <p>
                Apply{" "}
                <InlineMath
                  math={String.raw`W=\begin{pmatrix}2&1\\-1&3\end{pmatrix}`}
                />{" "}
                to <InlineMath math={String.raw`\mathbf{x}=(4,2)`} />. Read one
                row at a time:
              </p>
              <MathSteps
                math={String.raw`\begin{aligned}
                  y_1 &= 2(4) + 1(2) = 10 \\
                  y_2 &= -1(4) + 3(2) = 2 \\
                  W\mathbf{x} &= \begin{pmatrix}10\\2\end{pmatrix}
                \end{aligned}`}
              />
              <p>
                The input had two features and the matrix produced two new
                features. Changing the matrix entries changes the
                transformation.
              </p>
            </WorkedExample>
          </LessonSection>

          <LessonSection
            id="neural-layer"
            label="05 · In a model"
            title="A neural layer is a matrix calculation"
          >
            <NumberedParagraph number={10}>
              A basic neural-network layer computes{" "}
              <InlineMath math={String.raw`\mathbf{y}=W\mathbf{x}+\mathbf{b}`} />.
              The vector <InlineMath math={String.raw`\mathbf{x}`} /> is the
              input, <InlineMath math="W" /> stores learned weights, and{" "}
              <InlineMath math={String.raw`\mathbf{b}`} /> is a bias vector.
              Each row of <InlineMath math="W" /> belongs to one output neuron.
            </NumberedParagraph>

            <Equation
              math={String.raw`\mathbf{y}=W\mathbf{x}+\mathbf{b}`}
              label="The linear part of a neural layer"
            />

            <WorkedExample number={5} title="Run one forward pass by hand">
              <p>
                Take <InlineMath math={String.raw`\mathbf{x}=(2,1)`} />,{" "}
                <InlineMath
                  math={String.raw`W=\begin{pmatrix}0.5&-1\\2&0.25\end{pmatrix}`}
                />
                , and <InlineMath math={String.raw`\mathbf{b}=(0.5,-1)`} />.
                Compute each neuron independently:
              </p>
              <MathSteps
                math={String.raw`\begin{aligned}
                  y_1 &= 0.5(2) + (-1)(1) + 0.5 = 0.5 \\
                  y_2 &= 2(2) + 0.25(1) - 1 = 3.25 \\
                  \mathbf{y} &= \begin{pmatrix}0.5\\3.25\end{pmatrix}
                \end{aligned}`}
              />
              <p>
                A nonlinear activation usually follows this step. Without that
                nonlinearity, stacking many layers would still collapse into a
                single matrix transformation.
              </p>
            </WorkedExample>

            <ConceptNote title="A compact mental model">
              A neuron asks: “How strongly does this input align with my weight
              vector?” The dot product answers, the bias shifts the answer, and
              the activation decides how much signal to pass onward.
            </ConceptNote>
          </LessonSection>

          <LessonSection
            id="eigenvectors"
            label="06 · Stable directions"
            title="Some directions do not turn"
          >
            <NumberedParagraph number={11}>
              Most vectors change both length and direction under a matrix
              transformation. An{" "}
              <strong className="text-text-primary">eigenvector</strong> is a
              special direction that does not turn. The matrix only scales it
              by a number <InlineMath math={String.raw`\lambda`} />, called its
              eigenvalue.
            </NumberedParagraph>

            <Equation
              math={String.raw`A\mathbf{v}=\lambda\mathbf{v}`}
              label="Eigenvector equation"
            />

            <NumberedParagraph number={12}>
              Principal component analysis uses these stable directions to find
              axes that explain the most variation in a dataset. This can
              compress many correlated features into a smaller, more useful
              representation.
            </NumberedParagraph>

            <ConceptNote title="Do not memorize this yet" tone="warm">
              For now, keep the picture: a matrix transforms the entire space,
              but a few directions may remain on their original line. A later
              lesson can derive how to find them.
            </ConceptNote>
          </LessonSection>

          <section id="check" className="scroll-mt-24 border-t border-border py-12">
            <KnowledgeCheck />
          </section>

          <section className="border-t border-border py-12">
            <div className="eyebrow mb-3">Concept map</div>
            <h2 className="mb-8 font-display text-4xl">Where this leads next</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="mb-2 text-xs font-bold text-accent">YOU ARE HERE</div>
                <h3 className="font-semibold">Linear algebra</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Represent and transform data.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="mb-2 text-xs font-bold text-intermediate">NEXT</div>
                <h3 className="font-semibold">Calculus</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Measure how model outputs change.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="mb-2 text-xs font-bold text-advanced">APPLY</div>
                <h3 className="font-semibold">Neural networks</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Learn weights that solve a task.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/math" className="btn btn-ghost">
                <ArrowLeft size={16} />
                All math topics
              </Link>
              <Link href="/tracks/intermediate" className="btn btn-primary">
                Apply it in the Intermediate track
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
