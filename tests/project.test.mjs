import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("the local portfolio contains all five collections", async () => {
  const items = JSON.parse(await readFile(new URL("../public/photos/manifest.json", import.meta.url), "utf8"));
  const themes = new Set(items.map((item) => item.theme));
  assert.deepEqual([...themes].sort(), ["la-faune", "la-flore", "noir-blanc", "paysages-ambiances", "photo-de-rue"]);
  assert.ok(items.length >= 100, "the full legacy portfolio should be present");
});

test("no environment secrets are committed", async () => {
  const example = await readFile(new URL("../.env.example", import.meta.url), "utf8");
  for (const line of example.split(/\r?\n/)) {
    if (!line || line.startsWith("#")) continue;
    const [, value = ""] = line.split("=", 2);
    assert.ok(!value || value.startsWith("http") || value.includes("<"), `unexpected value in ${line}`);
  }
});
