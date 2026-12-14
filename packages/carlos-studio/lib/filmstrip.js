/**
 * Where a timeline filmstrip's frames sit in their source: the sample times a
 * strip is decoded at and the frame that stands for a source time. The
 * decoding and its cache are `views/tl-filmstrip/filmstrips.js`.
 */

export const FRAME_COUNT = 12;
export const STRIP_HEIGHT = 36;

/**
 * Evenly spaced sample times, each at the centre of its slice of the source.
 * @param {number} durationMs @param {number} [count]
 */
export const frameTimes = (durationMs, count = FRAME_COUNT) => {
  const duration = Math.max(0, Number(durationMs) || 0);
  const n = Math.max(1, Math.floor(count));
  return Array.from({ length: n }, (_, i) => Math.round(((i + 0.5) * duration) / n));
};

/**
 * Which frame of a strip stands for `sourceMs`.
 * @param {number} sourceMs @param {number} durationMs @param {number} [count]
 */
export const frameIndexAt = (sourceMs, durationMs, count = FRAME_COUNT) => {
  const duration = Math.max(1, Number(durationMs) || 0);
  const n = Math.max(1, Math.floor(count));
  const at = Math.max(0, Number(sourceMs) || 0);
  return Math.min(n - 1, Math.max(0, Math.floor((at / duration) * n)));
};
