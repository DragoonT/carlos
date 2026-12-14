/**
 * The demo image project the editor opens when carlOS is not serving its files
 * yet: a minimal `studio/0.1` still with a photo and a line of text, copied into
 * an in-memory backend. A real carlOS reads and writes `Pictures/Projects`
 * through `files.*` instead (`seams.js`).
 */

import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";

const SEED = ["project.json", "timeline.json", "assets/photo.jpg"];
const BINARY = /\.(png|jpe?g|webp|gif|avif)$/i;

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
 * Copy the demo project's files into `backend` under `<root>/Projects/<slug>/`.
 * @param {MemoryFilesBackend} backend
 * @param {string} root
 * @param {string} [slug]
 * @returns {Promise<void>}
 */
export const seedDemo = async (backend, root, slug = "demo") => {
  const base = new URL(`../seed/${slug}/`, import.meta.url);
  for (const name of SEED) {
    const url = new URL(name, base).href;
    await backend.write(`${root}/Projects/${slug}/${name}`, BINARY.test(name) ? await readBlob(url) : await readText(url));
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
