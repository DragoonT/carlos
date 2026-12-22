/** @file The app's files in Light's `file` model over a real IndexedDB, and the old store carried over. */
import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { IndexedDBAdapterType } from "@lightstart/app/web/indexeddb.ts";
import manifest from "../.light/app.js";
import { ownFiles } from "../src/lib/seams.js";
import file from "../src/models/file.js";

const DB = "coach";
const PATH = "Documents/Coach/legacy.txt";

/** @type {{ stop: () => Promise<void> } | null} */
let page = null;

/** @param {string} name @returns {Promise<void>} */
const drop = (name) => new Promise((resolve) => {
  const request = indexedDB.deleteDatabase(name);
  request.onsuccess = request.onerror = request.onblocked = () => resolve(undefined);
});

/** @param {Array<[string, string | Blob]>} entries @returns {Promise<void>} */
const plantOld = (entries) => new Promise((resolve, reject) => {
  const request = indexedDB.open(DB, 1);
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains("files")) request.result.createObjectStore("files");
  };
  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction("files", "readwrite");
    for (const [key, value] of entries) tx.objectStore("files").put(value, key);
    tx.oncomplete = () => { db.close(); resolve(undefined); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
  request.onerror = () => reject(request.error);
});

/** @param {string} key @param {string | Blob} value @returns {Promise<void>} */
const plantOldInto = (key, value) => new Promise((resolve, reject) => {
  const request = indexedDB.open(DB);
  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").put(value, key);
    tx.oncomplete = () => { db.close(); resolve(undefined); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
  request.onerror = () => reject(request.error);
});

/** @returns {Promise<unknown[]>} */
const oldRows = () => new Promise((resolve, reject) => {
  const request = indexedDB.open(DB);
  request.onsuccess = () => {
    const db = request.result;
    if (!db.objectStoreNames.contains("files")) { db.close(); resolve([]); return; }
    const tx = db.transaction("files", "readonly");
    const read = tx.objectStore("files").getAll();
    tx.oncomplete = () => { db.close(); resolve(read.result ?? []); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
  request.onerror = () => reject(request.error);
});

const openApp = () => openPage(manifest, { path: "/", adapters: [new IndexedDBAdapterType()] });

describe("Coach storage", () => {
  beforeEach(async () => {
    await drop(DB);
  });

  afterEach(async () => {
    if (page !== null) await page.stop();
    page = null;
    await drop(DB);
  });

  it("saves through the model and survives reopening, with Light opening first", async () => {
    page = await openApp();
    const backend = ownFiles();
    await backend.write(PATH, "kept");
    assert.equal(await backend.read(PATH), "kept");
    await page.stop();
    page = null;
    page = await openApp();
    assert.equal(await ownFiles().read(PATH), "kept");
    assert.equal((await oldRows()).length, 0);
  });

  it("carries old hand-written rows into the model once and empties the old store", async () => {
    await plantOld([[PATH, "from old"]]);
    page = await openApp();
    assert.equal(await ownFiles().read(PATH), "from old");
    assert.equal(await file.count({ where: { id: PATH } }), 1);
    assert.deepEqual(await oldRows(), []);
  });

  it("a second start keeps a newer row and does not duplicate it", async () => {
    await plantOld([[PATH, "older"]]);
    page = await openApp();
    const backend = ownFiles();
    assert.equal(await backend.read(PATH), "older");
    await backend.write(PATH, "newer");
    await page.stop();
    page = null;
    await plantOldInto(PATH, "older");
    page = await openApp();
    assert.equal(await ownFiles().read(PATH), "newer");
    assert.equal(await file.count({ where: { id: PATH } }), 1);
    assert.deepEqual(await oldRows(), []);
  });
});
