/**
 * @file Where each film was left, kept in IndexedDB under one record per film, keyed
 * `providerId:filmId`. The continue-watching list is the started, unfinished films, most recently
 * updated first. Under node, where there is no IndexedDB, a small in-memory map stands in so the
 * logic still runs in tests.
 */

export const DB_NAME = "streaming";
export const DB_VERSION = 1;
export const STORE_NAME = "progress";
export const FINISH_MARGIN = 10;
export const START_MARGIN = 0;

/** One saved position. */
export interface ProgressEntry {
  key: string;
  providerId: string;
  filmId: string;
  title: string;
  poster: string;
  position: number;
  duration: number;
  part: number;
  updated: number;
}

/** What a caller gives to save a position; only the film and position are required. */
export interface ProgressInput {
  providerId: string;
  filmId: string;
  position: number;
  title?: string;
  poster?: string;
  duration?: number;
  part?: number;
  updated?: number;
}

/** The storage operations over the progress store. */
export interface ProgressStore {
  save(input: ProgressInput): Promise<ProgressEntry>;
  get(providerId: string, filmId: string): Promise<ProgressEntry | null>;
  clear(providerId: string, filmId: string): Promise<void>;
  list(): Promise<ProgressEntry[]>;
  continueWatching(): Promise<ProgressEntry[]>;
  clearAll(): Promise<void>;
}

/** The key of one film's saved position. */
export const progressKey = (providerId: string, filmId: string): string => providerId + ":" + filmId;

/** Alias for progressKey. */
export const keyOf = progressKey;

/** @param {unknown} value @returns {number} */
const finiteNumber = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) ? value : null;

/**
 * Clean a saved entry: positive positions, clamped to the duration, with sensible defaults.
 * @param {ProgressInput} input
 * @param {number} [now]
 * @returns {ProgressEntry}
 */
export const normalizeProgress = (input: ProgressInput, now: number = Date.now()): ProgressEntry => {
  const providerId = typeof input.providerId === "string" ? input.providerId : "";
  const filmId = typeof input.filmId === "string" ? input.filmId : "";
  if (providerId.length === 0 || filmId.length === 0) throw new Error("progress needs a providerId and a filmId");
  const duration = Math.max(0, finiteNumber(input.duration) ?? 0);
  const rawPosition = Math.max(0, finiteNumber(input.position) ?? 0);
  return {
    key: progressKey(providerId, filmId),
    providerId,
    filmId,
    title: typeof input.title === "string" && input.title.length > 0 ? input.title : filmId,
    poster: typeof input.poster === "string" ? input.poster : "",
    position: duration > 0 ? Math.min(rawPosition, duration) : rawPosition,
    duration,
    part: Math.max(0, Math.floor(finiteNumber(input.part) ?? 0)),
    updated: finiteNumber(input.updated) ?? now,
  };
};

/**
 * Whether a film is finished: it has a duration and sits within the end margin.
 * @param {ProgressEntry} entry
 * @returns {boolean}
 */
export const isFinished = (entry: ProgressEntry): boolean =>
  entry.duration > 0 && entry.position >= entry.duration - FINISH_MARGIN;

/**
 * Whether a film belongs in continue watching: started, not finished.
 * @param {ProgressEntry} entry
 * @returns {boolean}
 */
export const isContinueWatching = (entry: ProgressEntry): boolean =>
  entry.position > START_MARGIN && !isFinished(entry);

/**
 * Filter and order entries for continue watching: started, not finished, most recent first.
 * @param {readonly ProgressEntry[]} entries
 * @returns {ProgressEntry[]}
 */
export const filterContinueWatching = (entries: readonly ProgressEntry[]): ProgressEntry[] =>
  entries
    .filter(isContinueWatching)
    .sort((left, right) => {
      if (right.updated !== left.updated) return right.updated - left.updated;
      return left.key < right.key ? -1 : left.key > right.key ? 1 : 0;
    });

/** @type {WeakMap<IDBFactory, Promise<IDBDatabase>>} */
const databases = new WeakMap();

/**
 * Open the progress database once per factory.
 * @param {IDBFactory} factory
 * @returns {Promise<IDBDatabase>}
 */
