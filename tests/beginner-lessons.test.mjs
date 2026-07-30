import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("beginner M1 has a dedicated visual lesson experience", async () => {
  const experienceUrl = new URL(
    "components/tracks/beginner/WhatIsAIExperience.tsx",
    root
  );

  await access(experienceUrl);
  const [experience, route] = await Promise.all([
    readFile(experienceUrl, "utf8"),
    readFile(new URL("app/tracks/[track]/[module]/page.tsx", root), "utf8"),
  ]);

  assert.match(route, /trackSlug === "beginner" && moduleId === "M1"/);
  assert.match(route, /<WhatIsAIExperience/);
  assert.match(experience, /Opening challenge/);
  assert.match(experience, /Final mission/);
});

test("beginner M1 includes visual interactions across the full learning journey", async () => {
  const experience = await readFile(
    new URL("components/tracks/beginner/WhatIsAIExperience.tsx", root),
    "utf8"
  );

  for (const interaction of [
    "AIOrNotChallenge",
    "LearningLoopPlayground",
    "AIFamilyMap",
    "CapabilityExplorer",
    "HistoryTimeline",
    "MissionBuilder",
    "KnowledgeCheck",
  ]) {
    assert.match(experience, new RegExp(interaction));
  }

  assert.ok((experience.match(/<JourneyChapter/g) ?? []).length >= 7);
  assert.match(experience, /M2: How Machines Learn/);
});
