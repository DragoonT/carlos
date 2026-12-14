/**
 * Image's export: Studio's image export (`studioDoc.exportImage`) already
 * renders the still and writes it into the project's `renders/<id>/output.<ext>`.
 * This wraps it so the person is told where the file went, and answers that
 * path to a caller (the browser test for the memory backend).
 */

import studioDoc from "@carlos/studio/controllers/doc.js";
import studio from "@carlos/studio/controllers/studio.js";
import { dialogs } from "@carlos/studio/host/index.js";
import { MEDIA, ROOT } from "./seams.js";

const WRAPPED = Symbol("image.export");

/**
 * Run one export, then name the file it wrote.
 * @param {(opts: { format?: string, quality?: number, transparent?: boolean, scale?: number }) => Promise<unknown>} call
 * @param {{ format?: string, quality?: number, transparent?: boolean, scale?: number }} opts
 * @returns {Promise<string | null>}
 */
const runExport = async (call, opts) => {
  const slug = studioDoc.activeSlug;
  if (!slug) return null;
  const before = new Set(((await studio.listRenders(slug).catch(() => [])) || []).map((render) => render.id));
  await call(opts);
  const renders = await studio.listRenders(slug).catch(() => []);
  const made = renders.find((render) => !before.has(render.id)) ?? renders[0];
  if (!made) return null;
  const ext = made.kind === "jpg" ? "jpg" : made.kind || "png";
  return `${ROOT}/${MEDIA}/${slug}/renders/${made.id}/output.${ext}`;
};

/**
 * Export the open still and answer the path it was written to, or null.
 * @param {{ format?: string, quality?: number, transparent?: boolean, scale?: number }} [opts]
 * @returns {Promise<string | null>}
 */
export const exportImageToRenders = async (opts = {}) => {
  const current = /** @type {any} */ (studioDoc).exportImage;
  if (current[WRAPPED]) return current.call(studioDoc, opts);
  return runExport(current.bind(studioDoc), opts);
};

/**
 * Make the editor's Export (the image export modal) say where it wrote the
 * file once it finishes. Installed once, when the app starts.
 */
export const installExportNotice = () => {
  const current = /** @type {any} */ (studioDoc).exportImage;
  if (current[WRAPPED]) return;
  const original = current.bind(studioDoc);
  /** @type {any} */
  const wrapper = async (opts = {}) => {
    const where = await runExport(original, opts);
    if (where) dialogs.message(`Saved to ${where}`);
    return where;
  };
  wrapper[WRAPPED] = true;
  /** @type {any} */ (studioDoc).exportImage = wrapper;
};
