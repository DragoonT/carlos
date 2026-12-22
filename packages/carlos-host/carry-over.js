/**
 * @file Carrying what an app once kept in an IndexedDB store of its own into a Light model, once.
 * The old database is opened without a version (never upgrading or blocking the one Light has
 * open), only if it exists, and closed again. Rows the model already holds are left alone; the old
 * store is cleared only after every row has been written, so an interrupted carry-over runs again.
 */

/** @import { ModelApi } from "@lightstart/light/model/types.ts" */

/** @typedef {IDBFactory | null | undefined} Factory */

/** @param {Factory} factory @returns {IDBFactory | null} */
const factoryOf = (factory) => {
  if (factory !== undefined) return factory;
  return typeof indexedDB === "undefined" ? null : indexedDB;
};

/**
 * Whether the database is listed, or null when the browser cannot list them.
 * @param {IDBFactory} factory
 * @param {string} name
 * @returns {Promise<boolean | null>}
 */
const listed = async (factory, name) => {
  if (typeof factory.databases !== "function") return null;
  try {
    const all = await factory.databases();
    return all.some((entry) => entry.name === name);
  } catch {
    return null;
  }
};

/**
 * Open an existing database without a version; a database that has to be
 * created has its upgrade aborted, leaving nothing behind.
 * @param {IDBFactory} factory
 * @param {string} name
 * @returns {Promise<IDBDatabase | null>}
 */
const openExisting = (factory, name) =>
  new Promise((resolve, reject) => {
    let creating = false;
    const request = factory.open(name);
    request.onupgradeneeded = () => {
      creating = true;
      try {
        request.transaction?.abort();
      } catch {
        // Already aborted.
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      if (creating) {
        db.close();
        resolve(null);
      } else resolve(db);
    };
    request.onerror = () => {
      if (creating) resolve(null);
      else reject(request.error ?? new Error(`could not open ${name}`));
    };
    request.onblocked = () => resolve(null);
  });

/**
 * Copy rows of `store` in `database` into `model`, skipping rows the model
 * already has, then clear the old store. `toRow` answers null for one that is no
 * row of the model, which is dropped. It never rejects: a store that can not be
 * read is left as it is for the next start, and the app goes on.
 * Answers how many old rows were seen.
 * @param {{
 *   database: string,
 *   store: string,
 *   model: ModelApi,
 *   toRow: (key: IDBValidKey, value: unknown) => Record<string, unknown> | null,
 *   factory?: Factory,
 * }} options
 * @returns {Promise<number>}
 */
const carry = async ({ database, store, model, toRow, factory }) => {
  const target = factoryOf(factory);
  if (target === null) return 0;
  if ((await listed(target, database)) === false) return 0;
  const db = await openExisting(target, database);
  if (db === null) return 0;
  try {
    if (!db.objectStoreNames.contains(store)) return 0;
    /** @type {Array<[IDBValidKey, unknown]>} */
    const entries = await new Promise((resolve, reject) => {
      const transaction = db.transaction(store, "readonly");
      const request = transaction.objectStore(store).openCursor();
      /** @type {Array<[IDBValidKey, unknown]>} */
      const rows = [];
      request.onsuccess = () => {
        const cursor = request.result;
        if (cursor === null) return;
        rows.push([cursor.key, cursor.value]);
        cursor.continue();
      };
      request.onerror = () => reject(request.error ?? new Error(`could not read ${store}`));
      transaction.oncomplete = () => resolve(rows);
      transaction.onerror = () => reject(transaction.error ?? new Error(`could not read ${store}`));
      transaction.onabort = () => reject(transaction.error ?? new Error(`could not read ${store}`));
    });
    for (const [key, value] of entries) {
      const row = toRow(key, value);
      const id = row?.id;
      if (row === null || (typeof id !== "string" && typeof id !== "number")) continue;
      const existing = await model.get(id, { fields: ["id"] });
      if (existing !== null && existing !== undefined) continue;
      await model.add(row);
    }
    if (entries.length > 0) {
      await new Promise((resolve, reject) => {
        const transaction = db.transaction(store, "readwrite");
        transaction.objectStore(store).clear();
        transaction.oncomplete = () => resolve(undefined);
        transaction.onerror = () => reject(transaction.error ?? new Error(`could not clear ${store}`));
        transaction.onabort = () => reject(transaction.error ?? new Error(`could not clear ${store}`));
      });
    }
    return entries.length;
  } finally {
    db.close();
  }
};

/** @type {typeof carry} */
export const carryOver = (options) =>
  carry(options).catch((error) => {
    console.warn(`[carry-over] ${options.database}/${options.store} was not carried over`, error);
    return 0;
  });

/**
 * Delete a database that is only a cache, resolving once the request settles.
 * @param {string} name
 * @param {Factory} [factory]
 * @returns {Promise<boolean>}
 */
export const discardDatabase = (name, factory) => {
  const target = factoryOf(factory);
  if (target === null) return Promise.resolve(false);
  return new Promise((resolve) => {
    const request = target.deleteDatabase(name);
    request.onsuccess = () => resolve(true);
    request.onerror = () => resolve(false);
    request.onblocked = () => resolve(false);
  });
};
