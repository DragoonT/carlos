/**
 * A `FilesBackend` over memory for tests and tabs, and a small content-addressed
 * library over it so a test can exercise Studio's library adapter without the
 * system library. Paths are full project-relative paths, as the adapter passes
 * them.
 */

/** @import { FileEntry, LibraryItem } from "./types.ts" */

/** @param {string} dir @returns {string} */
const clean = (dir) => dir.replace(/\/+$/, "");

const MIME = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
  m4v: "video/x-m4v",
  mkv: "video/x-matroska",
  wav: "audio/wav",
  mp3: "audio/mpeg",
  aac: "audio/aac",
  ogg: "audio/ogg",
  flac: "audio/flac",
  m4a: "audio/mp4",
  opus: "audio/opus",
};

/** @param {string} ext @returns {"image" | "video" | "audio" | "other"} */
const kindForExt = (ext) => {
  if (["png", "jpg", "jpeg", "webp", "avif", "gif", "svg"].includes(ext)) return "image";
  if (["mp4", "webm", "mov", "m4v", "mkv"].includes(ext)) return "video";
  if (["wav", "mp3", "aac", "ogg", "flac", "m4a", "opus"].includes(ext)) return "audio";
  return "other";
};

export class MemoryFilesBackend {
  /** @type {Map<string, string | Blob>} */
  entries = new Map();

  /** @param {string} path @returns {Promise<string | null>} */
  async read(path) {
    const value = this.entries.get(path);
    if (value === undefined) return null;
    return typeof value === "string" ? value : await value.text();
  }

  /** @param {string} path @returns {Promise<Blob | null>} */
  async readBlob(path) {
    const value = this.entries.get(path);
    if (value === undefined) return null;
    return typeof value === "string" ? new Blob([value]) : value;
  }

  /** @param {string} path @param {string | Blob} content */
  async write(path, content) {
    this.entries.set(path, content);
  }

  /** @param {string} path */
  async delete(path) {
    const prefix = `${clean(path)}/`;
    for (const key of [...this.entries.keys()]) if (key === path || key.startsWith(prefix)) this.entries.delete(key);
  }

  /** @param {string} dir @returns {Promise<FileEntry[]>} */
  async list(dir) {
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
    /** @type {FileEntry[]} */
    const out = [];
    for (const name of [...names].sort()) {
      const path = `${base}/${name}`;
      const value = this.entries.get(path);
      out.push({ path, name, kind: value === undefined ? "dir" : "file", size: typeof value === "string" ? value.length : value?.size ?? 0, modified: 0 });
    }
    return out;
  }

  /** @param {string} path */
  async exists(path) {
    if (this.entries.has(path)) return true;
    const prefix = `${clean(path)}/`;
    for (const key of this.entries.keys()) if (key.startsWith(prefix)) return true;
    return false;
  }
}

export { MemoryFilesBackend as MemoryBackend, clean };

/** @param {string} name */
const extOf = (name) => /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? "bin";

/** @param {ArrayBuffer} buffer @returns {Promise<string>} */
const hashOf = async (buffer) => {
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("").slice(0, 24);
};

/** A content-addressed library over a `MemoryFilesBackend`, for tests. */
export class MemoryLibrary {
  /** @param {MemoryFilesBackend} files @param {string} root */
  constructor(files, root) {
    this.files = files;
    this.root = root;
  }

  /** @param {string} hash */
  prefix(hash) {
    return `${this.root}/media/_library/${hash}`;
  }

  /** @param {Blob & { name?: string }} file @returns {Promise<string>} */
  async importToLibrary(file) {
    const ext = extOf(file.name ?? "");
    const hash = await hashOf(await file.arrayBuffer());
    const path = `${this.prefix(hash)}.${ext}`;
    if (!(await this.files.exists(path))) await this.files.write(path, file);
    await this.files.write(`${this.prefix(hash)}.md`, JSON.stringify({ type: "asset", hash, ext, kind: kindForExt(ext), mimeType: file.type || /** @type {Record<string, string>} */ (MIME)[ext] || "application/octet-stream", size: file.size, name: file.name ?? "" }, null, 2));
    return `file:///media/_library/${hash}.${ext}`;
  }

  /** @param {string} hashOrUri @returns {string | null} */
  libraryHashFromUri(hashOrUri) {
    const match = /^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(hashOrUri);
    return match ? match[1] : null;
  }

  /** @param {string} hashOrUri */
  newHashSource(hashOrUri) {
    return this.libraryHashFromUri(hashOrUri) ?? hashOrUri;
  }

  /** @returns {Promise<LibraryItem[]>} */
  async mediaItems() {
    const entries = await this.files.list(`${this.root}/media/_library`);
    /** @type {LibraryItem[]} */
    const out = [];
    for (const entry of entries) {
      if (entry.kind !== "file") continue;
      if (/\.(md|json)$/i.test(entry.name)) continue;
      const [hash] = entry.name.split(".");
      const ext = extOf(entry.name);
      const value = this.files.entries.get(entry.path);
      out.push({
        uri: `file:///media/_library/${entry.name}`,
        hash,
        name: entry.name,
        title: entry.name,
        kind: kindForExt(ext),
        ext,
        size: typeof value === "string" ? value.length : value?.size ?? 0,
        mimeType: /** @type {Record<string, string>} */ (MIME)[ext] || "application/octet-stream",
      });
    }
    return out;
  }

  /** @param {string} hashOrUri @returns {Promise<unknown | null>} */
  async readTranscript(hashOrUri) {
    const hash = this.newHashSource(hashOrUri);
    const source = await this.files.read(`${this.prefix(hash)}.transcript.json`);
    if (source === null) return null;
    try {
      return JSON.parse(source);
    } catch {
      return null;
    }
  }

  /** @param {string} hashOrUri @returns {Promise<number>} */
  async removeFromLibrary(hashOrUri) {
    const hash = this.newHashSource(hashOrUri);
    if (hash === "") return 0;
    const prefix = `${this.prefix(hash)}.`;
    let removed = 0;
    for (const key of [...this.files.entries.keys()]) {
      if (!key.startsWith(prefix)) continue;
      this.files.entries.delete(key);
      removed += 1;
    }
    return removed;
  }

  /** Importers are not part of the memory library. @param {string} _url */
  importerFor(_url) {
    return null;
  }

  /** Importers are not part of the memory library. */
  async runImporter() {
    return null;
  }
}
