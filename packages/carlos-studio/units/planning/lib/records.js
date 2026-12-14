/**
 * The record plumbing the planning records share: reading, writing and listing
 * markdown records under a folder of Studio's root, the coercions their
 * normalizers use, and a slug unique under a folder.
 */
import { parseMarkdown, serializeMarkdown } from "../../../lib/markdown.js";
import { listDir, projectPath, readText, remove, writeText } from "../../../social/lib/storage.js";

/** @param {unknown} value */
export const text = (value) => (typeof value === "string" ? value : value == null ? "" : String(value));

/**
 * @template {string} V
 * @param {readonly V[]} allowed
 * @param {unknown} value
 * @param {V} fallback
 * @returns {V}
 */
export const oneOf = (allowed, value, fallback) => (allowed.includes(/** @type {V} */ (value)) ? /** @type {V} */ (value) : fallback);

/** @param {string} prefix */
export const newId = (prefix) => `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** @param {unknown} value */
export const slugify = (value) => text(value)
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 60);

/**
 * One record at `<path>.md`, its frontmatter with the body, or null.
 * @param {string} path
 * @returns {Promise<(Record<string, unknown> & { body: string }) | null>}
 */
export const readRecord = async (path) => {
  const source = await readText(`${path}.md`);
  return source === null ? null : /** @type {Record<string, unknown> & { body: string }} */ (parseMarkdown(source));
};

/**
 * Write one record at `<path>.md`, creating the folders on the admin's side.
 * @param {string} path
 * @param {Record<string, unknown>} record
 * @returns {Promise<void>}
 */
export const writeRecord = (path, record) => writeText(`${path}.md`, serializeMarkdown(record));

/** @param {string} path @returns {Promise<void>} */
export const removeRecord = (path) => remove(`${path}.md`);

/**
 * Every `.md` record of `type` under `dir` with its frontmatter.
 * @param {string} dir
 * @param {string} type
 * @returns {Promise<Array<{ slug: string, frontmatter: Record<string, unknown> }>>}
 */
export const listRecords = async (dir, type) => {
  /** @type {Array<{ slug: string, frontmatter: Record<string, unknown> }>} */
  const out = [];
  for (const entry of await listDir(dir)) {
    if (entry.kind !== "file" || !entry.name.endsWith(".md")) continue;
    const path = `${dir}/${entry.name.replace(/\.md$/, "")}`;
    const source = await readText(`${path}.md`);
    if (source === null) continue;
    const record = parseMarkdown(source);
    if (record.type !== type) continue;
    out.push({ slug: path, frontmatter: record });
  }
  return out;
};

/**
 * A free slug under `dir` for a title, the id when the title has no letters.
 * @param {string} dir
 * @param {string} title
 * @param {string} id
 * @returns {Promise<string>}
 */
export const freeSlug = async (dir, title, id) => {
  const base = slugify(title) || slugify(id) || "record";
  let slug = `${dir}/${base}`;
  let n = 2;
  while (await readText(`${slug}.md`)) slug = `${dir}/${base}-${n++}`;
  return slug;
};

/** @param {string} path @returns {string} */
export const absolute = (path) => projectPath(`${path}.md`);
