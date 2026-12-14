/**
 * Building blocks for the studio's built-in slide documents: layers with the
 * keys the slide designs draw with, the backdrops they share, and the
 * module shape a built-in exports.
 */
import { CAROUSEL_PAGE_META } from "../../../lib/formats.js";

/** @import { TemplateModule, TemplateWhen } from "../../../types.ts" */

/** A box that fills the canvas. */
export const FULL = { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" };

/** A photo that does not move. */
export const STILL = { panFrom: { scale: 1, x: 0, y: 0 }, panTo: { scale: 1, x: 0, y: 0 } };

/** A text's shadow turned off, for the flat families. */
export const NO_SHADOW = { shadowColor: "rgba(0,0,0,0)", shadowBlur: 0, shadowOffsetY: 0 };

/**
 * A still text, centered on `x`/`y` and wrapped at `w` (0 for no wrap).
 * @param {string} id
 * @param {string} value
 * @param {{ x?: number, y?: number, w?: number, [key: string]: unknown }} [props]
 */
export const text = (id, value, { x = 0.5, y = 0.5, w = 0.86, ...props } = {}) => ({
  id, type: "text", start: 0, duration: 1000,
  fontFamily: "token:font.body|Manrope", fontWeight: 800, fontSize: 64,
  color: "#ffffff", strokeColor: "#000000", strokeWidth: 0,
  align: "center", rotation: 0, opacity: 1,
  box: w ? { x, y, anchor: "center", w } : { x, y, anchor: "center" },
  text: value,
  ...props,
});

/**
 * @param {string} id
 * @param {Record<string, unknown>} box
 * @param {Record<string, unknown>} [props]
 */
export const rect = (id, box, props = {}) => ({ id, type: "shape", shape: "rect", start: 0, duration: 1000, rotation: 0, opacity: 1, box, ...props });

/**
 * @param {string} id
 * @param {string} icon
 * @param {Record<string, unknown>} box
 * @param {Record<string, unknown>} [props]
 */
export const icon = (id, icon, box, props = {}) => ({ id, type: "shape", shape: "icon", start: 0, duration: 1000, fill: true, rotation: 0, opacity: 1, icon, box, ...props });

/**
 * @param {string} id
 * @param {Record<string, unknown>} box
 * @param {Record<string, unknown>} [props]
 */
export const image = (id, box, props = {}) => ({ id, type: "image", start: 0, duration: 1000, src: "", box, rotation: 0, opacity: 1, ...props });

/**
 * A backdrop layer: a flat color or a gradient.
 * @param {string} id
 * @param {Record<string, unknown>} props
 */
export const colorBg = (id, props) => ({ id, type: "color-bg", start: 0, duration: 1000, ...props });

/**
 * The bottom scrim over a photo: clear until `start`, near black at the foot.
 * @param {string} id
 * @param {number} start
 * @param {Record<string, unknown>} [props]
 */
export const photoScrim = (id, start, props = {}) => colorBg(id, {
  gradient: {
    angle: 180,
    stops: [
      { at: 0, color: "rgba(0,0,0,0)" },
      { at: Math.round(Math.max(0, start - 0.08) * 1e6) / 1e6, color: "rgba(0,0,0,0)" },
      { at: start, color: "rgba(0,0,0,0.35)" },
      { at: 1, color: "rgba(0,0,0,0.97)" },
    ],
  },
  rotation: 0, opacity: 1, ...props,
});

/**
 * The bottom scrim over a video: heavier and earlier than a photo's.
 * @param {string} id
 * @param {number} start
 * @param {Record<string, unknown>} [props]
 */
export const videoScrim = (id, start, props = {}) => colorBg(id, {
  gradient: {
    angle: 180,
    stops: [
      { at: 0, color: "rgba(0,0,0,0)" },
      { at: Math.round(Math.max(0, start - 0.08) * 1e6) / 1e6, color: "rgba(0,0,0,0.1)" },
      { at: start, color: "rgba(0,0,0,0.45)" },
      { at: 1, color: "rgba(0,0,0,0.97)" },
    ],
  },
  rotation: 0, opacity: 1, ...props,
});

/**
 * A full-bleed looping video, bound to `videoUri`.
 * @param {string} id
 * @param {Record<string, unknown>} [props]
 */
export const backdropVideo = (id, props = {}) => ({
  id, type: "video", start: 0, duration: 1000, src: "", bind: { src: "videoUri" },
  fit: "cover", box: FULL, in: 0, out: 1000,
  loopMode: "boomerang", speed: 0.5, scale: 1, rotation: 0, opacity: 1, mirror: false,
  ...props,
});

/**
 * A full-bleed photo with a slow push in, bound to `photoUri`.
 * @param {string} id
 * @param {Record<string, unknown>} [props]
 */
export const backdropPhoto = (id, props = {}) => ({
  id, type: "image", start: 0, duration: 1000, src: "", bind: { src: "photoUri" },
  fit: "cover", box: FULL,
  panFrom: { scale: 1.05, x: 0, y: 0 }, panTo: { scale: 1.1, x: 0, y: 0 },
  rotation: 0, opacity: 1,
  ...props,
});

/**
 * A small instant print: a white card and the photo window inside it, with a
 * thicker bottom border. `cx`/`cy` are where the card sits (normalized),
 * `w`/`h` its size in pixels; card and window turn together.
 * @param {string} id
 * @param {{ cx: number, cy: number, w: number, h: number, rotation?: number, photo?: Record<string, unknown>, card?: Record<string, unknown> }} spec
 */
export const miniPrint = (id, { cx, cy, w, h, rotation = 0, photo = {}, card = {} }) => {
  const inset = Math.round(w * 0.07);
  const bottom = Math.round(w * 0.2);
  const winCy = Math.round((cy - (bottom - inset) / 2 / 1440) * 1e6) / 1e6;
  return [
    rect(`${id}-card`, { x: cx, y: cy, w: w / 1080, h: h / 1440, anchor: "center" }, {
      cornerRadius: 0, color: "#ffffff", rotation,
      shadowColor: "rgba(0,0,0,0.38)", shadowBlur: 20, shadowOffsetX: -10, shadowOffsetY: 12,
      ...card,
    }),
    image(`${id}-photo`, { x: cx, y: winCy, w: (w - inset * 2) / 1080, h: (h - inset - bottom) / 1440, anchor: "center" }, {
      fit: "cover", pivotX: cx, pivotY: cy, ...STILL, rotation,
      placeholder: { color: "#9ca3af", label: " " },
      ...photo,
    }),
  ];
};

/**
 * A full-bleed copy of a photo, blurred and dimmed, behind a print.
 * @param {string} id
 * @param {{ scale: number, blur: number, brightness: number, [key: string]: unknown }} spec
 */
export const blurredPhoto = (id, { scale, blur, brightness, ...props }) => image(id, FULL, {
  panFrom: { scale, x: 0, y: 0 }, panTo: { scale, x: 0, y: 0 },
  placeholder: { color: "#1f2937", label: " " },
  filters: [{ id: "blur", params: { px: blur } }, { id: "brightness", params: { factor: brightness } }],
  ...props,
});

/**
 * The backdrop most dark designs share: a video, else a photo, each dimmed
 * and scrimmed, else a gradient (the data's own, else one darkened from the
 * accent), and with `flat` a flat color in place of the accent gradient.
 * @param {{ dim: number, scrim: number, videoScrim?: number, video?: boolean, customGradient?: boolean, angle?: number, dimFrom?: string }} spec
 */
export const darkBackdrop = ({ dim, scrim, videoScrim: vScrim = scrim, video = true, customGradient = false, angle = 165, dimFrom }) => {
  const photoOnly = video ? ["!videoUri", "photoUri"] : "photoUri";
  const media = video ? "videoUri||photoUri" : "photoUri";
  const gradient = { from: "#46350d", to: "#0a0a0a", angle };
  return [
    ...(video ? [backdropVideo("bg-video", { showIf: "videoUri" })] : []),
    backdropPhoto("bg-photo", { showIf: photoOnly }),
    rect("dim", FULL, { showIf: media, opacity: dim, color: "#000000", cornerRadius: 0, ...(dimFrom ? { bind: { opacity: dimFrom } } : {}) }),
    ...(video ? [videoScrim("scrim-video", vScrim, { showIf: "videoUri" })] : []),
    photoScrim("scrim-photo", scrim, { showIf: photoOnly }),
    ...(customGradient ? [colorBg("bg-gradient", {
      showIf: [`!${media}`, "gradient"], gradient,
      bind: { "gradient.from": "gradient.from", "gradient.to": "gradient.to", "gradient.angle": "gradient.angle" },
      rotation: 0, opacity: 1,
    })] : []),
    colorBg("bg", {
      showIf: customGradient ? [`!${media}`, "!gradient"] : `!${media}`, gradient,
      bind: { "gradient.from": "accent|darken:0.72" },
      rotation: 0, opacity: 1,
    }),
  ];
};

/** A page that turns into a three-second clip when it has a video. */
export const ANIMATED_WITH_VIDEO = /** @type {TemplateWhen[]} */ ([{ if: "videoUri", set: { fps: 30, duration: 3000, animated: true } }]);

/**
 * A built-in slide design: one `slide` output, an image of the slide size.
 * @param {{ id: string, role: "cover" | "item" | "cta", name: string, description: string, tags?: string[],
 *   defaults?: Record<string, unknown>, layers: Array<Record<string, unknown>>, when?: TemplateWhen[], bind?: Record<string, unknown> }} spec
 * @returns {TemplateModule}
 */
export const slideTemplate = ({ id, role, name, description, tags = [], defaults, layers, when, bind }) => ({
  manifest: { id, kind: `slide-${role}`, name, description, tags, ...(defaults ? { defaults } : {}) },
  files: {
    "slide/project.json": { name, kind: "image" },
    "slide/timeline.json": {
      format: "studio/0.1",
      meta: { ...CAROUSEL_PAGE_META, ...(when ? { when } : {}), ...(bind ? { bind } : {}) },
      layers,
    },
  },
});
