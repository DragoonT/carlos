/**
 * Deals' fallback workspace, kept in the app's own origin.
 *
 * When carlOS grants `files:documents`, `seams.js` writes the person's
 * `Documents/Deals` folder instead. Outside carlOS, or when the permission is
 * refused, the app keeps its markdown records in IndexedDB under this origin
 * (persisted across reloads) and seeds a small demo.
 */
import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";
import { serializeMarkdown } from "@carlos/studio/lib/markdown.js";

const DB_NAME = "deals";
const STORE = "files";
const VERSION = 1;

/** @param {IDBRequest} request @returns {Promise<any>} */
const answer = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

class IndexedDbBackend {
  /** @type {Promise<IDBDatabase> | null} */
  #db = null;

  /** @returns {Promise<IDBDatabase>} */
  #database() {
    this.#db ??= new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, VERSION);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return this.#db;
  }

  /** @template T @param {(store: IDBObjectStore) => IDBRequest<T>} run @returns {Promise<T>} */
  async #use(run) {
    const db = await this.#database();
    return await answer(run(db.transaction(STORE, "readonly").objectStore(STORE)));
  }

  /** @param {string} path @returns {Promise<string | null>} */
  async read(path) {
    const value = await this.#use((store) => store.get(path));
    if (value === undefined) return null;
    return typeof value === "string" ? value : await value.text();
  }

  /** @param {string} path @returns {Promise<Blob | null>} */
  async readBlob(path) {
    const value = await this.#use((store) => store.get(path));
    if (value === undefined) return null;
    return typeof value === "string" ? new Blob([value]) : value;
  }

  /** @param {string} path @param {string | Blob} content */
  async write(path, content) {
    const db = await this.#database();
    await answer(db.transaction(STORE, "readwrite").objectStore(STORE).put(content, path));
  }

  /** @param {string} path */
  async delete(path) {
    const db = await this.#database();
    const prefix = `${path.replace(/\/+$/, "")}/`;
    const keys = await answer(db.transaction(STORE, "readonly").objectStore(STORE).getAllKeys());
    const tx = db.transaction(STORE, "readwrite");
    for (const key of keys) if (typeof key === "string" && (key === path || key.startsWith(prefix))) tx.objectStore(STORE).delete(key);
    await new Promise((resolve) => { tx.oncomplete = () => resolve(undefined); tx.onerror = () => resolve(undefined); });
  }

  /** @param {string} dir @returns {Promise<Array<import("@carlos/studio/host/types.ts").FileEntry>>} */
  async list(dir) {
    const base = dir.replace(/\/+$/, "");
    const prefix = base === "" ? "" : `${base}/`;
    const keys = await this.#use((store) => store.getAllKeys());
    /** @type {Set<string>} */
    const names = new Set();
    for (const key of keys) {
      if (typeof key !== "string" || !key.startsWith(prefix)) continue;
      const rest = key.slice(prefix.length);
      const slash = rest.indexOf("/");
      if (rest !== "") names.add(slash < 0 ? rest : rest.slice(0, slash));
    }
    /** @type {Array<import("@carlos/studio/host/types.ts").FileEntry>} */
    const out = [];
    for (const name of [...names].sort()) {
      const path = base === "" ? name : `${base}/${name}`;
      const blob = await this.readBlob(path);
      out.push({ path, name, kind: blob === null ? "dir" : "file", size: blob?.size ?? 0, modified: 0 });
    }
    return out;
  }

  /** @param {string} path */
  async exists(path) {
    const value = await this.#use((store) => store.get(path));
    if (value !== undefined) return true;
    const keys = await this.#use((store) => store.getAllKeys());
    const prefix = `${path.replace(/\/+$/, "")}/`;
    return keys.some((key) => typeof key === "string" && key.startsWith(prefix));
  }
}

/** The backend Deals writes to: IndexedDB when the page has it, memory otherwise. */
export const createBackend = () => (typeof indexedDB === "undefined" ? new MemoryFilesBackend() : new IndexedDbBackend());

/** @param {number} days @returns {string} */
const day = (days) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

/**
 * Write the demo records under `root` when the workspace is empty: two deals
 * at different stages and a media kit the person can send.
 * @param {{ write: (path: string, content: string) => Promise<void>, list: (dir: string) => Promise<unknown[]> }} backend
 * @param {string} root
 * @returns {Promise<void>}
 */
export const seedDemo = async (backend, root) => {
  const existing = await backend.list(`${root}/deals`);
  if (existing.length > 0) return;
  const now = new Date().toISOString();
  /** @param {string} path @param {Record<string, unknown>} record */
  const write = (path, record) => backend.write(`${root}/${path}.md`, serializeMarkdown(record));

  await write("deals/visit-rio", {
    type: "deal",
    id: "deal_rio",
    title: "Two reels for Visit Rio",
    brand: "Visit Rio",
    contact: { id: "", name: "", email: "" },
    stage: "lead",
    value: 2400,
    currency: "BRL",
    barter: false,
    format: "reel",
    next: { date: day(5), text: "Send the media kit" },
    brief: "Two reels: the beaches locals go to, and a sunrise run.",
    accountId: "",
    proposalStatus: "draft",
    closedAt: null,
    paidAt: null,
    createdAt: day(-6),
    updatedAt: now,
    body: "They asked for a proposal by the end of the week.",
  });

  await write("deals/surf-school", {
    type: "deal",
    id: "deal_surf",
    title: "A carousel for Surf School",
    brand: "Surf School",
    contact: { id: "person_tom", name: "Tom", email: "tom@surf.school" },
    stage: "negotiating",
    value: 1200,
    currency: "BRL",
    barter: false,
    format: "carousel",
    next: { date: day(0), text: "Counter with 10%" },
    brief: "Five slides: the beginner's first wave.",
    accountId: "",
    proposalStatus: "sent",
    closedAt: null,
    paidAt: null,
    createdAt: day(-12),
    updatedAt: now,
    body: "Barter for a two-night stay was turned down; they will pay.",
  });

  await write("branding/media-kit", {
    type: "media-kit",
    id: "media-kit",
    title: "Media kit",
    name: "Maya Makes",
    handle: "maya.makes",
    tagline: "Weekend trips around Rio, made at home",
    description: "I make short videos about the beaches, trails and cheap eats around Rio, mostly on weekends.",
    rates: [
      { id: "rate-1", label: "Reel", price: 1800 },
      { id: "rate-2", label: "Carousel", price: 1200 },
      { id: "rate-3", label: "Story set", price: 600 },
    ],
    currency: "BRL",
    highlights: ["Rio", "beaches", "trails"],
    numbers: { followers: 1974, reach: 46200, engagement: 0.041, best: 21400 },
    collaborations: "auto",
    updatedAt: now,
    body: "",
  });
};
