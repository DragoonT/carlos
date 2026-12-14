/**
 * The recurring marks a carousel's content pages carry, each tagged with
 * the role its element toggle shows or hides: a reminder of the carousel's
 * title at the bottom left and the handle at the bottom right.
 */

/** @import { Layer } from "../types.ts" */

/**
 * @param {unknown} s
 * @param {number} [max]
 */
const oneLine = (s, max = 32) => {
  const t = String(s || "").replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
};

/**
 * A small still text of the marks.
 * @param {string} id
 * @param {{ x: number, y: number, w: number, [key: string]: unknown }} props
 * @returns {Layer}
 */
const markText = (id, { x, y, w, ...props }) => /** @type {Layer} */ (/** @type {unknown} */ ({
  id, type: "text", start: 0, duration: 1000,
  fontFamily: "token:font.body|Manrope", fontWeight: 700, fontSize: 26,
  color: "#ffffff", strokeColor: "#000000", strokeWidth: 0,
  rotation: 0, opacity: 1,
  box: { x, y, anchor: "center", w },
  ...props,
}));

/**
 * The carousel's title, bottom left. Role "title-reminder".
 * @param {{ title?: string }} [args]
 */
export const titleReminderLayer = ({ title = "" } = {}) => markText("mark-title-reminder", {
  text: oneLine(title), role: "title-reminder", name: "Title reminder",
  x: 0.06, y: 0.94, w: 0.6, align: "left", opacity: 0.72,
});

/**
 * The handle, bottom right, in the accent. Role "branding"; none without a handle.
 * @param {{ handle?: string, accent?: string }} [args]
 * @returns {Layer | null}
 */
export const brandingMarkLayer = ({ handle = "", accent = "#FABD2F" } = {}) => {
  const h = String(handle || "").trim().replace(/^@+/, "");
  if (!h) return null;
  return markText("mark-branding", {
    text: `@${h}`, role: "branding", name: "Branding",
    x: 0.94, y: 0.94, w: 0.4, align: "right", fontWeight: 800, color: accent, opacity: 0.9,
  });
};
