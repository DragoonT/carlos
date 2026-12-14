/**
 * A `FilesBackend` over memory, seeded with the fixture's demo project. This
 * stands in for carlOS's `files.*` until Video reads a real folder; paths are
 * project-relative, so the seeded files live under `<root>/media/<slug>/`.
 */

/** @import { FileEntry, FilesBackend } from "@lightstart/admin" */

const SEED = ["project.json", "timeline.json", "assets/photo.png"];

const text = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The seed file ${url} answered ${String(response.status)}`);
  return await response.text();
};

const blob = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The seed file ${url} answered ${String(response.status)}`);
  return await response.blob();
};

/** @param {string} root @param {string} slug */
const seedDemo = async (root, slug) => {
  const base = new URL(`../seed/${slug}/`, import.meta.url);
  const files = new Map();
  for (const name of SEED) {
    const url = new URL(name, base).href;
    files.set(`${root}/media/${slug}/${name}`, name.endsWith(".png") ? await blob(url) : await text(url));
  }
  return files;
};

/** @param {string} dir @returns {string} */
const clean = (dir) => dir.replace(/\/+$/, "");

export class MemoryFilesBackend {
  /** @param {{ root: string, slug?: string }} options */
  constructor({ root, slug = "demo" }) {
    this.root = root;
    /** @type {Map<string, string | Blob>} */
    this.entries = new Map();
    this.ready = seedDemo(root, slug).then((files) => {
      for (const [path, value] of files) this.entries.set(path, value);
    });
  }

  async read(path) {
    await this.ready;
    const value = this.entries.get(path);
    if (value === undefined) return null;
    return typeof value === "string" ? value : await value.text();
  }

  async readBlob(path) {
    await this.ready;
    const value = this.entries.get(path);
    if (value === undefined) return null;
    return typeof value === "string" ? new Blob([value]) : value;
  }

  async write(path, content) {
    await this.ready;
    this.entries.set(path, content);
  }

  async delete(path) {
    await this.ready;
    const prefix = `${path}/`;
    for (const key of [...this.entries.keys()]) if (key === path || key.startsWith(prefix)) this.entries.delete(key);
  }

  async list(dir) {
    await this.ready;
    const base = clean(dir);
    const prefix = base === "" ? "" : `${base}/`;
    /** @type {Set<string>} */
    const names = new Set();
    for (const path of this.entries.keys()) {
      if (!path.startsWith(prefix)) continue;
      const rest = path.slice(prefix.length);
      const slash = rest.indexOf("/");
      names.add(slash < 0 ? rest : rest.slice(0, slash));
    }
    const out = [];
    for (const name of [...names].sort()) {
      const path = `${base}/${name}`;
      const value = this.entries.get(path);
      out.push({
        path,
        name,
        kind: value === undefined ? "dir" : "file",
        size: typeof value === "string" ? value.length : value?.size ?? 0,
        modified: 0,
      });
    }
    return out;
  }

  async exists(path) {
    await this.ready;
    if (this.entries.has(path)) return true;
    const prefix = `${clean(path)}/`;
    for (const key of this.entries.keys()) if (key.startsWith(prefix)) return true;
    return false;
  }
}

export { clean };
