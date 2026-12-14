/**
 * Media-slot indirection: a template declares N "slots" (typed media
 * placeholders) and the project's `meta.mediaBindings` maps each slot id to a
 * concrete file URI. Clips reference a slot via `clip.slot` instead of (or in
 * addition to) `clip.src`. The renderer resolves the slot at load time, so
 * downstream code keeps reading `clip.src` unchanged.
 *
 * When a slot is unbound, we deterministically fall back to cycling whatever
 * bindings ARE present: so a template that asks for 5 background slots over
 * a 3-clip library still has every slot resolve to something.
 */

/**
 * Pick the URI for a given slot id, considering an optional explicit binding
 * plus a cycle fallback over whatever bindings are present.
 *
 * @param {string} slot
 * @param {{ mediaSlots?: Array<{ id: string }>, mediaBindings?: Record<string, string> }} meta
 * @returns {string | null}
 */
export const resolveSlotUri = (slot, meta) => {
  const bindings = meta?.mediaBindings || {};
  if (bindings[slot]) return bindings[slot];

  const ids = (meta?.mediaSlots || []).map((s) => s.id);
  const fillUris = ids.map((id) => bindings[id]).filter(Boolean);
  if (!fillUris.length) return null;

  const idx = ids.indexOf(slot);
  if (idx < 0) return fillUris[0];
  return fillUris[idx % fillUris.length];
};

/**
 * Build a slot→URI map by ping-ponging through the library so repeats don't
 * land next to each other when there are more slots than sources.
 *
 *   5 slots, 3 sources [a,b,c] → { s1:a, s2:b, s3:c, s4:b, s5:a }
 *   6 slots, 3 sources [a,b,c] → { s1:a, s2:b, s3:c, s4:b, s5:a, s6:b }
 *   3 slots, 5 sources         → { s1:a, s2:b, s3:c } (extras ignored)
 *   any slots, 1 source        → all → that source
 *
 * @param {string[]} slotIds
 * @param {string[]} libraryUris
 * @returns {Record<string, string>}
 */
export const buildSlotBindings = (slotIds, libraryUris) => {
  const out = /** @type {Record<string, string>} */ ({});
  if (!Array.isArray(slotIds) || !slotIds.length) return out;
  if (!Array.isArray(libraryUris) || !libraryUris.length) return out;

  if (libraryUris.length === 1) {
    for (const id of slotIds) out[id] = libraryUris[0];
    return out;
  }

  const period = (libraryUris.length - 1) * 2;
  for (let i = 0; i < slotIds.length; i++) {
    const k = i % period;
    const idx = k < libraryUris.length ? k : period - k;
    out[slotIds[i]] = libraryUris[idx];
  }
  return out;
};

/**
 * In-place: for every layer that declares a `slot`, resolve it via the meta
 * and write the result back to `layer.src`. Called once at load time so the
 * rest of the pipeline keeps using `clip.src` unchanged.
 *
 * @template {{ meta?: any, layers?: Array<any> }} T
 * @param {T} timeline
 * @returns {T}
 */
export const normalizeSlotBindings = (timeline) => {
  if (!timeline) return timeline;
  const meta = timeline.meta || {};
  for (const layer of timeline.layers || [])
    if (layer && layer.slot) {
      const uri = resolveSlotUri(layer.slot, meta);
      if (uri) layer.src = uri;
    }

  return timeline;
};
