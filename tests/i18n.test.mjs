import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("the site exposes a persistent English and French locale system", async () => {
  const [layout, provider, switcher, messages] = await Promise.all([
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("components/i18n/LanguageProvider.tsx", root), "utf8"),
    readFile(new URL("components/i18n/LanguageSwitcher.tsx", root), "utf8"),
    readFile(new URL("lib/i18n/messages.ts", root), "utf8"),
  ]);

  assert.match(layout, /<html lang=\{locale\}/);
  assert.match(layout, /<LanguageProvider initialLocale=\{locale\}>/);
  assert.match(provider, /ai-atlas-locale|localeCookie/);
  assert.match(provider, /document\.documentElement\.lang = nextLocale/);
  assert.match(switcher, /nextLocale\.toUpperCase\(\)/);
  assert.match(messages, /Français/);
  assert.match(messages, /Parcours/);
});

test("French curriculum copy is contextual and preserves standard technical terms", async () => {
  const [tracks, beginner] = await Promise.all([
    readFile(new URL("lib/i18n/content-fr.ts", root), "utf8"),
    readFile(new URL("lib/i18n/beginner-fr.ts", root), "utf8"),
  ]);

  for (const term of ["Machine Learning", "Self-Attention", "fine-tuning", "RLHF"]) {
    assert.match(tracks, new RegExp(term, "i"));
  }
  assert.match(beginner, /surapprentissage/i);
  assert.match(beginner, /workflow/i);
  assert.match(beginner, /localizeBeginnerLesson/);
});
