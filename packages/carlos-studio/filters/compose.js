import { getFilter } from "./registry.js";

/**
 * Join a clip's filter entries into a single Canvas `ctx.filter` string.
 * Returns "" when there are no filters (caller should skip setting ctx.filter).
 *
 * @param {{ filters?: Array<{ id: string, params?: Record<string, number> }> }} clip
 * @returns {string}
 */
export const composeFilterString = (clip) => {
  const list = clip?.filters;
  if (!Array.isArray(list) || list.length === 0) return "";
  const parts = [];
  for (const entry of list) {
    const def = getFilter(entry?.id);
    if (!def) continue;
    const fragment = def.apply(entry.params || {});
    if (fragment) parts.push(fragment);
  }
  return parts.join(" ");
};
