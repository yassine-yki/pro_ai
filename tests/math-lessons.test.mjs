import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("linear algebra lesson and reusable learning components exist", async () => {
  await Promise.all([
    access(new URL("app/math/[slug]/page.tsx", root)),
    access(new URL("components/math/LessonPrimitives.tsx", root)),
    access(new URL("components/math/VectorPlayground.tsx", root)),
    access(new URL("components/math/MatrixPlayground.tsx", root)),
    access(new URL("components/math/KnowledgeCheck.tsx", root)),
  ]);
});

test("first math lesson contains explanations, examples, interactives, and retrieval practice", async () => {
  const lesson = await readFile(
    new URL("app/math/[slug]/page.tsx", root),
    "utf8"
  );

  for (const requiredElement of [
    "NumberedParagraph",
    "WorkedExample",
    "InlineMath",
    "MathSteps",
    "VectorPlayground",
    "DotProductPlayground",
    "MatrixPlayground",
    "KnowledgeCheck",
    "The AI connection",
  ]) {
    assert.match(lesson, new RegExp(requiredElement));
  }
});

test("lesson equations use KaTeX-backed LaTeX notation", async () => {
  const [lesson, primitives, packageJson] = await Promise.all([
    readFile(new URL("app/math/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("components/math/LessonPrimitives.tsx", root), "utf8"),
    readFile(new URL("package.json", root), "utf8"),
  ]);

  assert.match(primitives, /katex\.renderToString/);
  assert.match(packageJson, /"katex"/);
  assert.match(lesson, /\\begin\{pmatrix\}/);
  assert.match(lesson, /\\frac\{/);
  assert.match(lesson, /\\begin\{aligned\}/);
});

test("published math lesson is discoverable from the hub, search, and sitemap", async () => {
  const [hub, search, sitemap] = await Promise.all([
    readFile(new URL("app/math/page.tsx", root), "utf8"),
    readFile(new URL("components/ui/SearchDialog.tsx", root), "utf8"),
    readFile(new URL("app/sitemap.ts", root), "utf8"),
  ]);

  assert.match(hub, /Start visual lesson/);
  assert.match(search, /math\/\$\{m\.slug\}/);
  assert.match(sitemap, /\/math\/linear-algebra/);
});
