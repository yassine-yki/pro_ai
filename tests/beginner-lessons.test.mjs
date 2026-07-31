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
    "CapabilityExplorer",
    "MissionBuilder",
    "KnowledgeCheck",
  ]) {
    assert.match(experience, new RegExp(interaction));
  }

  assert.ok((experience.match(/<JourneyChapter/g) ?? []).length >= 4);
  assert.match(experience, /15 min/);
  assert.match(experience, /How Machines Learn/);
  assert.match(experience, /Comment les machines apprennent/);
});

test("every remaining Beginner module has a dedicated lesson definition", async () => {
  const [definitions, route] = await Promise.all([
    readFile(
      new URL(
        "components/tracks/beginner/OtherBeginnerLessons.tsx",
        root
      ),
      "utf8"
    ),
    readFile(new URL("app/tracks/[track]/[module]/page.tsx", root), "utf8"),
  ]);

  for (let moduleNumber = 2; moduleNumber <= 6; moduleNumber += 1) {
    assert.match(definitions, new RegExp(`M${moduleNumber}: m${moduleNumber}`));
  }

  assert.doesNotMatch(definitions, /Neural Networks|NeuronPlayground|M7: m7/);
  assert.match(route, /<BeginnerModuleExperience/);
  assert.match(route, /localizeBeginnerLesson\(beginnerLesson, locale\)/);
});

test("Beginner M2 through M6 each include a distinct interactive lab", async () => {
  const [definitions, interactives] = await Promise.all([
    readFile(
      new URL(
        "components/tracks/beginner/OtherBeginnerLessons.tsx",
        root
      ),
      "utf8"
    ),
    readFile(
      new URL(
        "components/tracks/beginner/BeginnerModuleInteractives.tsx",
        root
      ),
      "utf8"
    ),
  ]);

  for (const component of [
    "LearningExperiment",
    "SystemTypeSorter",
    "ImpactExplorer",
    "FairnessPlayground",
    "PromptWorkshop",
  ]) {
    assert.match(definitions, new RegExp(`<${component}`));
    assert.match(interactives, new RegExp(`function ${component}`));
  }

  assert.doesNotMatch(interactives, /NeuronPlayground|artificial neuron/);
  assert.ok((definitions.match(/mission:/g) ?? []).length >= 5);
  assert.ok((definitions.match(/questions:/g) ?? []).length >= 5);
});

test("Beginner curriculum is six light 15-minute modules", async () => {
  const track = JSON.parse(
    await readFile(new URL("data/tracks/beginner.json", root), "utf8")
  );

  assert.equal(track.modules.length, 6);
  assert.ok(track.modules.every((module) => module.time === "15 min"));
  assert.ok(track.modules.every((module) => !/neural network/i.test(module.title)));
});
