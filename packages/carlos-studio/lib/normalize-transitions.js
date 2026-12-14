/**
 * Transition normalizer: expands per-clip `transitionIn` / `transitionOut`
 * (or the flat `transition{In,Out}{Type,Duration,Easing}` props) into the
 * existing animation pipeline so the renderer doesn't need to know about
 * transitions at all.
 *
 * Run once at load time, after `normalizeSlotBindings`. Idempotent: if a layer
 * already has an explicit `fade-in` / `fade-out` animation, the expander leaves
 * it alone (explicit user intent always wins).
 */

/** @import { Layer } from "../types.ts" */

const DEFAULT_DURATION_MS = 700;
const DEFAULT_EASING = "easeInOut";

/**
 * Pick the per-clip transition spec, preferring the nested object form and
 * falling back to flat fields. Returns null when no transition is requested.
 *
 * @param {Layer} layer
 * @param {"in"|"out"} dir
 * @returns {{ type: string, duration: number, easing: string } | null}
 */
const readTransitionSpec = (layer, dir) => {
  const nested = /** @type {{ type?: string, duration?: number, easing?: string } | undefined} */
    (dir === "in" ? layer?.transitionIn : layer?.transitionOut);
  const flatType = /** @type {string | undefined} */
    (dir === "in" ? layer?.transitionInType : layer?.transitionOutType);
  const flatDuration = /** @type {number | undefined} */
    (dir === "in" ? layer?.transitionInDuration : layer?.transitionOutDuration);
  const flatEasing = /** @type {string | undefined} */
    (layer?.[dir === "in" ? "transitionInEasing" : "transitionOutEasing"]);

  const type = nested?.type ?? flatType;
  if (!type) return null;

  const duration = Number(nested?.duration ?? flatDuration ?? DEFAULT_DURATION_MS);
  const easing = nested?.easing ?? flatEasing ?? DEFAULT_EASING;
  return { type, duration, easing };
};

/** @param {{ type: string, duration: number, easing: string } | null} spec @param {"in"|"out"} dir */
const presetForSpec = (spec, dir) => {
  if (!spec || spec.type === "cut") return null;
  if (spec.type === "crossfade" || spec.type === "dip-to-black")
    return dir === "in" ? "fade-in" : "fade-out";
  if (spec.type === "horizontal-close")
    return dir === "in" ? "horizontal-close-in" : "horizontal-close-out";
  return null;
};

/** @param {Layer} layer @param {string} presetId @param {"in"|"out"} dir */
const hasMatchingAnimation = (layer, presetId, dir) =>
  Array.isArray(layer.animations) &&
  layer.animations.some((a) => a?.presetId === presetId && a?.range === dir);

/**
 * In-place: append fade animations to a single layer based on its
 * transition props. No-op if no transition is set, the type is `cut`, or
 * an equivalent animation entry already exists.
 *
 * @param {Layer} layer
 */
export const expandTransitions = (layer) => {
  if (!layer || typeof layer !== "object") return layer;

  for (const dir of /** @type {const} */ (["in", "out"])) {
    const spec = readTransitionSpec(layer, dir);
    const presetId = presetForSpec(spec, dir);
    if (!presetId || !spec) continue;
    if (hasMatchingAnimation(layer, presetId, dir)) continue;

    layer.animations = Array.isArray(layer.animations) ? layer.animations : [];
    layer.animations.push({
      presetId,
      range: dir,
      params: { duration: spec.duration, easing: spec.easing },
    });
  }
  return layer;
};

/**
 * In-place: walk all layers and expand each one's transitions.
 *
 * @template {{ layers?: Array<any> }} T
 * @param {T} timeline
 * @returns {T}
 */
export const normalizeTransitions = (timeline) => {
  if (!timeline) return timeline;
  for (const layer of timeline.layers || []) {
    expandTransitions(layer);
    const inner = layer?.scene?.layers;
    if (Array.isArray(inner)) for (const child of inner) expandTransitions(child);
  }
  return timeline;
};
