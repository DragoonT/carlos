import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createProgressStore, progressKey } from "../src/store/progress.ts";

interface FakeRequest {
  result: unknown;
  error: unknown;
  onsuccess: (() => void) | null;
  onerror: (() => void) | null;
}

const fakeIndexedDb = (): IDBFactory => {
  const stores = new Map<string, Map<string, unknown>>();
  const db = {
    version: 1,
    objectStoreNames: { contains: (name: string) => stores.has(name) },
    createObjectStore: (name: string) => {
      if (!stores.has(name)) stores.set(name, new Map());
      return {};
    },
    transaction: (name: string) => {
      if (!stores.has(name)) stores.set(name, new Map());
      const data = stores.get(name) as Map<string, unknown>;
      const tx: Record<string, unknown> = {};
      const run = (compute: () => unknown): FakeRequest => {
        const request: FakeRequest = { result: undefined, error: null, onsuccess: null, onerror: null };
        queueMicrotask(() => {
          try {
            request.result = compute();
            request.onsuccess?.();
            queueMicrotask(() => {
              const done = tx["oncomplete"];
              if (typeof done === "function") done();
            });
          } catch (error) {
            request.error = error;
            request.onerror?.();
          }
        });
        return request;
      };
      tx["objectStore"] = () => ({
        put: (entry: { key: string }) =>
          run(() => {
            data.set(entry.key, structuredClone(entry));
            return entry.key;
          }),
        get: (key: string) => run(() => data.get(key)),
        delete: (key: string) =>
          run(() => {
            data.delete(key);
            return undefined;
          }),
        getAll: () => run(() => [...data.values()].map((value) => structuredClone(value))),
        clear: () =>
          run(() => {
            data.clear();
            return undefined;
          }),
      });
      return tx;
    },
  };
  const factory = {
    open: () => {
      const request = {
        result: db,
        error: null,
        onsuccess: null as (() => void) | null,
        onerror: null as (() => void) | null,
        onupgradeneeded: null as (() => void) | null,
      };
      queueMicrotask(() => {
        if (!stores.has("progress")) {
          request.onupgradeneeded?.();
        }
        request.onsuccess?.();
      });
      return request;
    },
  };
  return factory as unknown as IDBFactory;
};

describe("progress store", () => {
  it("saves and reads a position under providerId:filmId", async () => {
    const store = createProgressStore(fakeIndexedDb());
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
    const store = createProgressStore(fakeIndexedDb());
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
    const store = createProgressStore(fakeIndexedDb());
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
    const store = createProgressStore(fakeIndexedDb());
    const saved = await store.save({ providerId: "archive", filmId: "long", position: 200, duration: 150, updated: 1 });
    assert.equal(saved.position, 150);
  });
});
