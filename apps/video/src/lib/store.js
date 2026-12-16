/**
 * The demo project the editor opens when carlOS is not serving its files yet:
 * Studio's own fixture, copied into an in-memory backend. A real carlOS reads
 * and writes `Videos/Projects` through `files.*` instead (`seams.js`).
 */

import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";

const SEED = ["project.json", "timeline.json", "assets/photo.png"];

/** @param {string} url @returns {Promise<string>} */
const readText = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The seed file ${url} answered ${String(response.status)}`);
  return await response.text();
};

/** @param {string} url @returns {Promise<Blob>} */
const readBlob = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The seed file ${url} answered ${String(response.status)}`);
  return await response.blob();
};

/**
 * Where the demo's files are served: the app's root, where the build copies public/seed, or beside
 * the source while it is served for development.
 * @param {string} slug
 * @returns {Promise<URL>}
 */
const seedBase = async (slug) => {
  const page = typeof location === "undefined" ? null : new URL(`/seed/${slug}/`, location.href);
  if (page !== null)
    try {
      if ((await fetch(new URL("project.json", page), { method: "HEAD" })).ok) return page;
    } catch {}

  return new URL(`../../public/seed/${slug}/`, import.meta.url);
};

/**
 * Copy the demo project's files into `backend` under `<root>/Projects/<slug>/`.
 * @param {MemoryFilesBackend} backend
 * @param {string} root
 * @param {string} [slug]
 * @returns {Promise<void>}
 */
export const seedDemo = async (backend, root, slug = "demo") => {
  const base = await seedBase(slug);
  for (const name of SEED) {
    const url = new URL(name, base).href;
    await backend.write(`${root}/Projects/${slug}/${name}`, name.endsWith(".png") ? await readBlob(url) : await readText(url));
  }
};

/**
 * An in-memory backend seeded with the demo project.
 * @param {string} root
 * @returns {Promise<MemoryFilesBackend>}
 */
export const memoryBackend = async (root) => {
  const backend = new MemoryFilesBackend();
  await seedDemo(backend, root);
  return backend;
};
