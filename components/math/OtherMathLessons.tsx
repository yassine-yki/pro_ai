import type { LessonDefinition } from "@/components/math/MathTopicLesson";
import {
  ConceptNote,
  Equation,
  InlineMath,
  MathSteps,
  NumberedParagraph,
  WorkedExample,
} from "@/components/math/LessonPrimitives";
import {
  BayesPlayground,
  DerivativePlayground,
  EntropyPlayground,
  GradientDescentPlayground,
  RegularizationPlayground,
} from "@/components/math/TopicPlaygrounds";

const calculus: LessonDefinition = {
  number: "02",
  hero: "Calculus,\nthe math of change.",
  subtitle:
    "See derivatives as local slopes, assemble them into gradients, and follow the chain rule through a neural network.",
  time: "25–35 min",
  interactiveCount: 1,
  objectives: [
    "Interpret a derivative as a local rate of change",
    "Read partial derivatives and gradients",
    "Apply the chain rule to composed functions",
    "Connect derivatives to backpropagation",
  ],
  aiConnection:
    "Training asks how a small change in every parameter would change the loss. Derivatives answer that question; gradients collect the answers; backpropagation applies the chain rule efficiently.",
  sections: [
    {
      id: "change",
      label: "01 · Functions",
      title: "A function connects input to output",
      content: (
        <>
          <NumberedParagraph number={1}>
            A function is a rule that turns an input into an output. A model is
            a function too: it takes features as input and produces a prediction.
            Calculus studies how that output changes when the input moves.
          </NumberedParagraph>
          <NumberedParagraph number={2}>
            Before measuring change at one exact point, measure it across an
            interval. The average rate of change is the rise in output divided by
            the run in input—the slope of a secant line through two points.
          </NumberedParagraph>
          <Equation
            math={String.raw`\text{average rate}=\frac{f(x+\Delta x)-f(x)}{\Delta x}`}
            label="Change over a finite interval"
          />
          <WorkedExample number={1} title="Measure average change">
            <p>
              For <InlineMath math={String.raw`f(x)=x^2`} />, compare{" "}
              <InlineMath math="x=2" /> with <InlineMath math="x=3" />.
            </p>
            <MathSteps
              math={String.raw`\frac{f(3)-f(2)}{3-2}
                =\frac{9-4}{1}=5`}
            />
            <p>
              Across this interval, the output rises by five units for each unit
              of input.
            </p>
          </WorkedExample>
        </>
      ),
    },
    {
      id: "derivative",
      label: "02 · Local slope",
      title: "A derivative zooms in on one point",
      content: (
        <>
          <NumberedParagraph number={3}>
            Shrink the interval until the second point is almost on top of the
            first. If the secant slopes approach one value, that limit is the
            derivative. It is the slope of the tangent line at that point.
          </NumberedParagraph>
          <Equation
            math={String.raw`f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}`}
            label="Definition of the derivative"
          />
          <DerivativePlayground />
          <NumberedParagraph number={4}>
            The derivative is itself a function. For{" "}
            <InlineMath math={String.raw`f(x)=x^2`} />, the derivative is{" "}
            <InlineMath math={String.raw`f'(x)=2x`} />. Positive values mean the
            function rises locally; negative values mean it falls.
          </NumberedParagraph>
          <ConceptNote title="A derivative is local">
            The derivative describes the function right beside the chosen point.
            It does not promise that the same slope remains accurate far away.
            That local approximation is what makes small optimisation steps work.
          </ConceptNote>
        </>
      ),
    },
    {
      id: "gradients",
      label: "03 · Many inputs",
      title: "Partial derivatives form a gradient",
      content: (
        <>
          <NumberedParagraph number={5}>
            A model depends on many parameters. A partial derivative changes one
            parameter while temporarily holding the others fixed. The symbol{" "}
            <InlineMath math={String.raw`\partial`} /> marks this one-variable-at-a-time
            derivative.
          </NumberedParagraph>
          <Equation
            math={String.raw`\nabla f=
              \begin{pmatrix}
                \frac{\partial f}{\partial x_1}\\
                \frac{\partial f}{\partial x_2}\\
                \vdots\\
                \frac{\partial f}{\partial x_n}
              \end{pmatrix}`}
            label="The gradient vector"
          />
          <NumberedParagraph number={6}>
            The gradient points in the direction of steepest increase. Therefore{" "}
            <InlineMath math={String.raw`-\nabla f`} /> points toward the
            steepest local decrease—the direction used by gradient descent.
          </NumberedParagraph>
          <WorkedExample number={2} title="Build a two-dimensional gradient">
            <p>
              Let <InlineMath math={String.raw`f(x,y)=x^2+3y^2`} />. Differentiate
              with respect to each input.
            </p>
            <MathSteps
              math={String.raw`\nabla f(x,y)=
                \begin{pmatrix}2x\\6y\end{pmatrix},
                \qquad
                \nabla f(2,-1)=
                \begin{pmatrix}4\\-6\end{pmatrix}`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "chain-rule",
      label: "04 · Composition",
      title: "The chain rule follows cause and effect",
      content: (
        <>
          <NumberedParagraph number={7}>
            Models compose functions: one layer produces a value consumed by the
            next. If <InlineMath math={String.raw`y=f(u)`} /> and{" "}
            <InlineMath math={String.raw`u=g(x)`} />, changing{" "}
            <InlineMath math="x" /> changes <InlineMath math="u" />, which then
            changes <InlineMath math="y" />.
          </NumberedParagraph>
          <Equation
            math={String.raw`\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}`}
            label="The chain rule"
          />
          <WorkedExample number={3} title="Differentiate through two steps">
            <p>
              Let <InlineMath math={String.raw`u=3x+1`} /> and{" "}
              <InlineMath math={String.raw`y=u^2`} />.
            </p>
            <MathSteps
              math={String.raw`\frac{dy}{dx}
                =\frac{dy}{du}\frac{du}{dx}
                =(2u)(3)
                =6(3x+1)`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "backprop",
      label: "05 · Learning",
      title: "Backpropagation is organized chain rule",
      content: (
        <>
          <NumberedParagraph number={8}>
            During a forward pass, a network stores intermediate values. During
            the backward pass, it starts at the loss and multiplies local
            derivatives in reverse order. Reused intermediate results make this
            far cheaper than differentiating every path separately.
          </NumberedParagraph>
          <Equation
            math={String.raw`\frac{\partial L}{\partial w}
              =\frac{\partial L}{\partial \hat y}
               \frac{\partial \hat y}{\partial z}
               \frac{\partial z}{\partial w}`}
            label="One path through a computation graph"
          />
          <ConceptNote title="The key question">
            Every backward message answers: “If this value increased a little,
            how would the final loss change?” Multiplying by a local derivative
            passes that sensitivity to the previous operation.
          </ConceptNote>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "What does f′(x) describe?",
      options: [
        "The total area under f",
        "The local rate at which f changes near x",
        "The largest value of f",
      ],
      answer: 1,
      explanation:
        "A derivative is the limiting slope near one input, so it measures local change.",
    },
    {
      prompt: "Which direction gives the steepest local decrease?",
      options: ["The gradient", "The negative gradient", "Any coordinate axis"],
      answer: 1,
      explanation:
        "The gradient points uphill; reversing it gives the steepest local descent.",
    },
    {
      prompt: "Why is the chain rule essential for neural networks?",
      options: [
        "Layers are composed functions",
        "It converts vectors into matrices",
        "It removes the need for a loss",
      ],
      answer: 0,
      explanation:
        "A network nests operations, and the chain rule propagates derivatives through that composition.",
    },
  ],
  next: {
    title: "Optimisation",
    description: "Use gradients to improve model parameters.",
    href: "/math/optimisation",
  },
  application: {
    title: "Backpropagation",
    description: "Compute how every weight contributes to model error.",
  },
};

const probability: LessonDefinition = {
  number: "03",
  hero: "Probability,\nreasoning under uncertainty.",
  subtitle:
    "Represent uncertain events, update beliefs with evidence, and connect likelihood to the losses used in classification.",
  time: "25–35 min",
  interactiveCount: 1,
  objectives: [
    "Interpret probabilities and conditional probabilities",
    "Use Bayes' theorem to update a belief",
    "Calculate expectation and variance",
    "Connect likelihood to cross-entropy loss",
  ],
  aiConnection:
    "Models rarely know an answer with certainty. They assign probabilities, learn distributions from data, and optimize parameters that make observed examples more likely.",
  sections: [
    {
      id: "events",
      label: "01 · Uncertainty",
      title: "Probability assigns weight to possible events",
      content: (
        <>
          <NumberedParagraph number={1}>
            A sample space lists everything that could happen. An event is a
            subset of those outcomes. Probability assigns each event a number
            between zero and one, with one meaning certainty.
          </NumberedParagraph>
          <Equation
            math={String.raw`0\le P(A)\le 1,\qquad P(\Omega)=1`}
            label="Basic probability rules"
          />
          <NumberedParagraph number={2}>
            For equally likely outcomes, probability is favorable outcomes
            divided by all outcomes. Real datasets are not always equally
            likely, so we estimate probabilities by frequencies or model them
            with a distribution.
          </NumberedParagraph>
          <WorkedExample number={1} title="Combine mutually exclusive classes">
            <p>
              If a classifier assigns 0.55 to cat and 0.30 to dog, those classes
              cannot occur together for a single-label example.
            </p>
            <MathSteps
              math={String.raw`P(\text{cat or dog})
                =P(\text{cat})+P(\text{dog})
                =0.55+0.30=0.85`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "conditional",
      label: "02 · Evidence",
      title: "Conditional probability changes the reference group",
      content: (
        <>
          <NumberedParagraph number={3}>
            <InlineMath math={String.raw`P(A\mid B)`} /> asks for the probability
            of <InlineMath math="A" /> among cases where{" "}
            <InlineMath math="B" /> is already known. The denominator narrows
            attention to that evidence.
          </NumberedParagraph>
          <Equation
            math={String.raw`P(A\mid B)=\frac{P(A\cap B)}{P(B)}`}
            label="Conditional probability"
          />
          <NumberedParagraph number={4}>
            Bayes&apos; theorem reverses a condition. It combines a prior belief
            about a cause with the likelihood of seeing the evidence under that
            cause.
          </NumberedParagraph>
          <Equation
            math={String.raw`P(A\mid B)=
              \frac{P(B\mid A)P(A)}{P(B)}`}
            label="Bayes' theorem"
          />
          <BayesPlayground />
          <ConceptNote title="Base rates matter">
            Even a fairly accurate detector can produce many false alarms when
            the condition it detects is rare. Bayes&apos; theorem makes that base
            rate visible instead of hiding it.
          </ConceptNote>
        </>
      ),
    },
    {
      id: "variables",
      label: "03 · Distributions",
      title: "A random variable turns outcomes into numbers",
      content: (
        <>
          <NumberedParagraph number={5}>
            A random variable maps each outcome to a number. Its distribution
            tells us which values are possible and how much probability each
            receives. Bernoulli models two outcomes; categorical models several;
            Gaussian models continuous values around a mean.
          </NumberedParagraph>
          <Equation
            math={String.raw`X\sim\operatorname{Bernoulli}(p),
              \qquad P(X=1)=p`}
            label="A binary random variable"
          />
          <NumberedParagraph number={6}>
            The expectation is a probability-weighted average. Variance measures
            the expected squared distance from that mean, so it quantifies
            spread rather than center.
          </NumberedParagraph>
          <Equation
            math={String.raw`\mathbb{E}[X]=\sum_x xP(X=x),
              \qquad
              \operatorname{Var}(X)=\mathbb{E}[(X-\mu)^2]`}
            label="Center and spread"
          />
          <WorkedExample number={2} title="Expected value of a Bernoulli variable">
            <MathSteps
              math={String.raw`\mathbb{E}[X]
                =0(1-p)+1(p)=p`}
            />
            <p>
              The expected value of a zero-or-one outcome equals its probability
              of being one.
            </p>
          </WorkedExample>
        </>
      ),
    },
    {
      id: "likelihood",
      label: "04 · Learning from data",
      title: "Likelihood scores parameters against observations",
      content: (
        <>
          <NumberedParagraph number={7}>
            Probability treats parameters as fixed and asks what data might
            appear. Likelihood holds the observed data fixed and compares
            candidate parameter values. Maximum likelihood chooses the
            parameters that best explain what was observed.
          </NumberedParagraph>
          <Equation
            math={String.raw`\hat\theta_{\mathrm{MLE}}
              =\arg\max_\theta\prod_{i=1}^{n}P(x_i\mid\theta)`}
            label="Maximum likelihood estimation"
          />
          <NumberedParagraph number={8}>
            Products of many small probabilities are awkward and can underflow.
            Taking a logarithm turns products into sums. Negating the log turns
            maximization into a minimization problem.
          </NumberedParagraph>
          <Equation
            math={String.raw`-\log\prod_i P(x_i\mid\theta)
              =-\sum_i\log P(x_i\mid\theta)`}
            label="Negative log-likelihood"
          />
        </>
      ),
    },
    {
      id: "classification",
      label: "05 · Predictions",
      title: "Cross-entropy rewards probability on the truth",
      content: (
        <>
          <NumberedParagraph number={9}>
            In classification, the target distribution puts all its mass on the
            correct class. Cross-entropy becomes the negative logarithm of the
            probability the model assigned to that class.
          </NumberedParagraph>
          <Equation
            math={String.raw`\mathcal{L}
              =-\sum_k y_k\log\hat p_k
              =-\log \hat p_{\text{true}}`}
            label="Categorical cross-entropy"
          />
          <WorkedExample number={3} title="Compare confident predictions">
            <MathSteps
              math={String.raw`\begin{aligned}
                -\log(0.9)&\approx 0.105\\
                -\log(0.1)&\approx 2.303
              \end{aligned}`}
            />
            <p>
              Confident probability on the correct class produces a small loss;
              confident probability away from it produces a large penalty.
            </p>
          </WorkedExample>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "What does P(A | B) mean?",
      options: [
        "The probability of A after learning B",
        "The probability that A and B are impossible",
        "The average of P(A) and P(B)",
      ],
      answer: 0,
      explanation:
        "Conditional probability restricts the reference group to cases where B is known.",
    },
    {
      prompt: "Why use log-likelihood?",
      options: [
        "It makes every probability larger",
        "It turns products into sums",
        "It removes model parameters",
      ],
      answer: 1,
      explanation:
        "Logs convert multiplied probabilities into numerically convenient sums.",
    },
    {
      prompt: "Which prediction receives lower cross-entropy for the true class?",
      options: ["Probability 0.9", "Probability 0.1", "They are equal"],
      answer: 0,
      explanation:
        "Negative log probability shrinks as the model assigns more mass to the true class.",
    },
  ],
  next: {
    title: "Information Theory",
    description: "Measure uncertainty, surprise, and distribution mismatch.",
    href: "/math/information-theory",
  },
  application: {
    title: "Probabilistic prediction",
    description: "Represent calibrated uncertainty instead of a single guess.",
  },
};

const optimisation: LessonDefinition = {
  number: "04",
  hero: "Optimisation,\nteaching a model.",
  subtitle:
    "Turn learning into a precise objective, follow gradients downhill, and understand why step size and noise matter.",
  time: "25–35 min",
  interactiveCount: 1,
  objectives: [
    "Write training as an optimisation problem",
    "Perform a gradient-descent update",
    "Diagnose learning rates that are too small or large",
    "Distinguish SGD, momentum, and Adam",
  ],
  aiConnection:
    "A model learns when an optimizer changes its parameters to reduce a loss. Architecture defines what the model can express; optimisation determines which useful parameters it actually finds.",
  sections: [
    {
      id: "objective",
      label: "01 · Goal",
      title: "Training begins with an objective",
      content: (
        <>
          <NumberedParagraph number={1}>
            An objective function assigns one score to a candidate set of model
            parameters. During training that score is usually a loss: lower means
            predictions agree better with the data.
          </NumberedParagraph>
          <Equation
            math={String.raw`\theta^\star=\arg\min_\theta \mathcal{L}(\theta)`}
            label="The training objective"
          />
          <NumberedParagraph number={2}>
            The loss surface is a landscape over parameter space. Each location
            is one model; its height is that model&apos;s loss. Optimisation is the
            search for a low point.
          </NumberedParagraph>
          <ConceptNote title="Loss is a design choice">
            The optimizer only follows the objective it receives. If the loss
            omits something you care about—fairness, calibration, latency—the
            optimizer has no reason to preserve it.
          </ConceptNote>
        </>
      ),
    },
    {
      id: "descent",
      label: "02 · Direction",
      title: "Gradient descent takes local downhill steps",
      content: (
        <>
          <NumberedParagraph number={3}>
            The gradient points toward the steepest local increase in loss.
            Subtracting it moves parameters in the opposite direction. The
            learning rate <InlineMath math={String.raw`\eta`} /> controls the
            length of that step.
          </NumberedParagraph>
          <Equation
            math={String.raw`\theta_{t+1}
              =\theta_t-\eta\nabla_\theta\mathcal{L}(\theta_t)`}
            label="Gradient-descent update"
          />
          <GradientDescentPlayground />
          <WorkedExample number={1} title="Take one gradient step">
            <p>
              For <InlineMath math={String.raw`\mathcal{L}(w)=w^2`} />, start at{" "}
              <InlineMath math="w=3" /> with{" "}
              <InlineMath math={String.raw`\eta=0.1`} />.
            </p>
            <MathSteps
              math={String.raw`\begin{aligned}
                \nabla\mathcal{L}(3)&=2(3)=6\\
                w_{\text{new}}&=3-0.1(6)=2.4\\
                \mathcal{L}(3)&=9,\qquad \mathcal{L}(2.4)=5.76
              \end{aligned}`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "rate",
      label: "03 · Step size",
      title: "The learning rate controls stability",
      content: (
        <>
          <NumberedParagraph number={4}>
            A tiny learning rate usually makes reliable but slow progress. A
            large rate can cross the valley, oscillate, or even make loss
            explode. There is no universally best value because curvature
            differs across problems and across training.
          </NumberedParagraph>
          <NumberedParagraph number={5}>
            Learning-rate schedules begin with larger exploratory steps and
            reduce them later for precise convergence. Warmup does the reverse
            briefly at the beginning, protecting unstable early training.
          </NumberedParagraph>
          <Equation
            math={String.raw`\eta_t=\eta_0\cdot\gamma^t,\qquad 0<\gamma<1`}
            label="A simple exponential decay schedule"
          />
        </>
      ),
    },
    {
      id: "stochastic",
      label: "04 · Data batches",
      title: "Stochastic gradients trade precision for speed",
      content: (
        <>
          <NumberedParagraph number={6}>
            Full-batch gradient descent examines every training example before
            one update. Stochastic gradient descent estimates the gradient from
            a mini-batch. The estimate is noisy, but it is much cheaper and
            updates more often.
          </NumberedParagraph>
          <Equation
            math={String.raw`g_t=\frac{1}{|B_t|}
              \sum_{i\in B_t}\nabla_\theta\ell_i(\theta_t)`}
            label="Mini-batch gradient estimate"
          />
          <NumberedParagraph number={7}>
            Momentum averages recent directions so consistent motion
            accumulates while opposing noise cancels. Adam additionally rescales
            each parameter using recent squared gradients.
          </NumberedParagraph>
          <WorkedExample number={2} title="Why mini-batches are noisy">
            <p>
              Suppose two examples produce gradients 4 and −2. The full
              two-example average is <InlineMath math="(4-2)/2=1" />. A
              one-example batch returns either 4 or −2—less accurate per step,
              but unbiased across many samples.
            </p>
          </WorkedExample>
        </>
      ),
    },
    {
      id: "landscape",
      label: "05 · Geometry",
      title: "Real loss surfaces have valleys and saddles",
      content: (
        <>
          <NumberedParagraph number={8}>
            Convex objectives have no bad local minima: every local minimum is
            global. Deep networks are non-convex, so their landscapes include
            flat regions, narrow valleys, and saddle points.
          </NumberedParagraph>
          <Equation
            math={String.raw`f(\lambda x+(1-\lambda)y)
              \le \lambda f(x)+(1-\lambda)f(y)`}
            label="Definition of a convex function"
          />
          <NumberedParagraph number={9}>
            In high dimensions, saddle points are often more common than strict
            local minima. Noise from mini-batches can help an optimizer leave
            flat or unstable regions.
          </NumberedParagraph>
          <ConceptNote title="Training loss is not the whole story" tone="warm">
            Reaching a very low training loss does not guarantee good
            performance on unseen data. Optimisation must be paired with
            validation and regularisation.
          </ConceptNote>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "Why subtract the gradient?",
      options: [
        "It points toward steepest local decrease",
        "It makes the loss convex",
        "It removes noise from the data",
      ],
      answer: 0,
      explanation:
        "The gradient points uphill, so its negative points in the steepest local downhill direction.",
    },
    {
      prompt: "What can happen when the learning rate is too large?",
      options: [
        "The optimizer may overshoot and diverge",
        "The gradient becomes exact",
        "The model always generalizes better",
      ],
      answer: 0,
      explanation:
        "Oversized steps can cross valleys repeatedly or move into regions with even larger loss.",
    },
    {
      prompt: "Why use mini-batches?",
      options: [
        "They produce cheaper, frequent gradient estimates",
        "They guarantee the global minimum",
        "They remove the need for data",
      ],
      answer: 0,
      explanation:
        "Mini-batches make each update affordable, accepting controlled gradient noise in return.",
    },
  ],
  next: {
    title: "Linear Models",
    description: "See loss and regularisation in the simplest predictive models.",
    href: "/math/linear-models",
  },
  application: {
    title: "Training loops",
    description: "Update millions of model parameters from batches of data.",
  },
};

const informationTheory: LessonDefinition = {
  number: "05",
  hero: "Information theory,\nmeasuring surprise.",
  subtitle:
    "Turn uncertainty into bits, compare probability distributions, and understand the quantities hiding inside common AI losses.",
  time: "20–30 min",
  interactiveCount: 1,
  objectives: [
    "Measure surprise with self-information",
    "Interpret entropy as average uncertainty",
    "Distinguish cross-entropy from KL divergence",
    "Explain mutual information",
  ],
  aiConnection:
    "Classification loss, compression, variational inference, and representation learning all ask how much uncertainty remains or how different two probability distributions are.",
  sections: [
    {
      id: "surprise",
      label: "01 · Information",
      title: "Rare events carry more information",
      content: (
        <>
          <NumberedParagraph number={1}>
            Learning that the sun rose today changes little because it was
            already expected. Learning that a shuffled deck produced a specific
            order changes much more. Information should therefore decrease as
            probability increases.
          </NumberedParagraph>
          <Equation
            math={String.raw`I(x)=-\log_2 P(x)`}
            label="Self-information in bits"
          />
          <NumberedParagraph number={2}>
            The logarithm makes independent surprises additive. Two independent
            events with probabilities <InlineMath math="p" /> and{" "}
            <InlineMath math="q" /> have joint surprise{" "}
            <InlineMath math={String.raw`-\log_2(pq)=-\log_2p-\log_2q`} />.
          </NumberedParagraph>
          <WorkedExample number={1} title="Compare common and rare outcomes">
            <MathSteps
              math={String.raw`\begin{aligned}
                I(P=1/2)&=-\log_2(1/2)=1\text{ bit}\\
                I(P=1/16)&=-\log_2(1/16)=4\text{ bits}
              \end{aligned}`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "entropy",
      label: "02 · Uncertainty",
      title: "Entropy is expected surprise",
      content: (
        <>
          <NumberedParagraph number={3}>
            Entropy averages self-information over all possible outcomes. A
            predictable distribution has low entropy; a distribution spread
            evenly across possibilities has high entropy.
          </NumberedParagraph>
          <Equation
            math={String.raw`H(P)=-\sum_x P(x)\log_2P(x)`}
            label="Shannon entropy"
          />
          <EntropyPlayground />
          <NumberedParagraph number={4}>
            A balanced coin has one bit of entropy because either outcome is
            equally plausible. A coin that almost always lands heads has much
            less entropy because its outcome is easier to predict.
          </NumberedParagraph>
        </>
      ),
    },
    {
      id: "cross-entropy",
      label: "03 · Prediction",
      title: "Cross-entropy scores one distribution with another",
      content: (
        <>
          <NumberedParagraph number={5}>
            Cross-entropy measures the average code length when data comes from
            a true distribution <InlineMath math="P" /> but we encode it using a
            model distribution <InlineMath math="Q" />.
          </NumberedParagraph>
          <Equation
            math={String.raw`H(P,Q)=-\sum_x P(x)\log Q(x)`}
            label="Cross-entropy"
          />
          <WorkedExample number={2} title="Score a binary prediction">
            <p>
              The true label is one and the model predicts{" "}
              <InlineMath math={String.raw`\hat p=0.8`} />.
            </p>
            <MathSteps
              math={String.raw`-\left[1\log(0.8)+0\log(0.2)\right]
                =-\log(0.8)\approx0.223`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "kl",
      label: "04 · Mismatch",
      title: "KL divergence isolates model mismatch",
      content: (
        <>
          <NumberedParagraph number={6}>
            Cross-entropy contains uncertainty inherent in the data plus extra
            cost from using the wrong distribution. KL divergence is exactly
            that extra cost.
          </NumberedParagraph>
          <Equation
            math={String.raw`D_{\mathrm{KL}}(P\Vert Q)
              =\sum_xP(x)\log\frac{P(x)}{Q(x)}
              =H(P,Q)-H(P)`}
            label="Kullback–Leibler divergence"
          />
          <NumberedParagraph number={7}>
            KL divergence is always nonnegative and becomes zero only when the
            distributions match. It is not a geometric distance because
            swapping <InlineMath math="P" /> and <InlineMath math="Q" /> usually
            changes the result.
          </NumberedParagraph>
          <ConceptNote title="Direction matters" tone="warm">
            <InlineMath math={String.raw`D_{\mathrm{KL}}(P\Vert Q)`} /> heavily
            penalizes a model that assigns tiny probability where the true
            distribution has mass. The reverse direction emphasizes a different
            failure mode.
          </ConceptNote>
        </>
      ),
    },
    {
      id: "mutual-information",
      label: "05 · Dependence",
      title: "Mutual information measures shared uncertainty",
      content: (
        <>
          <NumberedParagraph number={8}>
            Mutual information asks how much learning one variable reduces
            uncertainty about another. Independent variables share no
            information; perfectly linked variables share as much information
            as their entropy allows.
          </NumberedParagraph>
          <Equation
            math={String.raw`I(X;Y)=H(X)-H(X\mid Y)
              =D_{\mathrm{KL}}\!\left(P_{XY}\Vert P_XP_Y\right)`}
            label="Mutual information"
          />
          <NumberedParagraph number={9}>
            Representation learning often seeks features that retain information
            useful for a target while discarding irrelevant details. Mutual
            information gives a language for that tradeoff.
          </NumberedParagraph>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "Which event carries more self-information?",
      options: [
        "An event with probability 0.01",
        "An event with probability 0.9",
        "They carry the same amount",
      ],
      answer: 0,
      explanation:
        "Self-information increases as probability decreases, so rarer events are more surprising.",
    },
    {
      prompt: "When is binary entropy highest?",
      options: ["At p = 0", "At p = 0.5", "At p = 1"],
      answer: 1,
      explanation:
        "A balanced binary outcome is maximally uncertain and therefore has maximum entropy.",
    },
    {
      prompt: "What does KL divergence measure?",
      options: [
        "Extra coding cost from distribution mismatch",
        "The number of model parameters",
        "The slope of a loss function",
      ],
      answer: 0,
      explanation:
        "KL divergence isolates the extra expected information cost of using Q when the data follows P.",
    },
  ],
  next: {
    title: "Probability",
    description: "Return to the distributions these quantities summarize.",
    href: "/math/probability",
  },
  application: {
    title: "Losses and compression",
    description: "Train predictive distributions and compact representations.",
  },
};

const linearModels: LessonDefinition = {
  number: "06",
  hero: "Linear models,\nsimple but revealing.",
  subtitle:
    "Fit predictions to data, separate underfitting from overfitting, and see regularisation from both optimisation and Bayesian viewpoints.",
  time: "25–35 min",
  interactiveCount: 1,
  objectives: [
    "Write and interpret a linear prediction",
    "Derive the mean-squared-error objective",
    "Explain the bias–variance tradeoff",
    "Compare L1, L2, and Bayesian regularisation",
  ],
  aiConnection:
    "Linear models expose the same ingredients used by larger systems—features, weights, loss, regularisation, and generalisation—without hiding them behind depth.",
  sections: [
    {
      id: "prediction",
      label: "01 · Model",
      title: "A linear model forms a weighted sum",
      content: (
        <>
          <NumberedParagraph number={1}>
            A linear model multiplies each feature by a learned weight, adds the
            results, and includes a bias. Each weight describes how the
            prediction changes when that feature increases by one unit while
            the others stay fixed.
          </NumberedParagraph>
          <Equation
            math={String.raw`\hat y=\mathbf{w}^{\mathsf T}\mathbf{x}+b
              =\sum_{j=1}^{d}w_jx_j+b`}
            label="Linear prediction"
          />
          <NumberedParagraph number={2}>
            “Linear” refers to the parameters. Features may already contain
            transformations such as <InlineMath math={String.raw`x^2`} /> or
            interaction terms. The model remains linear in its learned weights.
          </NumberedParagraph>
          <WorkedExample number={1} title="Predict from two features">
            <p>
              Let <InlineMath math={String.raw`\mathbf{x}=(3,2)`} />,{" "}
              <InlineMath math={String.raw`\mathbf{w}=(1.5,-0.5)`} />, and{" "}
              <InlineMath math="b=1" />.
            </p>
            <MathSteps
              math={String.raw`\hat y=1.5(3)-0.5(2)+1=4.5`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "fitting",
      label: "02 · Error",
      title: "Least squares fits the residuals",
      content: (
        <>
          <NumberedParagraph number={3}>
            A residual is observed value minus predicted value. Squaring
            residuals prevents positive and negative errors from canceling and
            penalizes large misses more strongly.
          </NumberedParagraph>
          <Equation
            math={String.raw`\operatorname{MSE}(\mathbf{w},b)
              =\frac{1}{n}\sum_{i=1}^{n}
               \left(y_i-\mathbf{w}^{\mathsf T}\mathbf{x}_i-b\right)^2`}
            label="Mean squared error"
          />
          <NumberedParagraph number={4}>
            Minimizing squared error is also maximum likelihood when residuals
            are modeled as independent Gaussian noise with constant variance.
            An optimisation rule can therefore encode a probabilistic
            assumption.
          </NumberedParagraph>
          <WorkedExample number={2} title="Calculate a small MSE">
            <p>
              Predictions 2 and 5 correspond to targets 3 and 3.
            </p>
            <MathSteps
              math={String.raw`\operatorname{MSE}
                =\frac{(3-2)^2+(3-5)^2}{2}
                =\frac{1+4}{2}=2.5`}
            />
          </WorkedExample>
        </>
      ),
    },
    {
      id: "generalisation",
      label: "03 · New data",
      title: "Bias and variance pull in opposite directions",
      content: (
        <>
          <NumberedParagraph number={5}>
            A model with too little flexibility makes systematic mistakes:
            high bias. A model that reacts too strongly to the particular
            training sample has high variance. Both can raise error on unseen
            data.
          </NumberedParagraph>
          <Equation
            math={String.raw`\mathbb{E}\!\left[(y-\hat f(x))^2\right]
              =\operatorname{Bias}^2+\operatorname{Variance}+\sigma^2`}
            label="Bias–variance decomposition"
          />
          <NumberedParagraph number={6}>
            Training error usually falls as flexibility increases. Validation
            error often falls at first, then rises when the model begins fitting
            noise. That gap is evidence of overfitting, not proof of a particular
            cause.
          </NumberedParagraph>
          <ConceptNote title="Evaluate on unseen examples">
            Training performance answers how well the model remembers what it
            saw. Validation performance estimates how well its learned pattern
            transfers.
          </ConceptNote>
        </>
      ),
    },
    {
      id: "regularisation",
      label: "04 · Restraint",
      title: "Regularisation charges for large weights",
      content: (
        <>
          <NumberedParagraph number={7}>
            Regularisation adds a complexity penalty to the data-fitting loss.
            L2 penalizes squared weights and shrinks them smoothly. L1 penalizes
            absolute weights and can drive some exactly to zero.
          </NumberedParagraph>
          <Equation
            math={String.raw`\mathcal{J}(\mathbf{w})
              =\mathcal{L}_{\text{data}}(\mathbf{w})
               +\lambda\lVert\mathbf{w}\rVert_2^2`}
            label="L2-regularized objective"
          />
          <RegularizationPlayground />
          <NumberedParagraph number={8}>
            Larger <InlineMath math={String.raw`\lambda`} /> prioritizes smaller
            weights more strongly. Too little regularisation may overfit; too
            much may erase useful signal and underfit.
          </NumberedParagraph>
        </>
      ),
    },
    {
      id: "bayesian",
      label: "05 · Prior beliefs",
      title: "Regularisation has a Bayesian interpretation",
      content: (
        <>
          <NumberedParagraph number={9}>
            Bayesian inference combines a likelihood from data with a prior over
            parameters. Maximum a posteriori estimation chooses the most likely
            parameter value after seeing the data.
          </NumberedParagraph>
          <Equation
            math={String.raw`\theta_{\mathrm{MAP}}
              =\arg\max_\theta
               P(\mathcal{D}\mid\theta)P(\theta)`}
            label="Maximum a posteriori estimation"
          />
          <NumberedParagraph number={10}>
            A zero-centered Gaussian prior on weights produces an L2 penalty
            after taking negative logarithms. A Laplace prior produces L1. The
            penalty is therefore a statement about which parameters seemed
            plausible before observing data.
          </NumberedParagraph>
          <Equation
            math={String.raw`-\log P(\mathbf{w})
              =\frac{1}{2\sigma^2}\lVert\mathbf{w}\rVert_2^2+\text{constant}`}
            label="Gaussian prior becomes an L2 penalty"
          />
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "What does a linear model compute?",
      options: [
        "A weighted sum of features plus a bias",
        "Only the largest feature",
        "A probability without parameters",
      ],
      answer: 0,
      explanation:
        "Each feature is multiplied by a learned weight, then the contributions and bias are added.",
    },
    {
      prompt: "What does high variance often look like?",
      options: [
        "Sensitivity to the particular training sample",
        "The same systematic error everywhere",
        "Identical train and validation behavior",
      ],
      answer: 0,
      explanation:
        "High-variance models change strongly with the sampled data and often overfit its noise.",
    },
    {
      prompt: "Which prior corresponds to L2 regularisation?",
      options: ["Gaussian", "Uniform over all real values", "Categorical"],
      answer: 0,
      explanation:
        "The negative log of a zero-centered Gaussian prior is proportional to the squared L2 norm.",
    },
  ],
  next: {
    title: "Linear Algebra",
    description: "Return to the vector operations behind weighted sums.",
    href: "/math/linear-algebra",
  },
  application: {
    title: "Generalisation",
    description: "Balance data fit against model complexity.",
  },
};

export const remainingMathLessons: Record<string, LessonDefinition> = {
  calculus,
  probability,
  optimisation,
  "information-theory": informationTheory,
  "linear-models": linearModels,
};
