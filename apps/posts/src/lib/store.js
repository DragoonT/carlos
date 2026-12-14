/**
 * Posts' fallback workspace, kept in the app's own origin.
 *
 * When carlOS grants `files:documents`, `seams.js` writes the person's
 * `Documents/Posts` folder instead. Outside carlOS, or when the permission is
 * refused, this app keeps its markdown records in IndexedDB under this origin
 * (persisted across reloads) and reads media from the system library as URLs.
 */
import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";
import { serializeMarkdown } from "@carlos/studio/lib/markdown.js";

const DB_NAME = "posts";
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

/** The backend Posts writes to: IndexedDB when the page has it, memory otherwise. */
export const createBackend = () => (typeof indexedDB === "undefined" ? new MemoryFilesBackend() : new IndexedDbBackend());

/** A small picture for the demo, as a data address so it survives a reload. */
const picture = (/** @type {string} */ label, /** @type {string} */ from, /** @type {string} */ to) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900"><rect width="720" height="900" fill="${from}"/><rect y="560" width="720" height="340" fill="${to}"/><text x="360" y="780" text-anchor="middle" font-family="sans-serif" font-size="56" font-weight="700" fill="#ffffff">${label}</text></svg>`)}`;

/** @param {number} days @param {number} hour @returns {string} */
const at = (days, hour) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  date.setUTCHours(hour, 0, 0, 0);
  return date.toISOString();
};

const SUNRISE = picture("Sunrise run", "#f97316", "#d80073");
const BEACH = picture("The beaches", "#0ea5e9", "#22c55e");

/**
 * Write the demo records under `root` when the workspace is empty: a week with
 * three posts (one from a carousel render), an idea, a series and a result.
 * @param {{ write: (path: string, content: string) => Promise<void>, list: (dir: string) => Promise<unknown[]> }} backend
 * @param {string} root
 * @returns {Promise<void>}
 */
export const seedDemo = async (backend, root) => {
  const existing = await backend.list(`${root}/posts`);
  if (existing.length > 0) return;
  const now = new Date().toISOString();
  /** @param {string} path @param {Record<string, unknown>} record */
  const write = (path, record) => backend.write(`${root}/${path}.md`, serializeMarkdown(record));

  await write("accounts/maya-makes", {
    type: "social-profile",
    id: "prof_maya",
    platform: "instagram",
    handle: "maya.makes",
    displayName: "Maya Makes",
    followerSnapshots: [{ at: at(-30, 12), count: 1820 }, { at: at(-1, 12), count: 1974 }],
    createdAt: at(-90, 12),
    updatedAt: now,
    body: "Weekend trips around Rio, made at home.",
  });

  await write("posts/sunrise-run", {
    type: "social-post",
    id: "post_sunrise",
    title: "Sunrise run at Ipanema",
    status: "posted",
    format: "single",
    postedAt: at(-1, 18),
    profileIds: ["prof_maya"],
    assets: [SUNRISE],
    coverUri: SUNRISE,
    tags: ["rio", "running"],
    series: "Weekend agenda",
    metrics: [{ at: at(0, 8), views: 12800, likes: 940, comments: 61, saves: 120, reach: 15200 }],
    createdAt: at(-4, 12),
    updatedAt: at(-1, 18),
    body: "Six kilometres before the beach filled up. The light at six is the whole point.",
  });

  await write("posts/beaches-carousel", {
    type: "social-post",
    id: "post_beaches",
    title: "The three beaches locals go to",
    status: "posted",
    format: "carousel",
    carouselSlug: "beaches",
    postedAt: at(0, 9),
    profileIds: ["prof_maya"],
    assets: [BEACH, SUNRISE, picture("Carousel 3", "#22c55e", "#0ea5e9")],
    coverUri: BEACH,
    tags: ["rio", "beaches"],
    series: "Weekend agenda",
    metrics: [{ at: at(0, 10), views: 21400, likes: 1680, comments: 133, saves: 410, reach: 24800 }],
    createdAt: at(-6, 12),
    updatedAt: at(-3, 12),
    body: "A carousel made in Carousel, framed and handed to Posts as three slides.",
  });

  await write("posts/friday-costs", {
    type: "social-post",
    id: "post_friday",
    title: "What a Friday costs",
    status: "scheduled",
    format: "single",
    scheduledAt: at(3, 9),
    profileIds: ["prof_maya"],
    assets: [SUNRISE],
    coverUri: SUNRISE,
    tags: ["rio"],
    metrics: [],
    createdAt: at(-1, 9),
    updatedAt: at(-1, 9),
    body: "The receipts from one Friday: transport, food, the beach kiosk.",
  });

  await write("series/weekend-agenda", {
    type: "series",
    id: "ser_weekend",
    title: "Weekend agenda",
    accountId: "prof_maya",
    sourceId: "list",
    sourceOptions: {},
    cadence: { every: "week", weekday: 5, time: "18:00", tz: "America/Sao_Paulo", day: 1, anchor: "" },
    mode: "review",
    leadTimeHours: 20,
    enabled: true,
    minItems: 3,
    editions: [],
    createdAt: at(-20, 12),
    updatedAt: now,
    body: "Three places worth the trip, every Friday.",
  });

  await write("ideas/sunrise-swim", {
    type: "idea",
    id: "idea_sunrise_swim",
    title: "Sunrise swim at Diabo",
    stage: "scripted",
    hook: "The beach before the city wakes",
    topic: "Rio mornings",
    accountId: "prof_maya",
    format: "reel",
    shotList: [{ text: "Wide of the sand", done: false }, { text: "Close on the water", done: false }],
    source: "manual",
    score: 7,
    createdAt: at(-2, 8),
    updatedAt: at(-2, 8),
    body: "Open on the empty sand, cut to the first swimmer.",
  });
};
