/**
 * The layer builders a unit's built-in templates are written with. What they
 * build is plain data: a template module is the document as it would sit in
 * `media/_templates/`, so customizing one is a copy.
 */
import { FORMAT } from "../format/validate-core.js";

/** @import { TemplateModule } from "../types.ts" */

export const FEED_META = { width: 1080, height: 1350, fps: 1, duration: 1000, background: "#f7f7f5" };
export const STORY_META = { width: 1080, height: 1920, fps: 1, duration: 1000, background: "#f7f7f5" };

const NO_SHADOW = { shadowColor: "rgba(0,0,0,0)", shadowBlur: 0, shadowOffsetY: 0 };

/**
 * A still text layer. `x` is where the alignment anchors: the left edge for
 * `align: "left"`, the middle for centered text, the right edge for right.
 * @param {string} id
 * @param {string} value
 * @param {{ x: number, y: number, w?: number, align?: string, font?: string, weight?: number, size?: number, color?: string, [k: string]: unknown }} o
 */
export const text = (id, value, { x, y, w = 0, align = "center", font = "Inter", weight = 700, size = 40, color = "#111111", ...rest }) => ({
  id,
  type: "text",
  start: 0,
  duration: 1000,
  text: value,
  fontFamily: font,
  fontWeight: weight,
  fontSize: size,
  color,
  strokeColor: "#000000",
  strokeWidth: 0,
  align,
  rotation: 0,
  opacity: 1,
  fadeIn: 0,
  ...NO_SHADOW,
  box: w ? { x, y, anchor: "center", w } : { x, y, anchor: "center" },
  ...rest,
});

/**
 * @param {string} id
 * @param {{ color: string, box: Record<string, unknown>, [k: string]: unknown }} o
 */
export const rect = (id, { color, box, ...rest }) => ({ id, type: "shape", shape: "rect", start: 0, duration: 1000, rotation: 0, opacity: 1, color, box, ...rest });

/**
 * @param {string} id
 * @param {{ color: string, box: Record<string, unknown>, [k: string]: unknown }} o
 */
export const ellipse = (id, { color, box, ...rest }) => ({ id, type: "shape", shape: "ellipse", start: 0, duration: 1000, rotation: 0, opacity: 1, color, box, ...rest });

/**
 * A glyph whose name the data binds through `field`, `calendar` until it does.
 * @param {string} id
 * @param {{ color: string, box: Record<string, unknown>, field?: string, [k: string]: unknown }} o
 */
export const glyph = (id, { color, box, field = "icon", ...rest }) => ({
  id, type: "shape", shape: "icon", icon: "calendar", fill: true, start: 0, duration: 1000, rotation: 0, opacity: 1, color, box, bind: { icon: field }, ...rest,
});

/** @param {string} id @param {string} color */
export const background = (id, color) => ({ id, type: "color-bg", start: 0, duration: 1000, color });

/**
 * A photo over the whole canvas, bound to `field`: the data's photo when it
 * has one, else `fallback`.
 * @param {string} id
 * @param {string} fallback
 * @param {string} field
 */
export const photo = (id, fallback, field) => ({
  id, type: "image", start: 0, duration: 1000, src: fallback, fit: "cover", rotation: 0, opacity: 1,
  box: { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" }, bind: { src: field },
});

/**
 * @param {Record<string, unknown>} meta
 * @param {Array<Record<string, unknown>>} layers
 * @param {Record<string, unknown>} [extra]
 */
export const page = (meta, layers, extra = {}) => ({ format: FORMAT, meta: { ...meta }, layers, ...extra });

/**
 * A built-in template as the document it mirrors: the manifest, then each
 * output's project and its pages, a carousel's as `pages.json` and an image's
 * as `timeline.json`.
 * @param {{ id: string, kind: string, name: string, description: string, tags?: string[], outputs: Record<string, { label: string, kind: "carousel" | "image", pages: Array<Record<string, unknown>> }> }} t
 * @returns {TemplateModule}
 */
export const templateModule = ({ id, kind, name, description, tags = [], outputs }) => ({
  manifest: { id, kind, name, description, tags },
  files: Object.fromEntries(Object.entries(outputs).flatMap(([output, spec]) => [
    [`${output}/project.json`, { name: `${name} (${spec.label})`, kind: spec.kind }],
    spec.kind === "carousel" ? [`${output}/pages.json`, spec.pages] : [`${output}/timeline.json`, spec.pages[0]],
  ])),
});
