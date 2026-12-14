/**
 * The edits the inspector makes to one clip, as pure functions from the clip
 * to the patch `updateClip` applies: a field write with the rules some fields
 * carry (a caption preset spreads its style across its siblings, a text field
 * holding ==markup== becomes spans, a dotted key writes into a nested object),
 * the list operations over a clip's animations, filters and effects, and the
 * keyframe channel operations. The document applies them; this module can be
 * tested without it.
 */
import { CAPTION_PRESETS } from "../clips/captions.js";
import { hasMarkup, markupCapable, plainText, spansFromMarkup } from "../clips/span-markup.js";

/** @import { Layer, KeyframeEntry, KeyframePoint } from "../types.ts" */

export const KEYFRAME_PROPS = [
  { value: "opacity", label: "Opacity", def: 1, step: 0.05 },
  { value: "scale", label: "Scale", def: 1, step: 0.05 },
  { value: "dx", label: "X offset (px)", def: 0, step: 5 },
  { value: "dy", label: "Y offset (px)", def: 0, step: 5 },
  { value: "rotation", label: "Rotation (°)", def: 0, step: 5 },
  { value: "textReveal", label: "Text reveal", def: 1, step: 0.05 },
];

const DEFAULT_ACCENT = "#FABD2F";

/** @param {Record<string, unknown> | null | undefined} obj @param {string} path @param {unknown} value @returns {Record<string, unknown>} */
export const setPath = (obj, path, value) => {
  if (!path.includes(".")) return { ...obj, [path]: value };
  const [head, ...rest] = path.split(".");
  return { ...obj, [head]: setPath(/** @type {Record<string, unknown>} */ (obj?.[head]) || {}, rest.join("."), value) };
};

/** @param {Record<string, unknown> | null | undefined} obj @param {string} path @returns {unknown} */
export const getPath = (obj, path) =>
  path.split(".").reduce((/** @type {unknown} */ o, k) => (o == null ? o : /** @type {Record<string, unknown>} */ (o)[k]), /** @type {unknown} */ (obj));

/** @param {Layer} clip @param {string} key @param {unknown} value @returns {Record<string, unknown>} */
export const fieldPatch = (clip, key, value) => {
  if (key === "preset" && clip.type === "captions")
    return { preset: value, ...(CAPTION_PRESETS[/** @type {keyof typeof CAPTION_PRESETS} */ (value)]?.style || {}) };
  if (key === "text" && clip.type === "text" && (hasMarkup(/** @type {string} */ (value)) || markupCapable(clip.spans))) {
    const accent = clip.highlightColor || clip.spans?.find((s) => s.color)?.color || DEFAULT_ACCENT;
    const spans = spansFromMarkup(/** @type {string} */ (value), accent);
    const styled = spans.some((s) => s.color);
    return { text: plainText(spans), spans: styled ? spans : null, highlightColor: styled ? accent : null };
  }
  if (key.includes(".")) {
    const [head] = key.split(".");
    return { [head]: setPath(/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (clip)), key, value)[head] };
  }
  return { [key]: value };
};

/** @typedef {"animations" | "filters" | "effects"} ClipListProp */

/** @param {Layer} clip @param {ClipListProp} prop @returns {Record<string, unknown>[]} */
const listOf = (clip, prop) => /** @type {Record<string, unknown>[]} */ (/** @type {Partial<Record<ClipListProp, unknown[]>>} */ (clip)[prop] || []);

/** @param {Layer} clip @param {ClipListProp} prop @param {Record<string, unknown>} entry */
export const listAppend = (clip, prop, entry) => ({ [prop]: [...listOf(clip, prop), entry] });

/** @param {Layer} clip @param {ClipListProp} prop @param {number} index */
export const listRemove = (clip, prop, index) => ({ [prop]: listOf(clip, prop).filter((_, i) => i !== index) });

/** @param {Layer} clip @param {ClipListProp} prop @param {number} index @param {Record<string, unknown>} patch */
export const listPatch = (clip, prop, index, patch) =>
  ({ [prop]: listOf(clip, prop).map((item, i) => (i === index ? { ...item, ...patch } : item)) });

/** @param {Layer} clip @param {ClipListProp} prop @param {number} index @param {Record<string, unknown>} patch */
export const listPatchParams = (clip, prop, index, patch) =>
  ({ [prop]: listOf(clip, prop).map((item, i) =>
    (i === index ? { ...item, params: { ...(/** @type {Record<string, unknown>} */ (item.params) || {}), ...patch } } : item)) });

/** @param {string} prop */
export const keyframeDefault = (prop) => KEYFRAME_PROPS.find((p) => p.value === prop)?.def ?? 0;

/** @param {Layer} clip @returns {KeyframeEntry[]} */
const keyframesOf = (clip) => /** @type {{ keyframes?: KeyframeEntry[] }} */ (clip).keyframes || [];

/** @param {Layer} clip @param {string} prop */
export const addKeyframeChannel = (clip, prop) => {
  const def = keyframeDefault(prop);
  const channel = [{ t: 0, value: def, easing: "easeOut" }, { t: clip.duration || 1000, value: def }];
  return { keyframes: [...keyframesOf(clip), { prop, channel }] };
};

/** @param {Layer} clip @param {number} ci */
export const removeKeyframeChannel = (clip, ci) => ({ keyframes: keyframesOf(clip).filter((_, i) => i !== ci) });

/** @param {Layer} clip @param {number} ci */
export const addKeyframe = (clip, ci) => ({
  keyframes: keyframesOf(clip).map((c, i) => {
    if (i !== ci) return c;
    const last = c.channel[c.channel.length - 1] || { t: 0, value: keyframeDefault(c.prop) };
    return { ...c, channel: [...c.channel, { t: (last.t || 0) + 500, value: last.value }] };
  }),
});

/** @param {Layer} clip @param {number} ci @param {number} ki */
export const removeKeyframe = (clip, ci, ki) => ({
  keyframes: keyframesOf(clip).map((c, i) =>
    (i !== ci || c.channel.length <= 1 ? c : { ...c, channel: c.channel.filter((_, j) => j !== ki) })),
});

/** @param {Layer} clip @param {number} ci @param {number} ki @param {Partial<KeyframePoint>} patch */
export const patchKeyframe = (clip, ci, ki, patch) => ({
  keyframes: keyframesOf(clip).map((c, i) => {
    if (i !== ci) return c;
    const channel = c.channel.map((k, j) => (j === ki ? { ...k, ...patch } : k));
    return { ...c, channel: "t" in patch ? [...channel].sort((a, b) => (a.t || 0) - (b.t || 0)) : channel };
  }),
});
