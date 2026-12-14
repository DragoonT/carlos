/**
 * Compose: the code-authoring surface for studio/0.1 timelines. Pure,
 * node- and browser-safe (no host, no DOM): templates, scripts, and agents
 * build layer partials with these helpers and emit plain Timeline JSON that
 * stays fully editable in the GUI.
 *
 * Layout: `seq` lays partials end-to-end (cumulative start from each item's
 * duration), `stagger` fans starts out at a fixed step, `at` pins one start.
 * Keyframes: `kf` builds a `{prop, channel}` entry from `[t, value, easing?]`
 * tuples; `springKf` bakes spring physics into the same channel shape (see
 * `@lightstart/anim`); `withKeyframes` attaches entries to a partial.
 * `buildTimeline` stamps ids (existing ids win: group helpers pre-assign
 * theirs) and wraps meta + layers into the studio/0.1 envelope.
 */

/** @import { KeyframeEntry, KeyframePoint, SpringConfig, Timeline, TimelineMeta } from "../types.ts" */

export { sampleSpring, springChannel } from "@lightstart/anim";
import { FORMAT } from "../format/validate-core.js";
import { springChannel } from "@lightstart/anim";

/**
 * Sequential layer-id factory: `newIdFactory()` → "l1", "l2", …
 * @param {string} [prefix]
 * @returns {() => string}
 */
export const newIdFactory = (prefix = "l") => {
  let n = 0;
  return () => `${prefix}${++n}`;
};

/**
 * Pin a partial's start time.
 * @param {number} startMs @param {Record<string, any>} partial
 */
export const at = (startMs, partial) => ({ ...partial, start: startMs });

/**
 * Lay partials end-to-end: each item's `start` is the running cursor, which
 * advances by the item's `duration` (+ `gapMs`). Items missing a duration
 * contribute 0 to the cursor.
 *
 * @param {Array<Record<string, unknown>>} items
 * @param {{ startMs?: number, gapMs?: number }} [opts]
 * @returns {Array<Record<string, unknown>>}
 */
export const seq = (items, { startMs = 0, gapMs = 0 } = {}) => {
  let cursor = startMs;
  return (items || []).filter(Boolean).map((item) => {
    const out = { ...item, start: cursor };
    cursor += (Number(item.duration) || 0) + gapMs;
    return out;
  });
};

/**
 * Fan partials out at a fixed step: item i starts at `startMs + i * stepMs`.
 *
 * @param {Array<object>} items
 * @param {{ startMs?: number, stepMs?: number }} [opts]
 * @returns {Array<object>}
 */
export const stagger = (items, { startMs = 0, stepMs = 150 } = {}) =>
  (items || []).filter(Boolean).map((item, i) => ({ ...item, start: startMs + i * stepMs }));

/**
 * Keyframe entry from point tuples: `kf("opacity", [[0, 0], [400, 1, "easeOut"]])`.
 * Points may also be `{t, value, easing?, bezier?}` objects. A default
 * `easing` applies to points that don't set their own.
 *
 * @param {string} prop
 * @param {Array<[number, number, string?] | KeyframePoint>} points
 * @param {{ easing?: string }} [opts]
 * @returns {KeyframeEntry}
 */
export const kf = (prop, points, { easing } = {}) => ({
  prop,
  channel: (points || []).map((p) => {
    const point = Array.isArray(p)
      ? { t: p[0], value: p[1], ...(p[2] ? { easing: p[2] } : {}) }
      : { ...p };
    if (easing && point.easing == null && point.bezier == null) point.easing = easing;
    return point;
  }),
});

/**
 * Baked-spring keyframe entry: `springKf("scale", { from: 0.8, to: 1 })`.
 *
 * @param {string} prop
 * @param {SpringConfig} [config]
 * @returns {KeyframeEntry}
 */
export const springKf = (prop, config = {}) => ({ prop, channel: springChannel(config) });

/**
 * Attach keyframe entries to a partial (appending to any it already has).
 *
 * @param {Record<string, any>} partial
 * @param {...KeyframeEntry} entries
 */
export const withKeyframes = (partial, ...entries) => ({
  ...partial,
  keyframes: [...(partial.keyframes || []), ...entries],
});

/**
 * Wrap meta + layer partials into a studio/0.1 Timeline. Nested arrays are
 * flattened, falsy entries dropped, and ids stamped for partials that lack
 * one (pre-assigned ids, e.g. from `groupedClips`, are preserved).
 *
 * @param {{ meta: TimelineMeta, layers: Array<any>, id?: () => string }} args
 * @returns {Timeline}
 */
export const buildTimeline = ({ meta, layers, id = newIdFactory() }) => ({
  format: FORMAT,
  meta,
  layers: (layers || []).flat(Infinity).filter(Boolean).map((p) => (p.id ? p : { id: id(), ...p })),
});
