/**
 * @file Where an Audio project lives: `Music/Projects/<slug>/` through carlOS's `files.*` when
 * it grants `files:music`, and an in-memory folder seeded with the demo otherwise. A project is
 * its `project.json` and `timeline.json`; a recording lands in `recording.webm`, an import in
 * `source.<ext>`, and a render in `renders/<date>/<time>.wav`.
 */

import { audioOf, projectOf, timelineOf } from "@carlos/studio/format/audio.js";
import { renderPathOf, ROOT, sourcePathOf, sourceOf, summaryOf } from "./audio.js";

/** @import { Audio, Word } from "@carlos/studio/format/audio.js" */

/**
 * @typedef {{
 *   list: () => Promise<Array<{ slug: string, audio: Audio }>>,
 *   load: (slug: string) => Promise<Audio | null>,
 *   save: (audio: Audio) => Promise<void>,
 *   readSource: (src: string) => Promise<Blob | null>,
 *   writeSource: (slug: string, name: string, data: Blob) => Promise<string>,
 *   writeRender: (slug: string, name: string, data: Uint8Array) => Promise<string>,
 *   transcript: (slug: string) => Promise<Word[] | null>,
 * }} Repo
 */

/** @param {unknown} value @returns {Record<string, unknown>} */
const objectOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Uint8Array} bytes @returns {string} */
const base64Of = (bytes) => {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
};

/** @param {string} value @returns {Uint8Array} */
const bytesOf = (value) => {
  const text = atob(value);
  const bytes = new Uint8Array(text.length);
  for (let index = 0; index < text.length; index += 1) bytes[index] = text.charCodeAt(index);
  return bytes;
};

/**
 * An in-memory folder tree, seeded with a demo project and its sound.
 * @param {Audio} seed
 * @param {Blob | null} source
 * @param {Word[]} words
 * @returns {Repo}
 */
export const memoryRepo = (seed, source, words) => {
  /** @type {Map<string, Audio>} */
  const projects = new Map([[seed.slug, seed]]);
  /** @type {Map<string, Blob>} */
  const files = new Map();
  /** @type {Map<string, Word[]>} */
  const transcripts = new Map([[seed.slug, words]]);
  const clip = seed.clips[0];
  if (source !== null && clip !== undefined) files.set(sourcePathOf(clip.src), source);

  return {
    async list() {
      return [...projects.values()].sort((left, right) => right.updated - left.updated).map((audio) => ({ slug: audio.slug, audio }));
    },
    async load(slug) {
      return projects.get(slug) ?? null;
    },
    async save(audio) {
      projects.set(audio.slug, { ...audio, updated: Date.now() });
    },
    async readSource(src) {
      return files.get(sourcePathOf(src)) ?? null;
    },
    async writeSource(slug, name, data) {
      const src = sourceOf(slug, name);
      files.set(sourcePathOf(src), data);
      return src;
    },
    async writeRender(slug, name, data) {
      const path = renderPathOf(slug, name);
      files.set(path, new Blob([/** @type {ArrayBuffer} */ (data.buffer)], { type: "audio/wav" }));
      return path;
    },
    async transcript(slug) {
      return transcripts.get(slug) ?? null;
    },
  };
};

/**
 * The folder tree carlOS keeps.
 * @param {{ request: (method: string, args?: unknown[]) => Promise<unknown> }} carlos
 * @returns {Repo}
 */
export const filesRepo = (carlos) => {
  /** @param {string} path @returns {Promise<string | null>} */
  const readText = async (path) => {
    try {
      const answer = objectOf(await carlos.request("files.read", [{ path, as: "text" }]));
      return typeof answer["text"] === "string" ? answer["text"] : null;
    } catch {
      return null;
    }
  };

  /** @param {string} path @returns {Promise<Record<string, unknown> | null>} */
  const readJson = async (path) => {
    const text = await readText(path);
    if (text === null) return null;
    try {
      return objectOf(JSON.parse(text));
    } catch {
      return null;
    }
  };

  /** @param {string} path @param {string} text */
  const writeText = async (path, text) => {
    await carlos.request("files.write", [{ path, text }]);
  };

  /** @param {string} path @returns {Promise<Blob | null>} */
  const readBlob = async (path) => {
    try {
      const answer = objectOf(await carlos.request("files.read", [{ path, as: "bytes" }]));
      const data = typeof answer["data"] === "string" ? answer["data"] : "";
      if (data === "") return null;
      const bytes = bytesOf(data);
      return new Blob([/** @type {ArrayBuffer} */ (bytes.buffer)]);
    } catch {
      return null;
    }
  };

  return {
    async list() {
      /** @type {Array<{ slug: string, audio: Audio }>} */
      const out = [];
      try {
        const answer = objectOf(await carlos.request("files.list", [ROOT]));
        const entries = Array.isArray(answer["entries"]) ? answer["entries"] : [];
        for (const value of entries) {
          const entry = objectOf(value);
          if (entry["kind"] !== "folder") continue;
          const slug = String(entry["name"] ?? "");
          const audio = await this.load(slug);
          if (audio !== null) out.push({ slug, audio });
        }
      } catch {
        return [];
      }
      return out.sort((left, right) => right.audio.updated - left.audio.updated);
    },
    async load(slug) {
      const base = `${ROOT}/${slug}`;
      const project = await readJson(`${base}/project.json`);
      if (project === null) return null;
      const timeline = await readJson(`${base}/timeline.json`);
      return audioOf(slug, project, timeline ?? {});
    },
    async save(audio) {
      const base = `${ROOT}/${audio.slug}`;
      try {
        await carlos.request("files.createFolder", [base]);
      } catch {}
      await writeText(`${base}/project.json`, JSON.stringify(projectOf(audio), null, 2) + "\n");
      await writeText(`${base}/timeline.json`, JSON.stringify(timelineOf(audio), null, 2) + "\n");
    },
    async readSource(src) {
      return await readBlob(sourcePathOf(src));
    },
    async writeSource(slug, name, data) {
      const src = sourceOf(slug, name);
      const path = sourcePathOf(src);
      const folder = path.slice(0, path.lastIndexOf("/"));
      try {
        await carlos.request("files.createFolder", [folder]);
      } catch {}
      const bytes = new Uint8Array(await data.arrayBuffer());
      await carlos.request("files.write", [{ path, data: base64Of(bytes) }]);
      return src;
    },
    async writeRender(slug, name, data) {
      const path = renderPathOf(slug, name);
      const folder = path.slice(0, path.lastIndexOf("/"));
      try {
        await carlos.request("files.createFolder", [folder]);
      } catch {}
      await carlos.request("files.write", [{ path, data: base64Of(data) }]);
      return path;
    },
    async transcript() {
      return null;
    },
  };
};

export { summaryOf };
