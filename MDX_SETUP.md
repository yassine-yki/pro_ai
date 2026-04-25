# Adding MDX Module Content

This guide walks you through adding rich MDX content to module pages. The project is
already structured so this drops in cleanly.

---

## 1. Install MDX dependencies

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react
npm install -D @types/mdx
# Optional: syntax highlighting + math
npm install rehype-pretty-code shiki remark-math rehype-katex
```

## 2. Update `next.config.js`

```js
const withMDX = require("@next/mdx")({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [
      // require("remark-math"),        // uncomment for LaTeX
    ],
    rehypePlugins: [
      // require("rehype-katex"),       // uncomment for LaTeX
      // [require("rehype-pretty-code"), { theme: "github-dark" }],
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

module.exports = withMDX(nextConfig);
```

## 3. Create `mdx-components.tsx` at the project root

```tsx
// mdx-components.tsx
import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="mb-4 font-display text-3xl">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-3 mt-8 text-xl font-semibold">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-2 mt-6 text-lg font-semibold">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="mb-4 leading-relaxed text-text-secondary">{children}</p>
    ),
    code: ({ children }) => (
      <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="mb-4 overflow-x-auto rounded-lg bg-surface p-4 text-sm">
        {children}
      </pre>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-4 italic text-text-secondary">
        {children}
      </blockquote>
    ),
    ...components,
  };
}
```

## 4. Create content files

Add a `content/` directory with one MDX file per module:

```
content/
  tracks/
    beginner/
      M1.mdx
      M2.mdx
      ...
    intermediate/
      M1.mdx
      ...
    advanced/
      M1.mdx
      ...
  guides/
    start-here.mdx
    how-to-read-a-paper.mdx
    notation-reference.mdx
    ...
```

Each MDX file is the full lesson content for that module:

```mdx
{/* content/tracks/beginner/M1.mdx */}

## What is Artificial Intelligence?

At its simplest, AI is the attempt to make computers do things that normally
require human intelligence. But that definition hides a lot of nuance...

> "Every aspect of learning or any other feature of intelligence can in
> principle be so precisely described that a machine can be made to simulate it."
> — The Dartmouth Proposal, 1956

### Narrow AI vs General AI

The AI systems you use every day — Siri, Google Translate, Netflix
recommendations — are all examples of **narrow AI**...

### A Brief History

| Year | Event |
|------|-------|
| 1956 | Dartmouth workshop coins "Artificial Intelligence" |
| 1958 | Rosenblatt builds the Perceptron |
| 1986 | Backpropagation paper by Rumelhart, Hinton, Williams |
| 2012 | AlexNet wins ImageNet by a huge margin |
| 2017 | "Attention Is All You Need" introduces the Transformer |
| 2022 | ChatGPT launches |
```

## 5. Load MDX in the module page

Update `app/tracks/[track]/[module]/page.tsx` to dynamically import the MDX:

```tsx
// Add this inside the ModulePage component, where the comment
// "MDX content will be loaded here" currently is:

import dynamic from "next/dynamic";

// Inside the component:
const trackSlug = track.slug;   // e.g. "beginner"
const moduleId = mod.id;        // e.g. "M1"

let ModuleContent: React.ComponentType | null = null;
try {
  ModuleContent = dynamic(
    () => import(`@/content/tracks/${trackSlug}/${moduleId}.mdx`),
    { ssr: true }
  );
} catch {
  ModuleContent = null;
}

// Then in the JSX, replace the topic loop with:
{ModuleContent ? (
  <div className="prose">
    <ModuleContent />
  </div>
) : (
  // Keep the current topic-by-topic placeholder
  mod.topics.map((topic, i) => ( /* ... existing code ... */ ))
)}
```

**Alternative approach (recommended for production):** Instead of dynamic
imports, use `compileMDX` from `next-mdx-remote` for more control:

```bash
npm install next-mdx-remote
```

```tsx
import { compileMDX } from "next-mdx-remote/rsc";
import fs from "fs";
import path from "path";

// Inside the server component:
const filePath = path.join(
  process.cwd(),
  "content",
  "tracks",
  trackSlug,
  `${moduleId}.mdx`
);

let mdxContent = null;
if (fs.existsSync(filePath)) {
  const source = fs.readFileSync(filePath, "utf-8");
  const { content } = await compileMDX({
    source,
    options: { parseFrontmatter: true },
  });
  mdxContent = content;
}

// In JSX:
{mdxContent ? (
  <div className="prose">{mdxContent}</div>
) : (
  /* fallback topic list */
)}
```

## 6. Same pattern for guides

Each guide in `content/guides/` is a standalone MDX file. Create a dynamic
route at `app/guides/[slug]/page.tsx` that loads and renders the MDX the
same way.

## 7. Add KaTeX CSS (if using math)

Add to your `app/layout.tsx`:

```tsx
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css"
/>
```

Then use LaTeX inline: `$\nabla_\theta J(\theta)$` or display:

```
$$
L = -\sum_{i} y_i \log(\hat{y}_i)
$$
```

---

That's it. The project is designed so MDX slots in without touching any
existing component or route — you're just adding content files and one
dynamic import.
