import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function readJson(path) {
  return JSON.parse(await readFile(new URL(path, root), "utf8"));
}

test("learning tracks have unique modules and valid prerequisites", async () => {
  const slugs = ["beginner", "intermediate", "advanced"];

  for (const slug of slugs) {
    const track = await readJson(`data/tracks/${slug}.json`);
    assert.equal(track.slug, slug);
    assert.ok(track.modules.length > 0, `${slug} should contain modules`);

    const moduleIds = track.modules.map((module) => module.id);
    assert.equal(
      new Set(moduleIds).size,
      moduleIds.length,
      `${slug} module IDs must be unique`
    );

    for (const module of track.modules) {
      assert.ok(module.title.trim(), `${slug}/${module.id} needs a title`);
      assert.ok(module.description.trim(), `${slug}/${module.id} needs a description`);
      assert.ok(module.topics.length >= 3, `${slug}/${module.id} needs at least 3 topics`);

      if (module.requires && module.requires !== "all") {
        const prerequisiteIndex = moduleIds.indexOf(module.requires);
        const moduleIndex = moduleIds.indexOf(module.id);
        assert.ok(
          prerequisiteIndex >= 0 && prerequisiteIndex < moduleIndex,
          `${slug}/${module.id} has an invalid prerequisite`
        );
      }
    }
  }
});

test("library and resource identifiers are unique and external links are valid", async () => {
  const papers = await readJson("data/papers.json");
  const resources = await readJson("data/resources.json");

  const paperSlugs = papers.map((paper) => paper.slug);
  assert.equal(new Set(paperSlugs).size, paperSlugs.length);

  const resourceIds = resources.map((resource) => resource.id);
  assert.equal(new Set(resourceIds).size, resourceIds.length);

  for (const resource of resources) {
    const url = new URL(resource.link);
    assert.ok(["http:", "https:"].includes(url.protocol));
  }
});

test("searchable reference collections contain no duplicate keys", async () => {
  const glossary = await readJson("data/glossary.json");
  const math = await readJson("data/math.json");
  const guides = await readJson("data/guides.json");

  const lowerTerms = glossary.map((item) => item.term.toLowerCase());
  assert.equal(new Set(lowerTerms).size, lowerTerms.length);

  for (const collection of [math, guides]) {
    const slugs = collection.map((item) => item.slug);
    assert.equal(new Set(slugs).size, slugs.length);
  }
});
