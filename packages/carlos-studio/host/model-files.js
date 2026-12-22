/**
 * The `FilesBackend` over the `file` model: paths are ids, contents stay as
 * strings or Blobs, and listing, existence and folder deletion use the
 * multi-entry `folders` index instead of reading every key or content. What the
 * folder starts with (`prepare`) is written before its first use, whoever that
 * is, so nothing reads it too early and the order the app starts in is free.
 */

import fileModel from "./file.js";

/** @import { FileEntry } from "./types.ts" */
/** @import { ModelApi } from "@lightstart/light/model/types.ts" */

/** @param {string} dir @returns {string} */
const clean = (dir) => dir.replace(/\/+$/, "");

/**
 * Every ancestor folder of a path, indexed for folder lookups.
 * @param {string} path
 * @returns {string[]}
 */
export const foldersOf = (path) => {
  const parts = path.split("/");
  /** @type {string[]} */
  const out = [];
  for (let index = 1; index < parts.length; index += 1) out.push(parts.slice(0, index).join("/"));
  return out;
};

/**
 * The model row for a path and its content.
 * @param {string | IDBValidKey} path
 * @param {any} content a string or a Blob
 * @returns {Record<string, unknown>}
 */
export const fileRow = (path, content) => ({
  id: String(path),
  content,
  size: typeof content === "string" ? content.length : content.size,
  folders: foldersOf(String(path)),
});

export class ModelFilesBackend {
  /** @type {Promise<void> | null} */
  #prepared = null;

  /** @param {{ model?: ModelApi, prepare?: (files: ModelFilesBackend) => Promise<unknown> }} [options] */
  constructor({ model = fileModel, prepare } = {}) {
    this.model = model;
    this.prepare = prepare;
  }

  /** Run `prepare` once, over the same rows; one that fails leaves the folder as it is. @returns {Promise<void>} */
  #ready() {
    const { prepare } = this;
    if (prepare === undefined) return Promise.resolve();
    this.#prepared ??= prepare(new ModelFilesBackend({ model: this.model })).then(
      () => undefined,
      (error) => console.warn("[files] the folder was not prepared", error),
    );
    return this.#prepared;
  }

  /** @param {string} path @returns {Promise<string | null>} */
  async read(path) {
    await this.#ready();
    const row = await this.model.get(path);
    if (row === null || row === undefined) return null;
    const content = row.content;
    if (typeof content === "string") return content;
    return content instanceof Blob ? await content.text() : null;
  }

  /** @param {string} path @returns {Promise<Blob | null>} */
  async readBlob(path) {
    await this.#ready();
    const row = await this.model.get(path);
    if (row === null || row === undefined) return null;
    const content = row.content;
    if (typeof content === "string") return new Blob([content]);
    return content instanceof Blob ? content : null;
  }

  /** @param {string} path @param {string | Blob} content @returns {Promise<void>} */
  async write(path, content) {
    await this.#ready();
    const existing = await this.model.get(path, { fields: ["id"] });
    const row = fileRow(path, content);
    if (existing !== null && existing !== undefined) {
      const { id: _id, ...patch } = row;
      await this.model.edit(path, patch);
    } else {
      await this.model.add(row);
    }
  }

  /** @param {string} path @returns {Promise<void>} */
  async delete(path) {
    await this.#ready();
    if (await this.model.get(path, { fields: ["id"] })) await this.model.remove(path);
    const base = clean(path);
    if (base === "") return;
    const rows = await this.model.getAll({ where: { folders: { has: base } }, fields: ["id"] });
    for (const row of rows) {
      const id = row.id;
      if (typeof id === "string" || typeof id === "number") await this.model.remove(id);
    }
  }

  /** @param {string} dir @returns {Promise<FileEntry[]>} */
  async list(dir) {
    await this.#ready();
    const base = clean(dir);
    const rows = base === ""
      ? await this.model.getAll({ fields: ["id", "size"] })
      : await this.model.getAll({ where: { folders: { has: base } }, fields: ["id", "size"] });
    const prefix = base === "" ? "" : `${base}/`;
    /** @type {Set<string>} */
    const names = new Set();
    /** @type {Map<string, number>} */
    const sizes = new Map();
    for (const row of rows) {
      const id = String(row.id);
      if (!id.startsWith(prefix)) continue;
      const rest = id.slice(prefix.length);
      if (rest === "") continue;
      const slash = rest.indexOf("/");
      const name = slash < 0 ? rest : rest.slice(0, slash);
      names.add(name);
      if (slash < 0) sizes.set(name, typeof row.size === "number" ? row.size : 0);
    }
    return [...names].sort().map((name) => {
      const path = base === "" ? name : `${base}/${name}`;
      const size = sizes.get(name);
      return { path, name, kind: size === undefined ? "dir" : "file", size: size ?? 0, modified: 0 };
    });
  }

  /** @param {string} path @returns {Promise<boolean>} */
  async exists(path) {
    await this.#ready();
    if (await this.model.get(path, { fields: ["id"] })) return true;
    const base = clean(path);
    if (base === "") return false;
    const found = await this.model.get({ where: { folders: { has: base } }, fields: ["id"], limit: 1 });
    return found !== null && found !== undefined;
  }
}
