/** @file Streaming's progress and catalogue models over a real IndexedDB, and the old stores carried over. */
import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import type { OpenedPage } from "@lightstart/app/web/test";
import { IndexedDBAdapterType } from "@lightstart/app/web/indexeddb.ts";
import manifest from "../.light/app.js";
import { modelCatalogueCache } from "../src/providers/cache.ts";
import { getProgress, listProgress, saveProgress } from "../src/store/progress.ts";
import type { ProgressEntry } from "../src/store/progress.ts";

const OLD_DB = "streaming";
const CACHE_DB = "streaming-catalogues";

let page: OpenedPage | null = null;
const realFetch = globalThis.fetch;

const catalogueBody = JSON.stringify({ version: 1, generated: "2026-01-01T00:00:00Z", provider: "archive", shelves: [], films: [] });

/** @param {string} name @returns {Promise<void>} */
const drop = (name: string): Promise<void> => new Promise((resolve) => {
  const request = indexedDB.deleteDatabase(name);
  request.onsuccess = request.onerror = request.onblocked = () => resolve(undefined);
});

const clearDatabases = async (): Promise<void> => {
  for (const name of [OLD_DB, CACHE_DB]) await drop(name);
};

/** @param {IDBFactory} factory @param {string} name @returns {Promise<boolean>} */
const hasDatabase = async (factory: IDBFactory, name: string): Promise<boolean> => {
  try {
    return (await factory.databases()).some((entry: IDBDatabaseInfo) => entry.name === name);
  } catch {
    return false;
  }
};

/** @param {string} name @returns {Promise<string[]>} */
const storesOf = (name: string): Promise<string[]> => new Promise((resolve, reject) => {
  const request = indexedDB.open(name);
  request.onsuccess = () => {
    const db = request.result;
    const names = [...db.objectStoreNames];
    db.close();
    resolve(names);
  };
  request.onerror = () => reject(request.error);
});

/** @param {ProgressEntry} entry @returns {Promise<void>} */
const plantOldProgress = (entry: ProgressEntry): Promise<void> => new Promise((resolve, reject) => {
  const request = indexedDB.open(OLD_DB, 1);
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains("progress")) request.result.createObjectStore("progress", { keyPath: "key" });
  };
  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction("progress", "readwrite");
    tx.objectStore("progress").put(entry);
    tx.oncomplete = () => { db.close(); resolve(undefined); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
  request.onerror = () => reject(request.error);
});

/** @param {ProgressEntry} entry @returns {Promise<void>} */
const plantOldProgressInto = (entry: ProgressEntry): Promise<void> => new Promise((resolve, reject) => {
  const request = indexedDB.open(OLD_DB);
  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction("progress", "readwrite");
    tx.objectStore("progress").put(entry);
    tx.oncomplete = () => { db.close(); resolve(undefined); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
  request.onerror = () => reject(request.error);
});

/** @returns {Promise<unknown[]>} */
const oldProgressRows = (): Promise<unknown[]> => new Promise((resolve, reject) => {
  const request = indexedDB.open(OLD_DB);
  request.onsuccess = () => {
    const db = request.result;
    if (!db.objectStoreNames.contains("progress")) { db.close(); resolve([]); return; }
    const tx = db.transaction("progress", "readonly");
    const read = tx.objectStore("progress").getAll();
    tx.oncomplete = () => { db.close(); resolve(read.result ?? []); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
  request.onerror = () => reject(request.error);
});

/** @returns {Promise<void>} */
const plantOldCache = (): Promise<void> => new Promise((resolve, reject) => {
  const request = indexedDB.open(CACHE_DB, 1);
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains("catalogues")) request.result.createObjectStore("catalogues");
  };
  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction("catalogues", "readwrite");
    tx.objectStore("catalogues").put({ catalogue: { old: true }, fetchedAt: 1 }, "archive");
    tx.oncomplete = () => { db.close(); resolve(undefined); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
  request.onerror = () => reject(request.error);
});

/** @param {string} key @param {string} filmId @param {number} position @param {string} title @param {number} updated @returns {ProgressEntry} */
const entryOf = (key: string, filmId: string, position: number, title: string, updated: number): ProgressEntry => ({
  key,
  providerId: "archive",
  filmId,
  title,
  poster: "",
  position,
  duration: 100,
  part: 0,
  updated,
});

const openApp = () => openPage(manifest, { path: "/", adapters: [new IndexedDBAdapterType()] });

describe("streaming storage", () => {
  beforeEach(async () => {
    await clearDatabases();
    globalThis.fetch = (async (input, init) => {
      if (String(input).includes("archive.json")) return new Response(catalogueBody, { status: 200, headers: { "content-type": "application/json" } });
      return realFetch(input, init);
    }) as typeof fetch;
  });

  afterEach(async () => {
    if (page !== null) await page.stop();
    page = null;
    globalThis.fetch = realFetch;
    await clearDatabases();
  });

  it("saves progress and the catalogue cache and survives reopening, with Light opening first", async () => {
    page = await openApp();
    assert.equal((await storesOf(OLD_DB)).includes("progress"), false, "the fresh database has no old progress store");
    const saved = await saveProgress({ providerId: "archive", filmId: "kept", title: "Kept", position: 30, duration: 100, updated: 1000 });
    assert.equal(saved.position, 30);
    const cache = modelCatalogueCache("test");
    await cache.write({ catalogue: { hello: 1 }, fetchedAt: 123 });
    await page.stop();
    page = null;
    page = await openApp();
    assert.equal((await getProgress("archive", "kept"))?.position, 30);
    assert.deepEqual(await cache.read(), { catalogue: { hello: 1 }, fetchedAt: 123 });
  });

  it("carries old hand-written progress into the model once and deletes the old cache database", async () => {
    await plantOldProgress(entryOf("archive:old", "old", 30, "Old", 1000));
    await plantOldProgressInto({ key: "damaged" } as ProgressEntry);
    await plantOldCache();
    page = await openApp();
    const read = await getProgress("archive", "old");
    assert.equal(read?.position, 30);
    assert.equal(read?.title, "Old");
    assert.equal((await listProgress()).length, 1);
    assert.deepEqual(await oldProgressRows(), []);
    assert.equal(await hasDatabase(indexedDB, CACHE_DB), false);
  });

  it("a second start keeps a newer row and does not duplicate it", async () => {
    await plantOldProgress(entryOf("archive:same", "same", 30, "Older", 1000));
    page = await openApp();
    assert.equal((await getProgress("archive", "same"))?.title, "Older");
    await saveProgress({ providerId: "archive", filmId: "same", title: "Newer", position: 70, duration: 100, updated: 2000 });
    await page.stop();
    page = null;
    await plantOldProgressInto(entryOf("archive:same", "same", 30, "Older", 1000));
    page = await openApp();
    const read = await getProgress("archive", "same");
    assert.equal(read?.title, "Newer");
    assert.equal(read?.position, 70);
    assert.equal((await listProgress()).length, 1);
    assert.deepEqual(await oldProgressRows(), []);
  });
});
