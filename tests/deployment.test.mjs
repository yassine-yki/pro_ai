import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("Vercel configuration uses reproducible install and build commands", async () => {
  const config = JSON.parse(
    await readFile(new URL("vercel.json", root), "utf8")
  );

  assert.equal(config.framework, "nextjs");
  assert.equal(config.installCommand, "npm ci");
  assert.equal(config.buildCommand, "npm run build");
});

test("deployment prerequisites are committed", async () => {
  await Promise.all([
    access(new URL(".nvmrc", root)),
    access(new URL(".env.local.example", root)),
    access(new URL(".github/workflows/ci.yml", root)),
    access(new URL("package-lock.json", root)),
  ]);
});

test("example environment documents every public runtime variable", async () => {
  const example = await readFile(new URL(".env.local.example", root), "utf8");
  assert.match(example, /NEXT_PUBLIC_SITE_URL=/);
  assert.match(example, /NEXT_PUBLIC_SUPABASE_URL=/);
  assert.match(example, /NEXT_PUBLIC_SUPABASE_ANON_KEY=/);
});
