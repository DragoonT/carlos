/**
 * @file The app ids carlOS saved before an app changed its id: `photos` is now `gallery`.
 * Choices kept by id (live tiles, the tool log) read the new id, so an updated machine keeps them.
 */

/**
 * A saved app id as the app is known now.
 * @param {string} id
 * @returns {string}
 */
export const savedAppId = (id) => (id === "photos" ? "gallery" : id);

/**
 * A record keyed by app id, with each saved id mapped to the app's current one. A record that
 * already has the new id keeps its own value; the old one's fills in only a missing key.
 * @template T
 * @param {unknown} value
 * @returns {Record<string, T>}
 */
export const savedAppKeys = (value) => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  const record = /** @type {Record<string, T>} */ (value);
  /** @type {Record<string, T>} */
  const out = {};
  for (const [id, entry] of Object.entries(record)) if (savedAppId(id) === id) out[id] = entry;
  for (const [id, entry] of Object.entries(record)) {
    const key = savedAppId(id);
    if (key !== id && !(key in out)) out[key] = entry;
  }
  return out;
};
