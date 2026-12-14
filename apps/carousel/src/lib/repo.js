/**
 * @file Where a carousel lives: `Pictures/Carousels/<slug>/` through carlOS's `files.*` when it
 * grants `files:pictures`, and an in-memory backend seeded with the demo otherwise. A carousel is
 * its `project.json` and `pages.json`; an export lands in `renders/<date>/`.
 */

import { carouselOf, pagesOf, projectOf } from "./carousels.js";

/** @import { Carousel } from "./carousels.js" */

/** The folder carousels live under, relative to the home. */
export const ROOT = "Pictures/Carousels";

/** @typedef {{ list: () => Promise<Array<{ slug: string, carousel: Carousel }>>, load: (slug: string) => Promise<Carousel | null>, save: (carousel: Carousel) => Promise<void>, writeRender: (slug: string, date: string, name: string, data: Blob) => Promise<void> }} Repo */

/** @param {unknown} value @returns {Record<string, unknown>} */
const objectOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Uint8Array} bytes @returns {string} */
const base64Of = (bytes) => {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
};

/** An in-memory folder tree, seeded with a demo carousel. @param {Carousel} seed @returns {Repo} */
export const memoryRepo = (seed) => {
  /** @type {Map<string, Carousel>} */
  const carousels = new Map([[seed.slug, seed]]);
  /** @type {Map<string, Blob>} */
  const rendered = new Map();

  return {
    async list() {
      return [...carousels.values()].sort((left, right) => right.updated - left.updated).map((carousel) => ({ slug: carousel.slug, carousel }));
    },
    async load(slug) {
      return carousels.get(slug) ?? null;
    },
    async save(carousel) {
      carousels.set(carousel.slug, { ...carousel, updated: Date.now() });
    },
    async writeRender(slug, date, name, data) {
      rendered.set(`${slug}/renders/${date}/${name}`, data);
    },
  };
};

/** The folder tree carlOS keeps. @param {{ request: (method: string, args?: unknown[]) => Promise<unknown>, can: (name: string) => boolean }} carlos @returns {Repo} */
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

  return {
    async list() {
      /** @type {Array<{ slug: string, carousel: Carousel }>} */
      const out = [];
      try {
        const answer = objectOf(await carlos.request("files.list", [ROOT]));
        const entries = Array.isArray(answer["entries"]) ? answer["entries"] : [];
        for (const value of entries) {
          const entry = objectOf(value);
          if (entry["kind"] !== "folder") continue;
          const slug = String(entry["name"] ?? "");
          const carousel = await this.load(slug);
          if (carousel !== null) out.push({ slug, carousel });
        }
      } catch {
        return [];
      }
      return out.sort((left, right) => right.carousel.updated - left.carousel.updated);
    },
    async load(slug) {
      const base = `${ROOT}/${slug}`;
      const project = await readJson(`${base}/project.json`);
      if (project === null) return null;
      const pages = await readJson(`${base}/pages.json`);
      return carouselOf(slug, project, Array.isArray(pages) ? pages : []);
    },
    async save(carousel) {
      const base = `${ROOT}/${carousel.slug}`;
      try {
        await carlos.request("files.createFolder", [base]);
      } catch {}
      await writeText(`${base}/project.json`, JSON.stringify(projectOf(carousel), null, 2) + "\n");
      await writeText(`${base}/pages.json`, JSON.stringify(pagesOf(carousel), null, 2) + "\n");
    },
    async writeRender(slug, date, name, data) {
      const folder = `${ROOT}/${slug}/renders/${date}`;
      try {
        await carlos.request("files.createFolder", [folder]);
      } catch {}
      const bytes = new Uint8Array(await data.arrayBuffer());
      await carlos.request("files.write", [{ path: `${folder}/${name}`, data: base64Of(bytes) }]);
    },
  };
};
