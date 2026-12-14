/**
 * Best-effort slide inputs from a page that does not record the design it
 * came from: the biggest text is the title, image sources are the photos,
 * the first thin colored rect is the accent. What the design swap seeds
 * its form with for such a page.
 */

/** @import { Timeline } from "../types.ts" */

/** @param {Record<string, unknown>} layer */
const isRankBadge = (layer) => /^\d{1,2}$/.test(String(layer.text || "").trim());

/** @param {Record<string, unknown>} layer */
const boxHeight = (layer) => {
  const box = /** @type {{ h?: unknown } | undefined} */ (layer.box);
  return typeof box?.h === "number" ? box.h : 0;
};

/**
 * @param {Timeline | null | undefined} page
 * @param {"cover" | "item" | "cta"} role
 * @returns {Record<string, unknown>}
 */
export const guessSlideInputs = (page, role) => {
  const layers = /** @type {Array<Record<string, any>>} */ (page?.layers ?? []);
  let title = null;
  for (const layer of layers)
    if (layer.type === "text" && !isRankBadge(layer) && (!title || (layer.fontSize || 0) > (title.fontSize || 0))) title = layer;
  const images = layers.filter((l) => (l.type === "image" || l.type === "gif") && l.src);
  const accentRect = layers.find((l) => l.type === "shape" && l.shape === "rect" && boxHeight(l) > 0 && boxHeight(l) < 0.013 && l.color && l.color !== "#000000");
  const accent = accentRect?.color || "#FABD2F";
  if (role === "cta") return { text: title?.text || "Follow for more 🌍", accent, photoUri: images[0]?.src || "" };
  const base = { title: title?.text || "", accent, photoUri: images[0]?.src || "", photos: images.map((l) => l.src) };
  if (role !== "item") return base;
  const numeric = layers.find((l) => l.type === "text" && isRankBadge(l));
  return { ...base, n: numeric ? Number(numeric.text) : 1, detail: "" };
};
