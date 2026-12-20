/**
 * @file The Location source and fixed place, read from the setting row: a source is "place" or
 * "gps" (the default), and a place needs a non-empty name and finite coordinates. Pure, for the
 * location controller and tests under node.
 */

/** @typedef {import("../../../backend/contract.ts").LocationPlace} LocationPlace */
/** @typedef {import("../../../backend/contract.ts").LocationSource} LocationSource */

/**
 * The chosen source, "place" only when saved exactly so.
 * @param {unknown} value
 * @returns {LocationSource}
 */
export const sourceOf = (value) => (value === "place" ? "place" : "gps");

/**
 * A saved place with a usable name and coordinates, or null.
 * @param {unknown} value
 * @returns {LocationPlace | null}
 */
export const placeOf = (value) => {
  if (typeof value !== "object" || value === null) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  const name = typeof record["name"] === "string" ? record["name"].trim() : "";
  const latitude = typeof record["latitude"] === "number" ? record["latitude"] : Number(record["latitude"]);
  const longitude = typeof record["longitude"] === "number" ? record["longitude"] : Number(record["longitude"]);
  if (name.length === 0 || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  return { name, latitude, longitude };
};
