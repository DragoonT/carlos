/**
 * @file The last good catalogue copy, kept in IndexedDB (or a small in-memory map under node, or
 * when IndexedDB is blocked). One database and store for every provider, keyed by provider id.
 */

export const CACHE_DB_NAME = "streaming-catalogues";
export const CACHE_DB_VERSION = 1;
export const CACHE_STORE_NAME = "catalogues";

/** One stored catalogue and when it was fetched. */
export interface CachedCatalogue {
  catalogue: unknown;
  fetchedAt: number;
}

/** The storage operations over the catalogue cache. */
export interface CatalogueCache {
  read(): Promise<CachedCatalogue | null>;
  write(value: CachedCatalogue): Promise<void>;
}

/** A catalogue cache that keeps one entry in memory, for tests and for no IndexedDB. */
export const memoryCatalogueCache = (initial: CachedCatalogue | null = null): CatalogueCache => {
  let entry = initial;
  return {
    async read() {
      return entry;
    },
    async write(value) {
      entry = value;
    },
  };
};

/** @type {WeakMap<IDBFactory, Promise<IDBDatabase>>} */
const databases = new WeakMap();

/**
 * Open the catalogue database once per factory.
 * @param {IDBFactory} factory
 * @returns {Promise<IDBDatabase>}
 */
const openDatabase = (factory: IDBFactory): Promise<IDBDatabase> => {
  const cached = databases.get(factory);
  if (cached !== undefined) return cached;
  const opening = new Promise<IDBDatabase>((resolve, reject) => {
    const request = factory.open(CACHE_DB_NAME, CACHE_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(CACHE_STORE_NAME)) db.createObjectStore(CACHE_STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("could not open the catalogue database"));
    request.onblocked = () => reject(new Error("the catalogue database is blocked"));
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
const run = async (
  factory: IDBFactory,
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest,
): Promise<unknown> => {
  const db = await openDatabase(factory);
  return await new Promise<unknown>((resolve, reject) => {
    const tx = db.transaction(CACHE_STORE_NAME, mode);
    const store = tx.objectStore(CACHE_STORE_NAME);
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
    request.onerror = () => reject(request.error ?? new Error("catalogue request failed"));
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error ?? new Error("catalogue transaction failed"));
    tx.onabort = () => reject(tx.error ?? new Error("catalogue transaction aborted"));
  });
};

/**
 * A catalogue cache over IndexedDB, falling back to memory when there is no IndexedDB.
 * @param {string} key
 * @param {IDBFactory | null} [factory]
 * @returns {CatalogueCache}
 */
export const indexedDbCatalogueCache = (
  key: string,
  factory: IDBFactory | null = null,
): CatalogueCache => {
  const idb =
    factory ??
    (typeof globalThis.indexedDB !== "undefined" && globalThis.indexedDB !== null
      ? globalThis.indexedDB
      : null);
  if (idb === null) return memoryCatalogueCache();
  return {
    async read() {
      try {
        const value = await run(idb, "readonly", (store) => store.get(key));
        if (value === null || value === undefined) return null;
        const record = value as Partial<CachedCatalogue>;
        if (typeof record.fetchedAt !== "number" || !Number.isFinite(record.fetchedAt)) return null;
        return { catalogue: record.catalogue, fetchedAt: record.fetchedAt };
      } catch {
        return null;
      }
    },
    async write(value) {
      try {
        await run(idb, "readwrite", (store) => store.put({ ...value }, key));
      } catch {
        // A full or blocked storage loses the cache, not the catalogue in use.
      }
    },
  };
};
