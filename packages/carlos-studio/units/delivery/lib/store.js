/**
 * The delivery records over the host's files: one JSON take under
 * `<root>/takes/` and one script under `<root>/scripts/`, with the takes'
 * sound beside them under the host's audio root (`Music/Coach/takes/`).
 */
import { files } from "../../../host/index.js";
import { audioRootPath, recordsRoot } from "../seams.js";

/** @import { Take, Script } from "../types.ts" */

/** @param {Blob} blob */
const sha256Hex = async (blob) => {
  const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("").slice(0, 24);
};

/** The folder a take's record lives in. */
export const takesDir = () => `${recordsRoot()}/takes`;

/** The folder a script lives in. */
export const scriptsDir = () => `${recordsRoot()}/scripts`;

/**
 * A take's sound path under the home.
 * @param {string} id @param {string} [ext]
 */
export const takeAudioPath = (id, ext = "webm") => `${audioRootPath()}/takes/${id}.${ext}`;

/**
 * Write a take's sound beside its record, answering its path and hash.
 * @param {{ blob: Blob, id: string, ext?: string }} args
 * @returns {Promise<{ audioPath: string, hash: string, size: number }>}
 */
export const saveTakeAudio = async ({ blob, id, ext = "webm" }) => {
  const hash = await sha256Hex(blob);
  const path = takeAudioPath(id, ext);
  if (!(await files.exists(path))) await files.write(path, blob);
  return { audioPath: path, hash, size: blob.size };
};

/**
 * A take's sound bytes, from its record or a path.
 * @param {Take | string | null | undefined} take
 * @returns {Promise<Blob | null>}
 */
export const readTakeAudio = async (take) => {
  const raw = typeof take === "string" ? take : take?.audioPath || take?.audioUri || "";
  const path = raw.replace(/^file:\/\/\//, "").replace(/^\/+/, "");
  return path === "" ? null : files.readBlob(path);
};

/** @param {string} source @returns {Record<string, unknown> | null} */
const parseRecord = (source) => {
  try {
    const data = /** @type {unknown} */ (JSON.parse(source));
    return data !== null && typeof data === "object" && !Array.isArray(data) ? /** @type {Record<string, unknown>} */ (data) : null;
  } catch {
    return null;
  }
};

/**
 * @param {string} dir
 * @returns {Promise<Array<{ id: string, record: Record<string, unknown> }>>}
 */
const recordsIn = async (dir) => {
  /** @type {Array<{ id: string, record: Record<string, unknown> }>} */
  const out = [];
  for (const entry of await files.list(dir)) {
    if (entry.kind !== "file" || !entry.name.endsWith(".json")) continue;
    const source = await files.read(`${dir}/${entry.name}`);
    const record = source === null ? null : parseRecord(source);
    if (!record) continue;
    const id = typeof record.id === "string" && record.id ? record.id : entry.name.replace(/\.json$/, "");
    out.push({ id, record: { ...record, id } });
  }
  return out;
};

/** @returns {Promise<Take[]>} */
export const listTakes = async () => {
  const rows = (await recordsIn(takesDir())).map(({ id, record }) => /** @type {Take} */ (/** @type {unknown} */ ({ ...record, id })));
  return rows.sort((a, b) => (String(a.createdAt) < String(b.createdAt) ? 1 : -1));
};

/** @param {string} id @returns {Promise<Take | null>} */
export const getTake = async (id) => {
  const source = await files.read(`${takesDir()}/${id}.json`);
  const record = source === null ? null : parseRecord(source);
  return record ? /** @type {Take} */ (/** @type {unknown} */ ({ ...record, id })) : null;
};

/** @param {Take} take @returns {Promise<void>} */
export const saveTake = async (take) => {
  if (!take?.id) throw new Error("Take id required");
  await files.write(`${takesDir()}/${take.id}.json`, JSON.stringify({ ...take, id: take.id }, null, 2));
};

/** @param {string} id @returns {Promise<void>} */
export const deleteTake = async (id) => {
  const take = await getTake(id);
  if (take?.audioPath) await files.delete(take.audioPath).catch(() => {});
  await files.delete(`${takesDir()}/${id}.json`);
};

/** @returns {Promise<Script[]>} */
export const listScripts = async () => {
  const rows = (await recordsIn(scriptsDir())).map(({ id, record }) => /** @type {Script} */ (/** @type {unknown} */ ({ ...record, id })));
  return rows.sort((a, b) => (String(a.updatedAt) < String(b.updatedAt) ? 1 : -1));
};

/** @param {string} id @returns {Promise<Script | null>} */
export const getScript = async (id) => {
  const source = await files.read(`${scriptsDir()}/${id}.json`);
  const record = source === null ? null : parseRecord(source);
  return record ? /** @type {Script} */ (/** @type {unknown} */ ({ ...record, id })) : null;
};

/** @param {Script} script @returns {Promise<void>} */
export const saveScript = async (script) => {
  if (!script?.id) throw new Error("Script id required");
  await files.write(`${scriptsDir()}/${script.id}.json`, JSON.stringify(script, null, 2));
};

/** @param {string} id @returns {Promise<void>} */
export const deleteScript = async (id) => {
  await files.delete(`${scriptsDir()}/${id}.json`);
};
