/**
 * Shared clip scaffolds for built-in snippets: each call returns fresh
 * objects (clips get mutated once placed on a timeline), with `over`
 * spreading last so snippets override any default.
 */
/**
 * @param {number} playheadMs
 * @param {Record<string, unknown>} [over]
 */
export const imageClip = (playheadMs, over = {}) => ({
  type: "image",
  track: "main",
  start: playheadMs,
  src: "",
  box: { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" },
  panFrom: { scale: 1, x: 0, y: 0 },
  panTo: { scale: 1, x: 0, y: 0 },
  ...over,
});

/**
 * @param {number} playheadMs
 * @param {Record<string, unknown>} [over]
 */
export const bgClip = (playheadMs, over = {}) => ({
  type: "color-bg",
  track: "bg",
  start: playheadMs,
  ...over,
});

/**
 * @param {number} playheadMs
 * @param {Record<string, unknown>} [over]
 */
export const fxClip = (playheadMs, over = {}) => ({
  type: "color-bg",
  track: "fx",
  start: playheadMs,
  ...over,
});
