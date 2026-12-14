/** @import { Clip, Timeline, ClipAsset, AnimationOverrides } from "../types.ts" */
import { drawImagePan } from "./image.js";
import { drawGif } from "./gif.js";
import { drawLottie } from "./lottie.js";
import { drawTextOverlay } from "./text.js";
import { drawCaptions, CAPTION_PRESETS } from "./captions.js";
import { drawColorBg } from "./color-bg.js";
import { drawVideoClip } from "./video.js";
import { drawSolid, preloadSolidIcon } from "./solid.js";
import { drawNestedScene } from "./scene.js";
import { drawEditorUI, EDITOR_UI_ICONS } from "./editor-ui.js";
import { composeOverrides } from "../animations/compose.js";
import { composeFilterString } from "../filters/compose.js";
import { applyEffects } from "../render/gl.js";
import { getClipCenter } from "./bbox.js";
import { forEachClipDeep } from "./deep-walk.js";

/**
 * @typedef {object} ClipFieldSchema
 * @property {string} key
 * @property {string} label
 * @property {"text"|"longtext"|"number"|"color"|"file"|"select"|"point"|"gradient"|"pan"|"boolean"|"icon"|"font"|"weight"} type
 * @property {string} [accept]
 * @property {string} [help]
 * @property {Array<{value: string | number, label: string}>} [options]
 * @property {number} [min]
 * @property {number} [max]
 * @property {number} [step]
 *
 * @typedef {object} ClipTypeDef
 * @property {string} id
 * @property {string} label
 * @property {string} icon
 * @property {(ctx: CanvasRenderingContext2D, clip: any, localT: number, meta: any, assets: Map<string, any>, overrides: any) => void} render
 * @property {() => object} defaults
 * @property {ClipFieldSchema[]} fields
 */

/**
 * Synthesize an `animations[]` from a clip's flat animation fields so the
 * renderer has a single code path. In-memory only: does not mutate the clip
 * stored on disk.
 *
 * @param {any} clip
 * @returns {any}
 */
export const shimClipAnimations = (clip) => {
  if (clip.animations) return clip;
  const animations = [];
  if (clip.type === "text") {
    if (clip.fadeIn > 0)
      animations.push({ presetId: "fade-in", range: "in", params: { duration: clip.fadeIn, easing: "easeOut" } });
    if (clip.fadeOut > 0)
      animations.push({ presetId: "fade-out", range: "out", params: { duration: clip.fadeOut, easing: "easeIn" } });
  }
  if (animations.length === 0) return clip;
  return { ...clip, animations };
};

const COMMON_FIELDS = [
  { key: "start", label: "Start (ms)", type: /** @type {const} */("number"), min: 0, step: 100 },
  { key: "duration", label: "Duration (ms)", type: /** @type {const} */("number"), min: 100, step: 100 },
];

