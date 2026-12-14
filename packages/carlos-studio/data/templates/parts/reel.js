/**
 * Building blocks for the studio's built-in reels: the fading text they
 * all use, a dark overlay, the audio bed, a chain of background clips, and
 * the poster drawn for previews.
 */
import { backdropPhoto, FULL, photoScrim, rect } from "./slide.js";

/** The pan and zoom each clip of a chain takes in turn. */
export const KEN_BURNS = [
  { fromScale: 1.0, toScale: 1.05, dx: -8, dy: -6 },
  { fromScale: 1.05, toScale: 1.0, dx: 8, dy: 6 },
  { fromScale: 1.0, toScale: 1.06, dx: 0, dy: -10 },
  { fromScale: 1.06, toScale: 1.0, dx: -6, dy: 8 },
  { fromScale: 1.0, toScale: 1.04, dx: 10, dy: -4 },
];

/** The placeholder colors a chain's empty slots take in turn. */
export const SLOT_COLORS = ["#dc2626", "#7c3aed", "#0ea5e9", "#0d9488", "#ea580c", "#16a34a", "#db2777", "#475569", "#9333ea", "#0891b2", "#a16207", "#64748b"];

/**
 * Big bold text that fades in and out, the hook overlay of every reel.
 * @param {string} id
 * @param {string} value
 * @param {{ start?: number, duration: number, x?: number, y?: number, w?: number, fontFamily?: string, fontWeight?: number, fontSize?: number, color?: string, strokeWidth?: number, inMs?: number, outMs?: number, [key: string]: unknown }} opts
 */
export const fadeText = (id, value, { start = 0, duration, x = 0.5, y = 0.36, w = 0.82, fontFamily = "Manrope", fontWeight = 800, fontSize = 78, color = "#ffffff", strokeWidth = 14, inMs = 400, outMs = 400, ...props }) => ({
  id, type: "text", start, duration, text: value,
  fontFamily, fontWeight, fontSize, color, strokeColor: "#000000", strokeWidth,
  align: "center", rotation: 0, opacity: 1,
  box: w ? { x, y, w, anchor: "center" } : { x, y, anchor: "center" },
  animations: [
    ...(inMs > 0 ? [{ presetId: "fade-in", range: "in", params: { duration: inMs } }] : []),
    ...(outMs > 0 ? [{ presetId: "fade-out", range: "out", params: { duration: outMs } }] : []),
  ],
  ...props,
});

/**
 * A black wash over the footage so text reads.
 * @param {string} id
 * @param {number} duration
 * @param {number} [opacity]
 * @param {Record<string, unknown>} [props]
 */
export const darkOverlay = (id, duration, opacity = 0.35, props = {}) => ({
  id, type: "shape", shape: "rect", start: 0, duration, box: FULL, color: "#000000", cornerRadius: 0, rotation: 0, opacity, ...props,
});

/**
 * The music bed, bound to `audioSrc`, over the whole reel.
 * @param {number} duration
 */
export const audioBed = (duration) => ({
  id: "music", type: "audio", showIf: "audioSrc", src: "", bind: { src: "audioSrc" }, start: 0, in: 0, out: duration, gain: 0.7, fadeIn: 400, fadeOut: 800,
});

/**
 * A chain of background clips, one per library clip, cut from one span and
 * handed over with a transition; a clip with no video draws its color.
 * @param {{ start: number, duration: number, transition: Record<string, unknown>, bind?: Record<string, unknown>, [key: string]: unknown }} spec
 */
export const clipChain = ({ start, duration, transition, bind = {}, ...props }) => ({
  id: "clip", type: "video", start, duration, in: 0, out: duration,
  box: FULL, src: "", scale: 1, rotation: 0, opacity: 1, mirror: true,
  placeholder: { color: SLOT_COLORS[0] },
  animations: [{ presetId: "ken-burns", range: "ambient", params: { ...KEN_BURNS[0], easing: "easeInOut" } }],
  transitionIn: transition, transitionOut: transition,
  repeat: { over: "slots", as: "clip", time: "split" },
  bind: { src: "clip.src", ...bind },
  cycle: {
    "placeholder.color": SLOT_COLORS,
    "animations.0.params": KEN_BURNS.map((p) => ({ ...p, easing: "easeInOut" })),
  },
  ...props,
});

/**
 * A reel's poster: a stock photo, the copy over it and a play badge.
 * @param {Array<Record<string, unknown>>} copy the text over the photo
 * @param {{ dim?: number, playY?: number }} [opts]
 */
export const posterLayers = (copy, { dim = 0.18, playY = 0.66 } = {}) => [
  backdropPhoto("poster-photo", { bind: { src: "posterPhoto" } }),
  rect("poster-dim", FULL, { opacity: dim, color: "#000000", cornerRadius: 0 }),
  photoScrim("poster-scrim", 0.5),
  ...copy,
  { id: "play", type: "shape", shape: "icon", icon: "play", fill: "true", start: 0, duration: 1000, color: "token:color.accent|#e0a526", box: { x: 0.5, y: playY, w: 0.075, h: 0.075, anchor: "center" } },
];

/**
 * A text of the poster, as the preview scenes drew it.
 * @param {string} id
 * @param {string} value
 * @param {{ x: number, y: number, w: number, [key: string]: unknown }} props
 */
export const posterText = (id, value, { x, y, w, ...props }) => ({
  id, type: "text", start: 0, duration: 1000, text: value, fontFamily: "token:font.heading|Manrope", fontWeight: 800, fontSize: 92, color: "#ffffff", align: "center", box: { x, y, w, anchor: "center" }, ...props,
});
