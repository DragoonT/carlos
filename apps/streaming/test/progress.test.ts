import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { configureModel } from "@lightstart/light/model";
import { createStore, storeRequest } from "@lightstart/light/model/store";
import { createAdapter, hasAdapter, registerStorageAdapter } from "@lightstart/light/model/adapter";
import { MemoryAdapter } from "@lightstart/app/memory.ts";
import watched from "../src/models/watched.ts";
import { createProgressStore, progressKey } from "../src/store/progress.ts";
import type { ProgressStore } from "../src/store/progress.ts";

if (!hasAdapter("memory")) registerStorageAdapter("memory", MemoryAdapter);

const freshStore = async (): Promise<ProgressStore> => {
  const schema = watched.schema;
  if (schema === undefined) throw new Error("the model has no schema");
  const models = { watched: schema };
  const db = createAdapter("memory", { name: "progress-test", models, isDefaultAdapter: true });
  await db.init();
  const store = createStore({ models, databases: { memory: db }, defaultAdapter: "memory" });
  configureModel({ request: storeRequest(store) });
  return createProgressStore();
};

describe("progress store", () => {
  it("saves and reads a position under providerId:filmId", async () => {
    const store = await freshStore();
    const saved = await store.save({
      providerId: "archive",
      filmId: "suddenly",
      title: "Suddenly",
      poster: "https://archive.org/services/img/suddenly",
      position: 30,
      duration: 4533,
      part: 0,
      updated: 1000,
    });
    assert.equal(saved.key, progressKey("archive", "suddenly"));
    assert.equal(saved.key, "archive:suddenly");
    const read = await store.get("archive", "suddenly");
    assert.equal(read?.position, 30);
    assert.equal(read?.title, "Suddenly");
    assert.equal(await store.get("archive", "missing"), null);
  });

  it("orders continue watching most recent first and skips unstarted films", async () => {
    const store = await freshStore();
    await store.save({ providerId: "archive", filmId: "old", position: 30, duration: 100, updated: 1000 });
    await store.save({ providerId: "archive", filmId: "new", position: 40, duration: 100, updated: 2000 });
    await store.save({ providerId: "archive", filmId: "zero", position: 0, duration: 100, updated: 3000 });
    let list = await store.continueWatching();
    assert.deepEqual(
      list.map((entry) => entry.filmId),
      ["new", "old"],
    );
    await store.save({ providerId: "archive", filmId: "old", position: 35, duration: 100, updated: 4000 });
    list = await store.continueWatching();
    assert.deepEqual(
      list.map((entry) => entry.filmId),
      ["old", "new"],
    );
  });

  it("drops a film from continue watching once it is finished, and clears it on request", async () => {
    const store = await freshStore();
    await store.save({ providerId: "archive", filmId: "a", position: 30, duration: 100, updated: 1000 });
    await store.save({ providerId: "archive", filmId: "b", position: 95, duration: 100, updated: 2000 });
    let list = await store.continueWatching();
    assert.deepEqual(
      list.map((entry) => entry.filmId),
      ["a"],
    );
    await store.clear("archive", "a");
    list = await store.continueWatching();
    assert.deepEqual(list, []);
    assert.equal(await store.get("archive", "a"), null);
  });

  it("clamps a position to the film's duration", async () => {
    const store = await freshStore();
    const saved = await store.save({ providerId: "archive", filmId: "long", position: 200, duration: 150, updated: 1 });
    assert.equal(saved.position, 150);
  });

  it("lists every saved position and clears them all", async () => {
    const store = await freshStore();
    await store.save({ providerId: "archive", filmId: "a", position: 30, duration: 100, updated: 1000 });
    await store.save({ providerId: "archive", filmId: "b", position: 40, duration: 100, updated: 2000 });
    assert.equal((await store.list()).length, 2);
    await store.clearAll();
    assert.deepEqual(await store.list(), []);
  });
});
