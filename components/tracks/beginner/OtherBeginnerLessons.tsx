import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import type { BeginnerLessonDefinition } from "@/components/tracks/beginner/BeginnerModuleExperience";
import {
  FairnessPlayground,
  ImpactExplorer,
  LearningExperiment,
  PromptWorkshop,
  SystemTypeSorter,
} from "@/components/tracks/beginner/BeginnerModuleInteractives";

function CardGrid({
  items,
}: {
  items: { label: string; title: string; text: string; tone?: string }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-border bg-surface p-5">
          <div
            className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
              item.tone ?? "text-beginner"
            }`}
          >
            {item.label}
          </div>
          <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

function Flow({
  steps,
}: {
  steps: { label: string; text: string }[];
}) {
  return (
    <div className="grid gap-2 rounded-[24px] border border-border bg-bg p-4 sm:p-6 md:grid-cols-[repeat(7,minmax(0,1fr))] md:items-center">
      {steps.map((step, index) => (
        <div key={step.label} className="contents">
          <div className="rounded-2xl border border-border bg-surface p-4 md:col-span-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-beginner text-xs font-bold text-white">
              {index + 1}
            </span>
            <h3 className="mt-3 text-sm font-bold">{step.label}</h3>
            <p className="mt-1 text-xs leading-relaxed text-text-secondary">{step.text}</p>
          </div>
          {index < steps.length - 1 && (
            <ArrowRight className="mx-auto rotate-90 text-text-secondary md:rotate-0" size={17} />
          )}
        </div>
      ))}
    </div>
  );
}

function Callout({
  title,
  children,
  tone = "purple",
}: {
  title: string;
  children: ReactNode;
  tone?: "purple" | "amber" | "green";
}) {
  const classes = {
    purple: "border-beginner/25 bg-beginner/7 text-beginner",
    amber: "border-advanced/25 bg-advanced/7 text-advanced",
    green: "border-intermediate/25 bg-intermediate/7 text-intermediate",
  };

  return (
    <div className={`mt-5 rounded-2xl border p-5 ${classes[tone]}`}>
      <div className="text-xs font-bold uppercase tracking-wider">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-text-secondary">{children}</div>
    </div>
  );
}

const m2: BeginnerLessonDefinition = {
  moduleId: "M2",
  number: "02",
  hero: "How machines\nlearn.",
  subtitle:
    "Turn examples into predictions, separate practice from the real test, and discover why a model can memorize without truly learning.",
  duration: "15 min",
  hook: {
    question: "A model scores 100% on the examples it studied. Is it ready?",
    options: ["Yes—perfect means finished", "Not until it handles new examples", "Only if it trained quickly"],
    answer: 1,
    explanation:
      "Training performance can come from memorization. The real test is whether the pattern transfers to examples the model never saw.",
  },
  goals: [
    "Identify examples, features, labels, and predictions",
    "Explain what training changes inside a model",
    "Separate practice from testing and recognize overfitting",
  ],
  visualSteps: [
    { label: "Observe", title: "Collect examples", text: "Show the system what the task looks like." },
    { label: "Adjust", title: "Reduce mistakes", text: "Change the model using feedback from errors." },
    { label: "Test", title: "Try something new", text: "Check whether the pattern generalizes." },
  ],
  chapters: [
    {
      id: "chapter-1",
      eyebrow: "The vocabulary",
      title: "Learning starts with examples",
      intro:
        "A dataset is a collection of examples. Features describe each example; a label is the answer we want the model to learn when one is available.",
      content: (
        <>
          <CardGrid
            items={[
              { label: "Example", title: "One row or object", text: "A house, email, photo, customer, or sound clip." },
              { label: "Features", title: "Useful descriptions", text: "Size, words, pixels, history, location, or measurements." },
              { label: "Label", title: "The target answer", text: "Spam/not spam, price, category, or future outcome." },
              { label: "Prediction", title: "The model's estimate", text: "Its best answer after applying the learned pattern." },
            ]}
          />
          <Callout title="The first hard truth">
            A model can only learn from signals present in its examples. Missing,
            incorrect, or unrepresentative data creates limits before training
            even starts.
          </Callout>
        </>
      ),
    },
    {
      id: "chapter-2",
      eyebrow: "Run the experiment",
      title: "Training balances fit and flexibility",
      intro:
        "More examples usually help, but quantity is not enough. Data quality and model flexibility determine whether the system discovers a durable pattern or memorizes noise.",
      content: <LearningExperiment />,
    },
    {
      id: "chapter-3",
      eyebrow: "Keep the test honest",
      title: "Practice data and test data have different jobs",
      intro:
        "Using the same examples to learn and evaluate is like studying from an answer sheet and then taking the identical test.",
      content: (
        <>
          <Flow
            steps={[
              { label: "Training set", text: "Changes the model's parameters." },
              { label: "Validation set", text: "Guides choices during development." },
              { label: "Test set", text: "Estimates final performance once." },
            ]}
          />
          <Callout title="Data leakage" tone="amber">
            If information from the test set influences training, the final score
            is no longer an honest estimate of performance on new data.
          </Callout>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "What is a feature?",
      options: ["A measurable description used as input", "Always the correct answer", "The final test score"],
      answer: 0,
      explanation: "Features are the input descriptions from which the model estimates a pattern.",
    },
    {
      prompt: "Why keep a test set separate?",
      options: ["To provide an honest new-data check", "To make training slower", "To add more labels"],
      answer: 0,
      explanation: "An untouched test set estimates how well the finished process transfers beyond its training data.",
    },
    {
      prompt: "What usually signals overfitting?",
      options: ["Strong train score but weak test score", "Both scores improving together", "A small dataset file"],
      answer: 0,
      explanation: "A large train–test gap suggests the model learned training-specific details that do not transfer.",
    },
  ],
  mission: {
    title: "Plan a trustworthy learning experiment",
    prompt: "Imagine a model that identifies damaged products from photos. Mark the decisions needed before anyone trusts its score.",
    steps: [
      "Define exactly what counts as damaged and who provides the labels.",
      "Collect photos across lighting, camera, product, and damage conditions.",
      "Keep validation and test examples separate from training.",
      "Measure misses and false alarms on new photos—not only overall accuracy.",
    ],
    completion: "You designed the skeleton of a real machine-learning experiment.",
  },
  previous: { id: "M1", title: "What is AI?" },
  next: { id: "M3", title: "Types of AI Systems" },
};

const m3: BeginnerLessonDefinition = {
  moduleId: "M3",
  number: "03",
  hero: "Different problems,\ndifferent AI systems.",
  subtitle:
    "Sort the major learning styles, understand what feedback each one receives, and choose a sensible approach for a task.",
  duration: "15 min",
  hook: {
    question: "Does every AI model learn from correct answers?",
    options: ["Yes, all data must be labeled", "No, feedback can take several forms", "Only generative models learn"],
    answer: 1,
    explanation:
      "Some systems learn from labels, others discover structure, some learn from rewards, and generative systems learn patterns that let them create.",
  },
  goals: [
    "Distinguish supervised, unsupervised, reinforcement, and generative systems",
    "Identify the kind of feedback each approach needs",
    "Choose an approach based on the problem and available evidence",
  ],
  visualSteps: [
    { label: "Task", title: "What should happen?", text: "Predict, group, generate, or choose an action." },
    { label: "Feedback", title: "What can teach it?", text: "Labels, structure, rewards, or patterns in examples." },
    { label: "System", title: "Match method to evidence", text: "The learning setup follows from the task." },
  ],
  chapters: [
    {
      id: "chapter-1",
      eyebrow: "Sort the approaches",
      title: "Learning systems receive different kinds of feedback",
      intro:
        "The most useful question is not “Which algorithm sounds advanced?” It is “What information tells the system that it is improving?”",
      content: <SystemTypeSorter />,
    },
    {
      id: "chapter-2",
      eyebrow: "Four families",
      title: "Labels, structure, rewards, and generation",
      intro:
        "These categories overlap in real products, but they provide a clear first map of how learning problems are organized.",
      content: (
        <CardGrid
          items={[
            { label: "Correct answers", title: "Supervised learning", text: "Learn a mapping from inputs to known targets." },
            { label: "No labels", title: "Unsupervised learning", text: "Find clusters, structure, or compressed representations." },
            { label: "Actions + rewards", title: "Reinforcement learning", text: "Learn behavior through consequences over time." },
            { label: "Create examples", title: "Generative AI", text: "Model patterns well enough to produce new content." },
          ]}
        />
      ),
    },
    {
      id: "chapter-3",
      eyebrow: "Choose responsibly",
      title: "Start from the task, evidence, and cost of mistakes",
      intro:
        "Two teams can face similar data but need different systems because their decisions, feedback, and failure costs differ.",
      content: (
        <>
          <Flow
            steps={[
              { label: "Define outcome", text: "State the behavior that creates value." },
              { label: "Inspect evidence", text: "Identify labels, feedback, and data limits." },
              { label: "Evaluate risk", text: "Measure the mistakes that matter in context." },
            ]}
          />
          <Callout title="The simplest adequate system often wins" tone="green">
            A complex model adds maintenance, cost, and new failure modes. Choose
            complexity when evidence shows it meaningfully improves the outcome.
          </Callout>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "Which approach learns from explicit target labels?",
      options: ["Supervised learning", "Unsupervised learning", "Random search"],
      answer: 0,
      explanation: "Supervised learning uses input–target pairs as feedback.",
    },
    {
      prompt: "What teaches a reinforcement-learning agent?",
      options: ["Rewards and consequences", "Only labeled photos", "A fixed output table"],
      answer: 0,
      explanation: "The agent connects actions to later rewards through interaction with an environment.",
    },
    {
      prompt: "What is a key limitation of generated content?",
      options: ["Plausible output may still be false", "It can only contain numbers", "It never reflects training patterns"],
      answer: 0,
      explanation: "Generative models optimize plausible continuation or reconstruction, not an automatic guarantee of truth.",
    },
  ],
  mission: {
    title: "Choose an AI approach",
    prompt: "A wildlife team has unlabeled camera images, a small set of expert labels, and a goal of detecting rare animals.",
    steps: [
      "Use unsupervised structure to explore the large unlabeled collection.",
      "Use the expert-labeled subset to train and validate a supervised detector.",
      "Measure rare-animal misses separately from overall accuracy.",
      "Keep expert review for uncertain or high-impact sightings.",
    ],
    completion: "You combined learning approaches around the evidence actually available.",
  },
  previous: { id: "M2", title: "How Machines Learn" },
  next: { id: "M4", title: "AI in the Real World" },
};

const m4: BeginnerLessonDefinition = {
  moduleId: "M4",
  number: "04",
  hero: "AI in the\nreal world.",
  subtitle:
    "Follow models from raw input to human decisions, examine where value appears, and notice where a technically accurate model can still fail.",
  duration: "15 min",
  hook: {
    question: "When an AI model makes a prediction, is the job finished?",
    options: ["Yes—the prediction is the product", "No—it must fit a larger human system", "Only if accuracy exceeds 50%"],
    answer: 1,
    explanation:
      "A prediction creates value only when it reaches the right person, at the right time, with a useful action and safeguards.",
  },
  goals: [
    "Trace input, model, output, and human action",
    "Explain why workflow fit matters alongside accuracy",
    "Recognize monitoring and feedback after deployment",
  ],
  visualSteps: [
    { label: "Sense", title: "Collect a signal", text: "Images, text, behavior, sensors, or records." },
    { label: "Estimate", title: "Run a model", text: "Transform the input into a score or generated result." },
    { label: "Act", title: "Fit the workflow", text: "A person or system decides what happens next." },
  ],
  chapters: [
    {
      id: "chapter-1",
      eyebrow: "Follow the pipeline",
      title: "A model is one part of a larger system",
      intro:
        "Real-world AI includes data collection, interfaces, human judgment, policies, monitoring, and feedback—not only an algorithm.",
      content: <ImpactExplorer />,
    },
    {
      id: "chapter-2",
      eyebrow: "Look past accuracy",
      title: "The same score can hide very different consequences",
      intro:
        "A missed music recommendation is inconvenient. A missed disease warning can be dangerous. Evaluation must reflect who is affected and what each mistake costs.",
      content: (
        <>
          <CardGrid
            items={[
              { label: "False alarm", title: "The system flags what is safe", text: "Can waste attention, create cost, or unfairly burden people.", tone: "text-advanced" },
              { label: "Miss", title: "The system overlooks what matters", text: "Can hide fraud, defects, risks, or needed support.", tone: "text-red-600 dark:text-red-300" },
              { label: "Delay", title: "The answer arrives too late", text: "A correct prediction can still be useless outside the workflow window." },
              { label: "Adoption", title: "People do not trust or use it", text: "Value disappears when the interface and process do not fit." },
            ]}
          />
          <Callout title="A better question">
            Instead of asking only “How accurate is the model?”, ask “What
            decisions change, for whom, and what happens when it is wrong?”
          </Callout>
        </>
      ),
    },
    {
      id: "chapter-3",
      eyebrow: "After launch",
      title: "Deployed systems must be monitored",
      intro:
        "Data changes, user behavior adapts, sensors drift, and policies evolve. A model that worked last year may quietly become less useful.",
      content: (
        <Flow
          steps={[
            { label: "Observe", text: "Track performance, failures, and affected groups." },
            { label: "Investigate", text: "Review drift, complaints, and surprising outcomes." },
            { label: "Improve", text: "Update data, process, model, or safeguards." },
          ]}
        />
      ),
    },
  ],
  questions: [
    {
      prompt: "Why is a model not the entire AI product?",
      options: ["It must connect to data, people, and decisions", "Models cannot output numbers", "Every product needs a robot"],
      answer: 0,
      explanation: "Value and harm emerge from the full sociotechnical system surrounding the model.",
    },
    {
      prompt: "Why evaluate false alarms and misses separately?",
      options: ["They often have different real-world costs", "They always occur equally", "Accuracy already removes both"],
      answer: 0,
      explanation: "Two systems with the same accuracy can distribute their mistakes very differently.",
    },
    {
      prompt: "Why monitor a deployed model?",
      options: ["Its environment and data can change", "Deployment freezes the world", "Monitoring increases training labels automatically"],
      answer: 0,
      explanation: "Distribution shift and workflow changes can degrade performance after launch.",
    },
  ],
  mission: {
    title: "Audit an AI workflow",
    prompt: "Imagine an AI system that prioritizes customer-support requests. Trace the full path from message to resolution.",
    steps: [
      "Define which signals enter the system and whether sensitive data is necessary.",
      "Specify what the priority score means and which errors matter most.",
      "Give support staff context, override controls, and a way to report mistakes.",
      "Monitor waiting times and outcomes across languages and customer groups.",
    ],
    completion: "You evaluated an AI system as a workflow, not just a model.",
  },
  previous: { id: "M3", title: "Types of AI Systems" },
  next: { id: "M5", title: "Ethics & Society" },
};

const m5: BeginnerLessonDefinition = {
  moduleId: "M5",
  number: "05",
  hero: "Ethics,\nfairness & society.",
  subtitle:
    "Examine who benefits, who bears mistakes, how data reflects history, and why responsible AI is a design practice rather than a final checklist.",
  duration: "15 min",
  hook: {
    question: "Can a model be accurate overall and still treat groups unfairly?",
    options: ["No—accuracy guarantees fairness", "Yes—averages can hide unequal outcomes", "Only if the code crashes"],
    answer: 1,
    explanation:
      "An overall average can look strong while error rates or access differ substantially across affected groups.",
  },
  goals: [
    "Identify bias across data, objectives, and deployment",
    "Compare outcomes across affected groups",
    "Recognize privacy, transparency, and accountability needs",
  ],
  visualSteps: [
    { label: "Who", title: "Map affected people", text: "Include users, non-users, workers, and communities." },
    { label: "How", title: "Measure outcomes", text: "Look beyond one average performance score." },
    { label: "Respond", title: "Create accountability", text: "Enable review, appeal, monitoring, and correction." },
  ],
  chapters: [
    {
      id: "chapter-1",
      eyebrow: "Make the gap visible",
      title: "Fairness cannot be read from one average",
      intro:
        "Thresholds and data representation can create different outcomes across groups. Move the controls in this simplified lab and watch the gap.",
      content: <FairnessPlayground />,
    },
    {
      id: "chapter-2",
      eyebrow: "Where bias enters",
      title: "Bias can appear throughout the system",
      intro:
        "Data may reflect historical inequality, labels may encode subjective judgments, objectives may omit important harms, and deployment may change how people behave.",
      content: (
        <CardGrid
          items={[
            { label: "Collection", title: "Representation bias", text: "Some people or situations appear too rarely in the data." },
            { label: "Labels", title: "Measurement bias", text: "The recorded target is an imperfect proxy for what matters." },
            { label: "Objective", title: "Optimization bias", text: "The chosen metric rewards behavior that misses stakeholder needs." },
            { label: "Use", title: "Deployment bias", text: "A model is applied in a setting or decision it was not designed for." },
          ]}
        />
      ),
    },
    {
      id: "chapter-3",
      eyebrow: "Responsibility",
      title: "Accountability requires a human process",
      intro:
        "Saying “the algorithm decided” hides the real choices made by teams and institutions. Responsible systems name owners, escalation paths, and ways to challenge harmful outcomes.",
      content: (
        <>
          <Flow
            steps={[
              { label: "Before launch", text: "Assess purpose, affected groups, risks, and alternatives." },
              { label: "During use", text: "Provide oversight, explanations, overrides, and appeal." },
              { label: "After outcomes", text: "Monitor, investigate harm, correct, and communicate." },
            ]}
          />
          <Callout title="Sometimes the responsible choice is not to automate" tone="amber">
            If benefits are weak, harms are difficult to control, or meaningful
            appeal is impossible, a non-AI process may be the better design.
          </Callout>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "Why can overall accuracy hide unfairness?",
      options: ["Different groups can experience different error rates", "Accuracy contains no numbers", "Fairness only applies to robots"],
      answer: 0,
      explanation: "Aggregated performance can conceal who receives false alarms, misses, or access.",
    },
    {
      prompt: "What is representation bias?",
      options: ["Important groups or conditions are underrepresented", "Every group has identical data", "The interface uses the wrong color"],
      answer: 0,
      explanation: "When relevant populations appear too rarely, learned behavior may work worse for them.",
    },
    {
      prompt: "What supports accountability?",
      options: ["Named owners, monitoring, review, and appeal", "Keeping the system secret", "Removing all human oversight"],
      answer: 0,
      explanation: "Accountability depends on processes that can explain, challenge, and correct outcomes.",
    },
  ],
  mission: {
    title: "Run a responsible-AI preflight",
    prompt: "A school wants to use AI to flag students who may need support. Identify safeguards before any deployment.",
    steps: [
      "Include students, families, teachers, and support staff when defining the purpose.",
      "Audit whether historical labels reflect unequal access or subjective judgments.",
      "Prevent the score from becoming an automatic punishment or permanent record.",
      "Provide human review, student appeal, privacy limits, and outcome monitoring.",
    ],
    completion: "You turned ethical principles into concrete design safeguards.",
  },
  previous: { id: "M4", title: "AI in the Real World" },
  next: { id: "M6", title: "Your First Steps with AI Tools" },
};

const m6: BeginnerLessonDefinition = {
  moduleId: "M6",
  number: "06",
  hero: "Work well with\nAI tools.",
  subtitle:
    "Choose the right task, write clearer prompts, verify important outputs, and build a small workflow that keeps you—not the tool—in control.",
  duration: "15 min",
  hook: {
    question: "What usually improves an AI tool's answer most?",
    options: ["A clear goal, context, and output format", "Typing in all capital letters", "Assuming the first answer is correct"],
    answer: 0,
    explanation:
      "Specific requests reduce ambiguity. Verification remains necessary because a clear prompt cannot guarantee a correct result.",
  },
  goals: [
    "Match AI tools to suitable tasks",
    "Write prompts with goal, context, constraints, and format",
    "Verify important outputs and protect sensitive information",
  ],
  visualSteps: [
    { label: "Frame", title: "Define the job", text: "State the outcome instead of asking vaguely." },
    { label: "Guide", title: "Add useful context", text: "Provide audience, constraints, examples, and format." },
    { label: "Verify", title: "Inspect the result", text: "Check important claims and improve through iteration." },
  ],
  chapters: [
    {
      id: "chapter-1",
      eyebrow: "Choose the task",
      title: "AI tools are collaborators, not oracles",
      intro:
        "They are useful for transformation, exploration, drafting, classification, and explanation. They are risky when treated as an unquestionable authority.",
      content: (
        <CardGrid
          items={[
            { label: "Strong fit", title: "Draft and transform", text: "Summarize, reformat, brainstorm, translate, or create a first version.", tone: "text-intermediate" },
            { label: "Strong fit", title: "Explore possibilities", text: "Generate alternatives, questions, outlines, or test cases.", tone: "text-intermediate" },
            { label: "Verify carefully", title: "Facts and calculations", text: "Check against trustworthy sources or independent tools.", tone: "text-advanced" },
            { label: "Human decision", title: "High-stakes judgment", text: "Medical, legal, financial, hiring, and safety decisions need qualified oversight.", tone: "text-red-600 dark:text-red-300" },
          ]}
        />
      ),
    },
    {
      id: "chapter-2",
      eyebrow: "Practice prompting",
      title: "A useful prompt makes success visible",
      intro:
        "Good prompts explain the job, who the result is for, what form it should take, and which constraints matter. Build one below.",
      content: <PromptWorkshop />,
    },
    {
      id: "chapter-3",
      eyebrow: "Trust, then verify",
      title: "Fluent language is not evidence",
      intro:
        "AI can produce confident, polished material that contains invented facts, missing context, or subtle reasoning mistakes. Verification should match the risk.",
      content: (
        <>
          <Flow
            steps={[
              { label: "Mark claims", text: "Identify facts, numbers, quotes, and assumptions." },
              { label: "Check evidence", text: "Use primary or trusted independent sources." },
              { label: "Revise", text: "Correct errors and ask a sharper follow-up." },
            ]}
          />
          <Callout title="Keep the workflow safe" tone="green">
            Remove sensitive details before sharing, verify important claims,
            and keep a person responsible for the final result.
          </Callout>
        </>
      ),
    },
  ],
  questions: [
    {
      prompt: "What makes a prompt more useful?",
      options: ["A clear goal, context, constraints, and format", "More punctuation", "Avoiding any audience"],
      answer: 0,
      explanation: "Specific context makes the desired result easier to evaluate and refine.",
    },
    {
      prompt: "Why verify a fluent answer?",
      options: ["Fluency does not guarantee truth", "AI can only write poetry", "Verification makes prompts shorter"],
      answer: 0,
      explanation: "Generated language can sound confident while containing factual or reasoning errors.",
    },
    {
      prompt: "What should you avoid sharing unnecessarily?",
      options: ["Personal, confidential, or security-sensitive data", "The desired output format", "A public topic"],
      answer: 0,
      explanation: "Data minimization reduces privacy, confidentiality, and security risk.",
    },
  ],
  mission: {
    title: "Build your first responsible AI workflow",
    prompt: "Use an AI tool to help create a one-page learning plan for a skill you care about.",
    steps: [
      "State the skill, your current level, available time, and desired outcome.",
      "Request a clear weekly format with practice, feedback, and a small project.",
      "Check recommended resources, factual claims, and whether the pace is realistic.",
      "Edit the plan in your own voice and remove anything you would not actually do.",
    ],
    completion: "You completed the Beginner track with a practical, human-led AI workflow.",
  },
  previous: { id: "M5", title: "Ethics & Society" },
};

export const otherBeginnerLessons: Record<string, BeginnerLessonDefinition> = {
  M2: m2,
  M3: m3,
  M4: m4,
  M5: m5,
  M6: m6,
};
