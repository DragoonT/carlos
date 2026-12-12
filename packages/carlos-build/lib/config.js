/**
 * @file What the extension reads from an app folder: its record (`app.json`) when the record is one
 * of the built kinds, and the `light` field of its `package.json` (the extra card files it copies).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The kinds `light build` builds into a bundle; every other kind has no build or its own. */
export const KINDS = ["light", "lockscreen", "home"];

/** @param {string} root @returns {Record<string, unknown> | null} */
const jsonAt = (root, name) => {
  let text;
  try {
    text = readFileSync(join(root, name), "utf8");
  } catch {
    return null;
  }
  try {
    const value = JSON.parse(text);
    return value !== null && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
};

/** @param {unknown} value @returns {string} */
const textOf = (value) => (typeof value === "string" ? value : "");

/**
 * The app's build record, or null when the folder is not one the extension builds.
 * @param {string} root
 * @returns {{ id: string, kind: string, version: string, entry: string, preview: string, previewQuery: string } | null}
 */
export const readApp = (root) => {
  const raw = jsonAt(root, "app.json");
  if (raw === null) return null;
  const kind = textOf(raw.kind);
  if (!KINDS.includes(kind)) return null;
  const field = kind === "lockscreen" ? raw.lock : kind === "home" ? raw.home : null;
  const look = field !== null && typeof field === "object" && !Array.isArray(field) ? field : {};
  return {
    id: textOf(raw.id),
    kind,
    version: textOf(raw.version),
    entry: textOf(raw.entry),
    preview: kind === "light" ? "" : textOf(look.preview),
    previewQuery: kind === "light" ? "" : textOf(look.previewQuery),
  };
};
