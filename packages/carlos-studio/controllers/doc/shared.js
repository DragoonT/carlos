/** The helpers every document fragment shares: the fs, the clips in a scene, state equality and notices. */
import { dialogs } from "../../host/index.js";
import { currentFs } from "../fs.js";


/** @import { Timeline, Layer } from "../../types.ts" */

export const getFs = () => currentFs();
export const requireFs = () => currentFs();

/** @param {Timeline | null | undefined} timeline @param {string} id @returns {Layer | null} */
export const findClipObj = (timeline, id) => {
  if (!timeline || !id) return null;
  return (timeline.layers || []).find((l) => l.id === id) || null;
};

/** @param {unknown} a @param {unknown} b */
export const sameState = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** @param {{ title: string, body?: string, level?: string }} n */
export const notify = (n) => dialogs.notify({ title: n.title, body: n.body, kind: /** @type {import("../../host/types.ts").AdminNotificationKind} */ (n.level === "warn" || n.level === "warning" ? "warning" : n.level === "error" ? "error" : n.level === "success" ? "success" : "info") });


/** @param {number} ms */
export const formatTime = (ms) => {
  const sec = ms / 1000;
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
};