const openDatabase = (factory: IDBFactory): Promise<IDBDatabase> => {
  const cached = databases.get(factory);
  if (cached !== undefined) return cached;
  const opening = new Promise<IDBDatabase>((resolve, reject) => {
    const request = factory.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "key" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("could not open the progress database"));
    request.onblocked = () => reject(new Error("the progress database is blocked"));
  });
  databases.set(factory, opening);
  opening.catch(() => databases.delete(factory));
  return opening;
};

/**
 * Run one request in a transaction and answer its result once the transaction commits.
 * @param {IDBFactory} factory
 * @param {IDBTransactionMode} mode
 * @param {(store: IDBObjectStore) => IDBRequest} action
 * @returns {Promise<unknown>}
 */
const run = async (factory: IDBFactory, mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest): Promise<unknown> => {
  const db = await openDatabase(factory);
  return await new Promise<unknown>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, mode);
    const store = tx.objectStore(STORE_NAME);
    let result: unknown;
    let request: IDBRequest;
    try {
      request = action(store);
    } catch (error) {
      reject(error);
      return;
    }
    request.onsuccess = () => {
      result = request.result;
    };
    request.onerror = () => reject(request.error ?? new Error("progress request failed"));
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error ?? new Error("progress transaction failed"));
    tx.onabort = () => reject(tx.error ?? new Error("progress transaction aborted"));
  });
};

/**
 * Make a progress store over IndexedDB (or a small in-memory map when there is no IndexedDB or
 * factory given, as under node).
 * @param {IDBFactory | null} [factory]
 * @returns {ProgressStore}
 */
export const createProgressStore = (factory: IDBFactory | null = null): ProgressStore => {
  const idb =
    factory ??
    (typeof globalThis.indexedDB !== "undefined" && globalThis.indexedDB !== null
      ? globalThis.indexedDB
      : null);
  if (idb === null) {
    const memory = new Map<string, ProgressEntry>();
    return {
      async save(input) {
        const entry = normalizeProgress(input);
        memory.set(entry.key, entry);
        return entry;
      },
      async get(providerId, filmId) {
        return memory.get(progressKey(providerId, filmId)) ?? null;
      },
      async clear(providerId, filmId) {
        memory.delete(progressKey(providerId, filmId));
      },
      async list() {
        return [...memory.values()];
      },
      async continueWatching() {
        return filterContinueWatching([...memory.values()]);
      },
      async clearAll() {
        memory.clear();
      },
    };
  }

  return {
    async save(input) {
      const entry = normalizeProgress(input);
      await run(idb, "readwrite", (store) => store.put(entry));
      return entry;
    },
    async get(providerId, filmId) {
      const value = await run(idb, "readonly", (store) => store.get(progressKey(providerId, filmId)));
      return value !== undefined && value !== null ? (value as ProgressEntry) : null;
    },
    async clear(providerId, filmId) {
      await run(idb, "readwrite", (store) => store.delete(progressKey(providerId, filmId)));
    },
    async list() {
      const values = await run(idb, "readonly", (store) => store.getAll());
      return Array.isArray(values) ? (values as ProgressEntry[]) : [];
    },
    async continueWatching() {
      const values = await run(idb, "readonly", (store) => store.getAll());
      return filterContinueWatching(Array.isArray(values) ? (values as ProgressEntry[]) : []);
    },
    async clearAll() {
      await run(idb, "readwrite", (store) => store.clear());
    },
  };
};

const defaultStore = createProgressStore();

/** Save where a film was left. */
export const saveProgress = (input: ProgressInput): Promise<ProgressEntry> => defaultStore.save(input);

/** Read one film's saved position, or null. */
export const getProgress = (providerId: string, filmId: string): Promise<ProgressEntry | null> =>
  defaultStore.get(providerId, filmId);

/** Alias for getProgress. */
export const readProgress = getProgress;

/** Remove one film's saved position. */
export const clearProgress = (providerId: string, filmId: string): Promise<void> => defaultStore.clear(providerId, filmId);

/** Alias for clearProgress. */
export const deleteProgress = clearProgress;

/** Every saved position. */
export const listProgress = (): Promise<ProgressEntry[]> => defaultStore.list();

/** Started, unfinished films, most recent first. */
export const continueWatching = (): Promise<ProgressEntry[]> => defaultStore.continueWatching();

/** Remove every saved position (for a fresh start or tests). */
export const clearAllProgress = (): Promise<void> => defaultStore.clearAll();
