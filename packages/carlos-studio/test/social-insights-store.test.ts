// node-only
import assert from "node:assert/strict";
import { done } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import { insightsPath, mergeAccountInsights, readAccountInsights } from "../social/lib/insights-store.js";
import { MemoryFilesBackend } from "../host/memory.js";

const main = async (): Promise<void> => {
  adminConfig.value = { title: "Social test", folders: ["social"], tools: { studio: { root: "social" } } };

  assert.equal(insightsPath("prof_1"), "media/_social/insights/prof_1.json");

  const backend = new MemoryFilesBackend();
  configureFiles(backend);
  assert.deepEqual(await readAccountInsights("prof_1"), { profileId: "prof_1", pulledAt: null, days: {} });
  backend.entries.set("social/media/_social/insights/prof_1.json", "{not json");
  assert.deepEqual(await readAccountInsights("prof_1"), { profileId: "prof_1", pulledAt: null, days: {} });

  await mergeAccountInsights("prof_1", {
    "2026-09-23": { reach: 500, views: 900, accountsEngaged: 40 },
    "2026-09-22": { reach: 300, views: 400, accountsEngaged: 20 },
  }, "2026-09-24T00:00:00.000Z");
  const merged = await mergeAccountInsights("prof_1", {
    "2026-09-24": { reach: 610, views: 1000, accountsEngaged: 51 },
    "2026-09-23": { reach: 520, views: 950, accountsEngaged: 41, followers: 1204 },
  }, "2026-09-25T00:00:00.000Z");
  const expected = {
    profileId: "prof_1",
    pulledAt: "2026-09-25T00:00:00.000Z",
    days: {
      "2026-09-22": { reach: 300, views: 400, accountsEngaged: 20 },
      "2026-09-23": { reach: 520, views: 950, accountsEngaged: 41, followers: 1204 },
      "2026-09-24": { reach: 610, views: 1000, accountsEngaged: 51 },
    },
  };
  assert.deepEqual(merged, expected);
  const stored = JSON.parse(String(backend.entries.get("social/media/_social/insights/prof_1.json")));
  assert.deepEqual(Object.keys(stored.days), ["2026-09-22", "2026-09-23", "2026-09-24"]);
  assert.deepEqual(await readAccountInsights("prof_1"), expected);
  assert.deepEqual(await readAccountInsights("prof_2"), { profileId: "prof_2", pulledAt: null, days: {} });
  done();
};

await main();