/** @type {Record<string, ClipTypeDef>} */
export const CLIP_TYPES = {
  "color-bg": {
    id: "color-bg",
    label: "Background",
    icon: "square",
    render: (ctx, clip, localT, meta, assets, overrides) => drawColorBg(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({ type: "color-bg", start: 0, duration: 5000, color: "#0a0a0a" }),
    fields: [
      ...COMMON_FIELDS,
      { key: "color", label: "Color", type: "color", help: "Used if no gradient." },
      { key: "gradient", label: "Gradient", type: "gradient", help: "Overrides color when set." },
    ],
  },
  "video": {
    id: "video",
    label: "Video clip",
    icon: "film",
    render: (ctx, clip, localT, meta, assets, overrides) => drawVideoClip(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({
      type: "video", start: 0, duration: 5000, src: "",
      in: 0, out: 5000, scale: 1, rotation: 0, opacity: 1, mirror: false,
      box: { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" },
      loopMode: "forward", speed: 1,
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "src", label: "Video file", type: "file", accept: "video/*" },
      { key: "loopMode", label: "Loop", type: "select", options: [
        { value: "forward",   label: "Forward" },
        { value: "boomerang", label: "Boomerang (ping-pong)" },
      ], help: "Boomerang plays the clip forward then in reverse for a seamless loop." },
      { key: "speed", label: "Speed", type: "select", options: [
        { value: 0.25, label: "0.25x (very slow)" },
        { value: 0.5,  label: "0.5x (slow)" },
        { value: 0.75, label: "0.75x" },
        { value: 1,    label: "1x (normal)" },
        { value: 1.5,  label: "1.5x" },
      ], help: "Playback pace. Lower = slower, smoother motion (good for boomerang backgrounds)." },
      { key: "in", label: "Source in (ms)", type: "number", min: 0, step: 100 },
      { key: "out", label: "Source out (ms)", type: "number", min: 0, step: 100 },
      { key: "fit", label: "Fit", type: "select", options: [
        { value: "cover",    label: "Cover (fill)" },
        { value: "contain",  label: "Contain (letterbox)" },
        { value: "blur-pad", label: "Blur pad (blurred fill)" },
      ], help: "How the video fills the frame" },
      { key: "blurPadRadius", label: "Blur radius (px)", type: "number", min: 0, max: 80, step: 2, help: "Blur-pad only." },
      { key: "scale", label: "Scale", type: "number", min: 0.1, max: 5, step: 0.05 },
      { key: "mirror", label: "Mirror", type: "boolean", help: "Flip horizontally" },
      { key: "transitionInType", label: "Transition in", type: "select", options: [
        { value: "",            label: "-" },
        { value: "crossfade",   label: "Crossfade" },
        { value: "dip-to-black", label: "Dip to black" },
        { value: "horizontal-close", label: "Horizontal close" },
        { value: "cut",         label: "Cut" },
      ], help: "How this clip enters" },
      { key: "transitionInDuration", label: "Transition in (ms)", type: "number", min: 0, step: 50 },
      { key: "transitionOutType", label: "Transition out", type: "select", options: [
        { value: "",            label: "-" },
        { value: "crossfade",   label: "Crossfade" },
        { value: "dip-to-black", label: "Dip to black" },
        { value: "horizontal-close", label: "Horizontal close" },
        { value: "cut",         label: "Cut" },
      ], help: "How this clip exits" },
      { key: "transitionOutDuration", label: "Transition out (ms)", type: "number", min: 0, step: 50 },
    ],
  },

  "shape": {
    id: "shape",
    label: "Shape / Solid",
    icon: "square",
    render: (ctx, clip, localT, meta, assets, overrides) => drawSolid(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({
      type: "shape", shape: "rect", start: 0, duration: 3000,
      box: { x: 0.5, y: 0.5, w: 0.37, h: 0.37, anchor: "center" },
      rotation: 0, opacity: 1,
      color: "token:color.accent|#FABD2F", cornerRadius: 0,
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "shape", label: "Shape", type: "select", options: [
        { value: "rect", label: "Rectangle" },
        { value: "ellipse", label: "Ellipse" },
        { value: "polygon", label: "Polygon" },
        { value: "icon", label: "Icon (Lucide)" },
        { value: "svg-path", label: "Custom SVG path" },
      ]},
      { key: "color", label: "Color", type: "color" },
      { key: "cornerRadius", label: "Corner radius (px)", type: "number", min: 0, step: 4, help: "Rect only." },
      { key: "sides", label: "Sides", type: "number", min: 3, max: 12, step: 1, help: "Polygon only." },
      { key: "icon", label: "Icon", type: "icon", help: "Lucide icon name (e.g. star, heart, zap)." },
      { key: "fill", label: "Fill icon", type: "select", options: [
        { value: "", label: "Stroke" },
        { value: "true", label: "Fill" },
      ], help: "Icon only." },
      { key: "strokeWidth", label: "Stroke width", type: "number", min: 0.5, max: 8, step: 0.5, help: "Icon only." },
      { key: "d", label: "SVG path (d)", type: "longtext", help: "Raw SVG path commands." },
      { key: "borderColor", label: "Border color", type: "color" },
      { key: "borderWidth", label: "Border width (px)", type: "number", min: 0, step: 1 },
      { key: "shadowColor", label: "Shadow color", type: "color", help: "e.g. rgba(0,0,0,0.35). Set Shadow blur > 0 to enable." },
      { key: "shadowBlur", label: "Shadow blur (px)", type: "number", min: 0, step: 2 },
      { key: "shadowOffsetX", label: "Shadow offset X (px)", type: "number", step: 1, help: "Negative = left." },
      { key: "shadowOffsetY", label: "Shadow offset Y (px)", type: "number", step: 1 },
    ],
  },
  "image": {
    id: "image",
    label: "Image (Ken-Burns)",
    icon: "image",
    render: (ctx, clip, localT, meta, assets, overrides) => drawImagePan(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({
      type: "image", start: 0, duration: 4000, src: "",
      panFrom: { scale: 1, x: 0, y: 0 },
      panTo: { scale: 1.1, x: 0, y: 0 },
      box: { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" },
      rotation: 0, opacity: 1, mirror: false,
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "src", label: "Image", type: "file", accept: "image/*" },
      { key: "fit", label: "Fit", type: "select", options: [
        { value: "cover",   label: "Cover (fill)" },
        { value: "contain", label: "Contain (fit in box)" },
      ], help: "Contain keeps logos/graphics un-cropped." },
      { key: "panFrom", label: "Pan from", type: "pan" },
      { key: "panTo", label: "Pan to", type: "pan" },
      { key: "cornerRadius", label: "Corner radius (px)", type: "number", min: 0, step: 4, help: "Covering images only; half the side makes a circle." },
      { key: "mirror", label: "Mirror", type: "boolean", help: "Flip horizontally" },
      { key: "transitionInType", label: "Transition in", type: "select", options: [
        { value: "",            label: "-" },
        { value: "crossfade",   label: "Crossfade" },
        { value: "dip-to-black", label: "Dip to black" },
        { value: "horizontal-close", label: "Horizontal close" },
        { value: "cut",         label: "Cut" },
      ], help: "How this clip enters" },
      { key: "transitionInDuration", label: "Transition in (ms)", type: "number", min: 0, step: 50 },
      { key: "transitionOutType", label: "Transition out", type: "select", options: [
        { value: "",            label: "-" },
        { value: "crossfade",   label: "Crossfade" },
        { value: "dip-to-black", label: "Dip to black" },
        { value: "horizontal-close", label: "Horizontal close" },
        { value: "cut",         label: "Cut" },
      ], help: "How this clip exits" },
      { key: "transitionOutDuration", label: "Transition out (ms)", type: "number", min: 0, step: 50 },
    ],
  },
  "gif": {
    id: "gif",
    label: "GIF / Sticker",
    icon: "sticker",
    render: (ctx, clip, localT, meta, assets, overrides) => drawGif(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({
      type: "gif", start: 0, duration: 4000, src: "",
      scale: 1, rotation: 0, opacity: 1,
      fit: "contain", box: { x: 0.5, y: 0.5, w: 0.4, h: 0.4, anchor: "center" }, mirror: false,
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "src", label: "GIF", type: "file", accept: "image/gif" },
      { key: "fit", label: "Fit", type: "select", options: [
        { value: "contain", label: "Contain (fit in box)" },
        { value: "cover",   label: "Cover (fill box, crop)" },
      ], help: "Cover crops the GIF to the box window." },
      { key: "scale", label: "Scale", type: "number", min: 0.1, max: 5, step: 0.05 },
      { key: "mirror", label: "Mirror", type: "boolean", help: "Flip horizontally" },
      { key: "transitionInType", label: "Transition in", type: "select", options: [
        { value: "",            label: "\u2014" },
        { value: "crossfade",   label: "Crossfade" },
        { value: "dip-to-black", label: "Dip to black" },
        { value: "horizontal-close", label: "Horizontal close" },
        { value: "cut",         label: "Cut" },
      ], help: "How this clip enters" },
      { key: "transitionInDuration", label: "Transition in (ms)", type: "number", min: 0, step: 50 },
      { key: "transitionOutType", label: "Transition out", type: "select", options: [
        { value: "",            label: "\u2014" },
        { value: "crossfade",   label: "Crossfade" },
        { value: "dip-to-black", label: "Dip to black" },
        { value: "horizontal-close", label: "Horizontal close" },
        { value: "cut",         label: "Cut" },
      ], help: "How this clip exits" },
      { key: "transitionOutDuration", label: "Transition out (ms)", type: "number", min: 0, step: 50 },
    ],
  },
  "lottie": {
    id: "lottie",
    label: "Lottie",
    icon: "sparkles",
    render: (ctx, clip, localT, meta, assets, overrides) => drawLottie(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({
      type: "lottie", start: 0, duration: 4000, src: "",
      box: { x: 0.5, y: 0.5, w: 0.5, h: 0.5, anchor: "center" }, fit: "contain",
      scale: 1, loop: true, mirror: false, opacity: 1,
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "src", label: "Lottie JSON", type: "file", accept: ".json,application/json" },
      { key: "fit", label: "Fit", type: "select", options: [
        { value: "contain", label: "Contain (fit in box)" },
        { value: "cover", label: "Cover (fill box)" },
      ]},
      { key: "scale", label: "Scale", type: "number", min: 0.1, max: 5, step: 0.05 },
      { key: "loop", label: "Loop", type: "boolean", help: "Loop across the clip duration." },
      { key: "mirror", label: "Mirror", type: "boolean", help: "Flip horizontally" },
    ],
  },
  "audio": {
    id: "audio",
    label: "Audio segment",
    icon: "audio-lines",
    render: () => {},
    defaults: () => ({
      type: "audio", start: 0, src: "",
      in: 0, out: 5000, gain: 1, fadeIn: 0, fadeOut: 0,
    }),
    fields: [
      { key: "src", label: "Audio file", type: "file", accept: "audio/*" },
      { key: "start", label: "Start (ms)", type: "number", min: 0, step: 100 },
      { key: "in", label: "In (ms)", type: "number", min: 0, step: 100, help: "Offset into the source file." },
      { key: "out", label: "Out (ms)", type: "number", min: 0, step: 100, help: "Where in the source to stop." },
      { key: "gain", label: "Gain (0–1+)", type: "number", min: 0, max: 2, step: 0.05 },
      { key: "fadeIn", label: "Fade in (ms)", type: "number", min: 0, step: 100 },
      { key: "fadeOut", label: "Fade out (ms)", type: "number", min: 0, step: 100 },
    ],
  },
  "group": {
    id: "group",
    label: "Group",
    icon: "folder",
    render: () => {},
    defaults: () => ({ type: "group", name: "Group", collapsed: false }),
    fields: [
      { key: "name", label: "Name", type: "text" },
    ],
  },
  "scene": {
    id: "scene",
    label: "Nested scene",
    icon: "picture-in-picture-2",
    render: (ctx, clip, localT, meta, assets) => drawNestedScene(ctx, clip, localT, meta, assets),
    defaults: () => ({
      type: "scene", start: 0, duration: 5000,
      box: { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" }, fit: "cover",
      scene: { meta: { width: 1080, height: 1080, duration: 5000 }, layers: [] },
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "fit", label: "Fit", type: "select", options: [
        { value: "cover", label: "Cover" },
        { value: "contain", label: "Contain" },
      ]},
    ],
  },
  "editor-ui": {
    id: "editor-ui",
    label: "Editor mockup",
    icon: "clapperboard",
    render: (ctx, clip, localT, meta, assets) => drawEditorUI(ctx, clip, localT, meta, assets),
    defaults: () => ({
      type: "editor-ui", start: 0, duration: 12000,
      accent: "#8b5cf6",
      scene: { meta: { width: 1080, height: 1080, duration: 12000 }, layers: [] },
    }),
    fields: [
      { key: "accent", label: "Accent color", type: "color" },
    ],
  },
  "text": {
    id: "text",
    label: "Text overlay",
    icon: "type",
    render: (ctx, clip, localT, meta, assets, overrides) => drawTextOverlay(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({
      type: "text", start: 0, duration: 3000,
      text: "New text", box: { x: 0.5, y: 0.5, anchor: "center" },
      fontFamily: "token:font.body|Manrope", fontWeight: 700, fontSize: 64,
      color: "#ffffff",
      align: "center", fadeIn: 300, fadeOut: 300,
      rotation: 0, opacity: 1,
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "text", label: "Text", type: "longtext" },
      { key: "fontFamily", label: "Font", type: "font" },
      { key: "fontWeight", label: "Weight", type: "weight" },
      { key: "fontSize", label: "Size (px)", type: "number", min: 8, step: 1 },
      { key: "box.w", label: "Max width (0–1)", type: "number", min: 0, max: 1, step: 0.01, help: "Auto-wraps to multiple lines. Empty disables. Fraction of the canvas width." },
      { key: "autoFit.maxLines", label: "Fit to lines", type: "number", min: 0, step: 1, help: "Shrink the text until it fits this many lines, then cut the rest with an ellipsis. Needs a max width. 0 or empty turns it off." },
      { key: "autoFit.minSize", label: "Smallest size (px)", type: "number", min: 8, step: 1, help: "How far Fit to lines may shrink the text." },
      { key: "textTransform", label: "Case", type: "select", options: [
        { value: "none", label: "As typed" },
        { value: "uppercase", label: "UPPERCASE" },
        { value: "lowercase", label: "lowercase" },
      ]},
      { key: "letterSpacing", label: "Letter spacing (px)", type: "number", min: -5, max: 30, step: 0.5 },
      { key: "color", label: "Color", type: "color" },
      { key: "bgColor", label: "Pill background", type: "color", help: "Rounded box behind the text (IG-caption style). Empty = none." },
      { key: "bgPadding", label: "Pill padding (px)", type: "number", min: 0, step: 2 },
      { key: "bgRadius", label: "Pill radius (px)", type: "number", min: 0, step: 2 },
      { key: "strokeColor", label: "Outline color", type: "color", help: "Set Outline width > 0 to enable." },
      { key: "strokeWidth", label: "Outline width (px)", type: "number", min: 0, step: 1 },
      { key: "align", label: "Align", type: "select", options: [
        { value: "left", label: "Left" },
        { value: "center", label: "Center" },
        { value: "right", label: "Right" },
      ]},
      { key: "fadeIn", label: "Fade in (ms)", type: "number", min: 0, step: 100 },
      { key: "fadeOut", label: "Fade out (ms)", type: "number", min: 0, step: 100 },
    ],
  },

  "captions": {
    id: "captions",
    label: "Captions",
    icon: "captions",
    render: (ctx, clip, localT, meta, assets, overrides) => drawCaptions(ctx, clip, localT, meta, assets, overrides),
    defaults: () => ({
      type: "captions", start: 0, duration: 5000,
      pages: [],
      box: { x: 0.5, y: 0.78, w: 0.86, anchor: "center" },
      preset: "bold-karaoke",
      ...CAPTION_PRESETS["bold-karaoke"].style,
    }),
    fields: [
      ...COMMON_FIELDS,
      { key: "preset", label: "Style preset", type: "select", options: Object.entries(CAPTION_PRESETS).map(([value, p]) => ({ value, label: p.label })), help: "Picking a preset re-applies its font, colors and animation." },
      { key: "animationStyle", label: "Word animation", type: "select", options: [
        { value: "karaoke", label: "Karaoke highlight" },
        { value: "pop-in", label: "Word pop-in" },
        { value: "typewriter", label: "Typewriter" },
        { value: "highlight-only", label: "Highlight only" },
      ]},
      { key: "box.w", label: "Max width (0–1)", type: "number", min: 0, max: 1, step: 0.01 },
      { key: "fontFamily", label: "Font", type: "font" },
      { key: "fontWeight", label: "Weight", type: "weight" },
      { key: "fontSize", label: "Size (px)", type: "number", min: 8, step: 1 },
      { key: "color", label: "Text color", type: "color" },
      { key: "highlightColor", label: "Highlight color", type: "color" },
      { key: "bgColor", label: "Background pill", type: "color", help: "Empty = none." },
      { key: "strokeColor", label: "Outline color", type: "color" },
      { key: "strokeWidth", label: "Outline width (px)", type: "number", min: 0, step: 1 },
    ],
  },
};

export const CLIP_TYPE_LIST = Object.values(CLIP_TYPES);

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {import("../types.ts").Timeline} timeline
 * @param {number} t
 * @param {Map<string, any>} assets
 */
export const renderFrame = (ctx, timeline, t, assets) => {
  const { meta, layers } = timeline;
  const sceneFilter = composeFilterString(/** @type {{ filters?: Array<{ id: string, params?: Record<string, number> }> }} */ ({ filters: timeline.filters }));
  const effects = /** @type {Array<{ id: string, params?: Record<string, number> }>} */ (timeline.effects || []);
  const needsCompose = sceneFilter || effects.length > 0;
  const target = needsCompose ? offscreenFor(meta) : ctx;
  target.save();
  target.fillStyle = meta.background || "#000";
  target.fillRect(0, 0, meta.width, meta.height);
  target.restore();

  drawLayers(target, layers, meta, t, assets);

  if (needsCompose) {
    let src = /** @type {HTMLCanvasElement} */ (target.canvas);
    if (effects.length) src = /** @type {HTMLCanvasElement} */ (applyEffects(src, effects, meta, t));
    ctx.save();
    ctx.clearRect(0, 0, meta.width, meta.height);
    if (sceneFilter) ctx.filter = sceneFilter;
    ctx.drawImage(src, 0, 0);
    ctx.restore();
  }
};

/** @type {HTMLCanvasElement | null} */
let _sceneCanvas = null;
/** @param {import("../types.ts").TimelineMeta} meta */
const offscreenFor = (meta) => {
  if (!_sceneCanvas) _sceneCanvas = document.createElement("canvas");
  if (_sceneCanvas.width !== meta.width) _sceneCanvas.width = meta.width;
  if (_sceneCanvas.height !== meta.height) _sceneCanvas.height = meta.height;
  const ctx = /** @type {CanvasRenderingContext2D} */ (_sceneCanvas.getContext("2d"));
  ctx.clearRect(0, 0, meta.width, meta.height);
  return ctx;
};

const CANVAS_BLENDS = new Set([
  "source-over", "multiply", "screen", "overlay", "darken", "lighten",
  "color-dodge", "color-burn", "hard-light", "soft-light", "difference",
  "exclusion", "hue", "saturation", "color", "luminosity",
]);
/**
 * @param {string} [b]
 * @returns {GlobalCompositeOperation | null}
 */
const normalizeBlend = (b) => (!b || b === "normal") ? null : (CANVAS_BLENDS.has(b) ? /** @type {GlobalCompositeOperation} */ (b) : null);

/** @type {HTMLCanvasElement | null} */
let _matteA = null;
/** @type {HTMLCanvasElement | null} */
let _matteB = null;
/**
 * @param {"A" | "B"} which
 * @param {import("../types.ts").TimelineMeta} meta
 */
const matteCanvas = (which, meta) => {
  if (which === "A") _matteA = _matteA || document.createElement("canvas");
  if (which === "B") _matteB = _matteB || document.createElement("canvas");
  const c = /** @type {HTMLCanvasElement} */ (which === "A" ? _matteA : _matteB);
  if (c.width !== meta.width) c.width = meta.width;
  if (c.height !== meta.height) c.height = meta.height;
  const cx = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d"));
  cx.setTransform(1, 0, 0, 1, 0, 0);
  cx.globalCompositeOperation = "source-over";
  cx.globalAlpha = 1;
  cx.filter = "none";
  cx.clearRect(0, 0, meta.width, meta.height);
  return { canvas: c, cx };
};

/**
 * @param {CanvasRenderingContext2D} cx
 * @param {import("../types.ts").TimelineMeta} meta
 */
const lumaToAlpha = (cx, meta) => {
  const img = cx.getImageData(0, 0, meta.width, meta.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4)
    d[i + 3] = Math.round((0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) * (d[i + 3] / 255));
  cx.putImageData(img, 0, 0);
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {ClipTypeDef} def
 * @param {Clip} clip
 * @param {number} localT
 * @param {import("../types.ts").TimelineMeta} meta
 * @param {Map<string, ClipAsset>} assets
 * @param {AnimationOverrides} overrides
 * @param {Clip | null} sourceClip
 * @param {number} t
 */
const drawCompositedClip = (ctx, def, clip, localT, meta, assets, overrides, sourceClip, t) => {
  const a = matteCanvas("A", meta);
  def.render(a.cx, clip, localT, meta, assets, overrides);

  if (sourceClip) {
    const sdef = CLIP_TYPES[sourceClip.type];
    if (sdef) {
      const mask = /** @type {{ type: "alpha" | "luma", source: string, invert?: boolean }} */ (clip.mask);
      const b = matteCanvas("B", meta);
      const sClip = shimClipAnimations(sourceClip);
      const sLocalT = t - (sClip.start || 0);
      sdef.render(b.cx, sClip, sLocalT, meta, assets, composeOverrides(sClip, sLocalT));
      if (mask.type === "luma") lumaToAlpha(b.cx, meta);
      a.cx.globalCompositeOperation = mask.invert ? "destination-out" : "destination-in";
      a.cx.drawImage(b.canvas, 0, 0);
      a.cx.globalCompositeOperation = "source-over";
    }
  }
  let out = /** @type {HTMLCanvasElement | OffscreenCanvas} */ (a.canvas);
  if (clip.effects?.length) out = applyEffects(out, /** @type {Array<{ id: string, params?: Record<string, number> }>} */ (clip.effects), meta, t);
  ctx.drawImage(out, 0, 0);
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {import("../types.ts").Layer[]} layers
 * @param {import("../types.ts").TimelineMeta} meta
 * @param {number} t
 * @param {Map<string, ClipAsset>} assets
 */
export const drawLayers = (ctx, layers, meta, t, assets) => {
  const hiddenGroupIds = new Set();
  const byId = new Map();
  for (const l of (layers || [])) {
    if (l.id) byId.set(l.id, l);
    if (l.type === "group" && l.hidden) hiddenGroupIds.add(l.id);
  }
  for (const rawClip of (layers || [])) {
    if (rawClip.type === "group") continue;
    if (rawClip.hidden) continue;
    if (rawClip.parentId && hiddenGroupIds.has(rawClip.parentId)) continue;
    if (rawClip.type === "audio") continue;
    if (t < rawClip.start || t >= rawClip.start + rawClip.duration) continue;
    const def = CLIP_TYPES[rawClip.type];
    if (!def) continue;
    const clip = shimClipAnimations(rawClip);
    const localT = t - clip.start;
    const overrides = composeOverrides(clip, localT);
    if ((overrides.opacity ?? 1) <= 0) continue;
    const clipOpacity = clip.opacity != null ? clip.opacity : 1;
    if (clipOpacity <= 0) continue;
    const rotation = (clip.rotation || 0) + (overrides.rotation || 0);
    ctx.save();
    try {
      if (clipOpacity !== 1) ctx.globalAlpha *= clipOpacity;
      if (rotation && clip.type !== "color-bg") {
        const c = getClipCenter(clip, meta);
        ctx.translate(c.x, c.y);
        ctx.rotate(rotation * Math.PI / 180);
        ctx.translate(-c.x, -c.y);
      }
      if (clip.type !== "color-bg") {
        const filterString = composeFilterString(clip);
        if (filterString) ctx.filter = filterString;
      }
      const ci = overrides.clipInset;
      if (ci) {
        const l = (ci.left || 0) * meta.width, r = (ci.right || 0) * meta.width;
        const tp = (ci.top || 0) * meta.height, b = (ci.bottom || 0) * meta.height;
        const cw = meta.width - l - r, ch = meta.height - tp - b;
        if (cw <= 0 || ch <= 0) continue;
        ctx.beginPath();
        ctx.rect(l, tp, cw, ch);
        ctx.clip();
      }
      const blend = normalizeBlend(clip.blend);
      if (blend) ctx.globalCompositeOperation = blend;
      const maskSource = clip.mask?.source && byId.get(clip.mask.source);
      const hasMask = clip.mask && maskSource && maskSource.id !== clip.id;
      if (hasMask || clip.effects?.length)
        drawCompositedClip(ctx, def, clip, localT, meta, assets, overrides, hasMask ? maskSource : null, t);
      else
        def.render(ctx, clip, localT, meta, assets, overrides);
    } finally { ctx.restore(); }
  }
};

/**
 * Image (image) sources only.
 * @param {import("../types.ts").Timeline} timeline
 * @returns {string[]}
 */
export const listAssetSources = (timeline) => {
  const set = new Set();
  for (const clip of (timeline.layers || []))
    if (clip.type === "image" && /** @type {any} */ (clip).src)
      set.add(/** @type {any} */ (clip).src);
  return [...set];
};

/**
 * Distinct srcs of all gif clips in the timeline.
 *
 * @param {Timeline} timeline
 * @returns {string[]}
 */
export const listGifSources = (timeline) => {
  const set = new Set();
  for (const clip of (timeline.layers || []))
    if (clip.type === "gif" && /** @type {any} */ (clip).src)
      set.add(/** @type {any} */ (clip).src);
  return [...set];
};

/**
 * Distinct srcs of all lottie clips in the timeline.
 * @param {import("../types.ts").Timeline} timeline
 * @returns {string[]}
 */
export const listLottieSources = (timeline) => {
  const set = new Set();
  for (const clip of (timeline.layers || []))
    if (clip.type === "lottie" && /** @type {any} */ (clip).src)
      set.add(/** @type {any} */ (clip).src);
  return [...set];
};

/**
 * Pre-load lucide icon paths for any solid clip with shape=icon.
 * Returns a promise that resolves once all icons are fetched and parsed.
 * @param {import("../types.ts").Timeline} timeline
 */
export const preloadSolidIcons = (timeline) => {
  const names = new Set();
  let hasEditorUi = false;
  forEachClipDeep(timeline, (clip) => {
    if (clip.type === "shape" && clip.shape === "icon" && clip.icon)
      names.add(/** @type {any} */ (clip).icon);
    if (clip.type === "editor-ui") hasEditorUi = true;
  });
  if (hasEditorUi) for (const n of EDITOR_UI_ICONS) names.add(n);
  return Promise.all([...names].map((n) => preloadSolidIcon(n)));
};

/**
 * Video clips with their in/out window. Used by the render pipeline to
 * pre-decode the needed source-frame range per video.
 * @param {import("../types.ts").Timeline} timeline
 * @returns {Array<{ id: string, src: string, in: number, out: number, start: number, duration: number, loopMode?: string, speed?: number }>}
 */
export const listVideoClips = (timeline) => {
  const out = /** @type {Array<{ id: string, src: string, in: number, out: number, start: number, duration: number, loopMode?: string, speed?: number }>} */ ([]);
  forEachClipDeep(timeline, (clip, parent) => {
    if (clip.type !== "video") return;
    const c = /** @type {any} */ (clip);
    if (!c.src) return;
    const offset = parent ? (parent.start || 0) : 0;
    out.push({
      id: clip.id,
      src: c.src,
      in: c.in || 0,
      out: c.out || (c.in || 0) + clip.duration,
      start: offset + (clip.start || 0),
      duration: clip.duration || 0,
      loopMode: c.loopMode,
      speed: c.speed,
    });
  });
  return out;
};
