/**
 * @file The phone's side of the pairing keys, kept in a small IndexedDB of its own: its static
 * X25519 key pair, made once with the private key unextractable, and the record of the computer it
 * was paired with; the paired computer's last good tasks answer sits in a store of the same
 * database, apart from the keys. The keys are the page's, never the backend's; `@carlos/pair` uses
 * the WebCrypto key objects as they are, and IndexedDB stores them as they are. Node tests pass
 * their own storage, since a phone's page has IndexedDB and a test does not.
 */
import { generateKeyPair } from "@carlos/pair";

/** @import { KeyPair } from "@carlos/pair" */
/** @import { HostProject, HostTask } from "@carlos/ai" */

/** @typedef {{ url: string, hostKey: string, hostName: string, phoneId: string, pairedAt: string }} PairingRecord */
/** @typedef {{ projects: HostProject[], tasks: HostTask[], syncedAt: number }} ComputerTasksCache */

/**
 * A store of the two records, `phoneKey` and `pairing`; the page's is IndexedDB, a test's is memory.
 * @typedef {{
 *   get: (name: string) => Promise<unknown>,
 *   set: (name: string, value: unknown) => Promise<void>,
 *   remove: (name: string) => Promise<void>,
 * }} KeyStorage
 */

const DATABASE = "carlos-ai";
const STORE = "keys";
const TASKS_STORE = "tasks";
const VERSION = 2;

/** The open database, once. @type {Promise<IDBDatabase> | null} */
let opening = null;

/** @returns {Promise<IDBDatabase>} */
const database = () => {
  if (opening !== null) return opening;
  opening = new Promise((resolve, reject) => {
    const request = globalThis.indexedDB.open(DATABASE, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      if (!db.objectStoreNames.contains(TASKS_STORE)) db.createObjectStore(TASKS_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("The phone's keys could not be opened."));
  });
  return opening;
};

/**
 * @template T
 * @param {IDBRequest<T>} request
 * @returns {Promise<T>}
 */
const result = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("The phone's keys could not be read."));
  });

/**
 * The page's storage in one object store of the `carlos-ai` database.
 * @param {string} store
 * @returns {KeyStorage}
 */
const indexedStorage = (store) => ({
  async get(name) {
    const db = await database();
    const transaction = db.transaction(store, "readonly");
    return result(transaction.objectStore(store).get(name));
  },
  async set(name, value) {
    const db = await database();
    const transaction = db.transaction(store, "readwrite");
    await result(transaction.objectStore(store).put(value, name));
  },
  async remove(name) {
    const db = await database();
    const transaction = db.transaction(store, "readwrite");
    await result(transaction.objectStore(store).delete(name));
  },
});

/** The page's key storage, made once. @type {KeyStorage | null} */
let fallback = null;

/** @returns {KeyStorage} */
const defaultStorage = () => {
  if (fallback === null) fallback = indexedStorage(STORE);
  return fallback;
};

/** The page's tasks cache storage, made once. @type {KeyStorage | null} */
let taskFallback = null;

/** @returns {KeyStorage} */
const defaultTaskStorage = () => {
  if (taskFallback === null) taskFallback = indexedStorage(TASKS_STORE);
  return taskFallback;
};

/** The key pair is made once per storage, even when two callers ask together. @type {WeakMap<KeyStorage, Promise<KeyPair>>} */
const making = new WeakMap();

/** Whether a stored value already is a key pair. @param {unknown} value */
const isKeyPair = (value) =>
  typeof value === "object" && value !== null && "publicKey" in value && "privateKey" in value;

/** Whether a stored value is a pairing record. @param {unknown} value */
const isPairing = (value) =>
  typeof value === "object" &&
  value !== null &&
  typeof Reflect.get(value, "url") === "string" &&
  typeof Reflect.get(value, "hostKey") === "string";

/**
 * The phone's static X25519 key pair, made once and kept; the private key cannot be exported.
 * @param {KeyStorage} [storage]
 * @returns {Promise<KeyPair>}
 */
export const phoneKey = (storage = defaultStorage()) => {
  const known = making.get(storage);
  if (known !== undefined) return known;
  const made = (async () => {
    const stored = await storage.get("phoneKey");
    if (isKeyPair(stored)) return /** @type {KeyPair} */ (stored);
    const pair = await generateKeyPair(false);
    await storage.set("phoneKey", pair);
    return pair;
  })();
  making.set(storage, made);
  made.catch(() => making.delete(storage));
  return made;
};

/**
 * The computer this phone was paired with, or null until one is.
 * @param {KeyStorage} [storage]
 * @returns {Promise<PairingRecord | null>}
 */
export const pairedComputer = async (storage = defaultStorage()) => {
  const stored = await storage.get("pairing");
  return isPairing(stored) ? /** @type {PairingRecord} */ (stored) : null;
};

/**
 * Keep the pairing the host accepted, dropping the tasks a computer paired before kept here.
 * @param {PairingRecord} record
 * @param {KeyStorage} [storage]
 * @param {KeyStorage} [taskStorage]
 * @returns {Promise<void>}
 */
export const savePairing = async (record, storage, taskStorage) => {
  await (storage ?? defaultStorage()).set("pairing", record);
  await forgetComputerTasks(taskStorage ?? storage ?? defaultTaskStorage());
};

/**
 * Forget the computer and its cached tasks; the phone's own key stays, for the next pairing.
 * @param {KeyStorage} [storage]
 * @param {KeyStorage} [taskStorage]
 * @returns {Promise<void>}
 */
export const forgetPairing = async (storage, taskStorage) => {
  await (storage ?? defaultStorage()).remove("pairing");
  await forgetComputerTasks(taskStorage ?? storage ?? defaultTaskStorage());
};

/**
 * Drop the paired computer's cached tasks.
 * @param {KeyStorage} [storage]
 * @returns {Promise<void>}
 */
export const forgetComputerTasks = (storage = defaultTaskStorage()) => storage.remove("computerTasks");

/**
 * The last good answer from the paired computer's tasks, or null until one is kept.
 * @param {KeyStorage} [storage]
 * @returns {Promise<ComputerTasksCache | null>}
 */
export const cachedComputerTasks = async (storage = defaultTaskStorage()) => {
  const stored = await storage.get("computerTasks");
  if (typeof stored !== "object" || stored === null) return null;
  const projects = Reflect.get(stored, "projects");
  const tasks = Reflect.get(stored, "tasks");
  const syncedAt = Reflect.get(stored, "syncedAt");
  if (!Array.isArray(projects) || !Array.isArray(tasks) || typeof syncedAt !== "number" || !Number.isFinite(syncedAt)) return null;
  return /** @type {ComputerTasksCache} */ (stored);
};

/**
 * Keep the last good answer from the paired computer's tasks and when it came.
 * @param {ComputerTasksCache} value
 * @param {KeyStorage} [storage]
 * @returns {Promise<void>}
 */
export const saveComputerTasks = (value, storage = defaultTaskStorage()) => storage.set("computerTasks", value);
