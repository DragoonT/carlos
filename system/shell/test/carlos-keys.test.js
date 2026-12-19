import assert from "node:assert/strict";
import test from "node:test";
import {
  cachedComputerCovers,
  cachedComputerLinks,
  cachedComputerTasks,
  forgetPairing,
  pairedComputer,
  phoneKey,
  saveComputerCovers,
  saveComputerLinks,
  savePairing,
  saveComputerTasks,
} from "../src/lib/carlos-keys.js";

const memory = () => {
  const rows = new Map();
  return {
    rows,
    /** @param {string} name */
    async get(name) {
      return rows.get(name);
    },
    /** @param {string} name @param {unknown} value */
    async set(name, value) {
      rows.set(name, value);
    },
    /** @param {string} name */
    async remove(name) {
      rows.delete(name);
    },
  };
};

test("the phone's key is made once and kept", async () => {
  const storage = memory();
  const first = await phoneKey(storage);
  const second = await phoneKey(storage);
  assert.equal(first, second, "the same key pair comes back");
  assert.equal(storage.rows.get("phoneKey"), first);
  assert.equal(first.privateKey.extractable, false, "the private key cannot be exported");
});

test("a pairing is saved, read back and forgotten", async () => {
  const storage = memory();
  assert.equal(await pairedComputer(storage), null);

  const record = {
    url: "http://192.168.15.57:8765",
    hostKey: "aG9zdA==",
    hostName: "Studio",
    phoneId: "phone-1",
    pairedAt: "2026-12-10T12:00:00.000Z",
  };
  await savePairing(record, storage);
  assert.deepEqual(await pairedComputer(storage), record);

  await forgetPairing(storage);
  assert.equal(await pairedComputer(storage), null);
});

test("the computer's tasks cache is kept and read back", async () => {
  const storage = memory();
  assert.equal(await cachedComputerTasks(storage), null);
  const value = { projects: [{ id: "p1", name: "Work", open: 0, done: 0 }], tasks: [], syncedAt: 100 };
  await saveComputerTasks(value, storage);
  assert.deepEqual(await cachedComputerTasks(storage), value);
});

test("the computer's links and covers caches are kept and read back", async () => {
  const storage = memory();
  assert.equal(await cachedComputerLinks(storage), null);
  assert.equal(await cachedComputerCovers(storage), null);
  const links = {
    links: [{
      id: "l1",
      url: "https://example.com",
      title: "Example",
      description: "",
      image: "",
      siteName: "",
      hasCover: false,
      fetchedMs: 0,
      notes: [],
      tags: [],
      list: "",
      state: /** @type {const} */ ("unread"),
      source: "",
      createdMs: 0,
      updatedMs: 0,
    }],
    syncedAt: 100,
  };
  const covers = { l1: new Blob([new Uint8Array([1, 2, 3])], { type: "image/png" }) };
  await saveComputerLinks(links, storage);
  await saveComputerCovers(covers, storage);
  assert.deepEqual(await cachedComputerLinks(storage), links);
  assert.deepEqual(await cachedComputerCovers(storage), covers);
});

test("forgetting the computer or pairing another drops its cached tasks, links and covers", async () => {
  const keys = memory();
  const cache = memory();
  const value = { projects: [], tasks: [], syncedAt: 100 };
  const links = { links: [], syncedAt: 100 };
  const covers = { l1: new Blob([new Uint8Array([1])], { type: "image/png" }) };
  const record = { url: "http://192.168.1.20:8765", hostKey: "a2V5", hostName: "laptop", phoneId: "p", pairedAt: "2026-12-17" };
  await saveComputerTasks(value, cache);
  await saveComputerLinks(links, cache);
  await saveComputerCovers(covers, cache);
  await forgetPairing(keys, cache);
  assert.equal(await cachedComputerTasks(cache), null);
  assert.equal(await cachedComputerLinks(cache), null);
  assert.equal(await cachedComputerCovers(cache), null);
  await saveComputerTasks(value, cache);
  await saveComputerLinks(links, cache);
  await saveComputerCovers(covers, cache);
  await savePairing(record, keys, cache);
  assert.equal(await cachedComputerTasks(cache), null);
  assert.equal(await cachedComputerLinks(cache), null);
  assert.equal(await cachedComputerCovers(cache), null);
  assert.deepEqual(await pairedComputer(keys), record);
});
