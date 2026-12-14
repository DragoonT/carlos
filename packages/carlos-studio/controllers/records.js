/**
 * Studio's content records under its root: read, write and mutate the JSON
 * body of a markdown (or plain) file, with a mutation and its undo step in one
 * call.
 */
import { files, history } from "../host/index.js";
import { parseMarkdown, serializeMarkdown } from "../lib/markdown.js";
import { root } from "./fs.js";

/** @param {unknown} value */
const text = (value) => String(value ?? "");

/** @param {string} source */
const parseRecord = (source) => {
  if (source.trim() === "") return null;
  if (source.trimStart().startsWith("---")) return parseMarkdown(source);
  try {
    const data = /** @type {unknown} */ (JSON.parse(source));
    return data !== null && typeof data === "object" && !Array.isArray(data) ? /** @type {Record<string, unknown>} */ (data) : null;
  } catch {
    return parseMarkdown(source);
  }
};

/** The root-relative path a content address names, without a scheme. */
/** @param {string} pathOrUri */
const contentRel = (pathOrUri) => text(pathOrUri)
  .replace(/^file:\/\/\//, "")
  .replace(/^notes:\/\/\//, "")
  .replace(/^[a-z]+:\/\/\//i, "")
  .replace(/^\/+/, "");

/** The physical candidates a content record may sit at under the root. */
/** @param {string} pathOrUri */
const contentCandidates = (pathOrUri) => {
  const rel = contentRel(pathOrUri);
  if (rel === "") return [];
  const base = `${root()}/${rel}`;
  return /\.[a-z0-9]+$/i.test(rel) ? [base] : [`${base}.md`, base];
};

/** The physical path a content write lands at. */
/** @param {string} pathOrUri */
const contentWritePath = (pathOrUri) => {
  const rel = contentRel(pathOrUri);
  return `${root()}/${/\.[a-z0-9]+$/i.test(rel) ? rel : `${rel}.md`}`;
};

/**
 * A content record: the JSON body of its markdown or plain file, or null.
 * @param {string} pathOrUri
 * @returns {Promise<Record<string, unknown> | null>}
 */
export const readContent = async (pathOrUri) => {
  for (const candidate of contentCandidates(pathOrUri)) {
    const source = await files.read(candidate).catch(() => null);
    if (source !== null) return parseRecord(source);
  }
  return null;
};

/**
 * Write a content record as JSON at its address.
 * @param {string} pathOrUri
 * @param {Record<string, unknown>} record
 */
export const writeContent = async (pathOrUri, record) => {
  await files.write(contentWritePath(pathOrUri), serializeMarkdown(record));
};

/**
 * Mutate a content record inside one undo step; answers the written record.
 * @param {string} _uri
 * @param {string} pathOrUri
 * @param {string} label
 * @param {(record: Record<string, unknown>) => Record<string, unknown> | void} mutate
 * @returns {Promise<Record<string, unknown> | null>}
 */
export const withContentMutation = async (_uri, pathOrUri, label, mutate) => {
  const path = contentWritePath(pathOrUri);
  return history.snapshot([path], label, async () => {
    const current = (await readContent(pathOrUri)) ?? {};
    const next = mutate(current) ?? current;
    await files.write(path, serializeMarkdown(next));
    return next;
  });
};
