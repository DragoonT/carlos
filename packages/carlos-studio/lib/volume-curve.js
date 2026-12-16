/**
 * A layer's volume over its own span, from its base `gain` and its `volume`
 * keyframe channel (`t` ms from clip start, absolute linear factor).
 */

/**
 * @param {any} layer
 * @returns {Array<{ atMs: number, gain: number }>}
 */
export const volumeCurve = (layer) => {
  const rawBase = Number(layer?.gain);
  const base = Number.isFinite(rawBase) ? rawBase : 1;
  const entry = Array.isArray(layer?.keyframes)
    ? layer.keyframes.find((k) => k && k.prop === "volume" && Array.isArray(k.channel))
    : null;
  const points = (entry?.channel || [])
    .filter((p) => p && Number.isFinite(Number(p.t)) && Number.isFinite(Number(p.value)))
    .map((p) => ({ atMs: Number(p.t), gain: Number(p.value) * base }))
    .sort((a, b) => a.atMs - b.atMs);
  if (!points.length) return [{ atMs: 0, gain: base }];
  return points;
};
