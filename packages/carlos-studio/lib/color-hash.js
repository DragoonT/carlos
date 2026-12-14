/**
 * Deterministic name→color hashing shared across studio (review-card avatars,
 * placeholder cards, etc.). Same input → same color, so identities read
 * consistently and a set of names gets varied, distinguishable colors.
 */

export const COLOR_PALETTE = [
  "#dc2626", "#7c3aed", "#0ea5e9", "#0d9488",
  "#ea580c", "#16a34a", "#db2777", "#475569",
  "#9333ea", "#0891b2", "#a16207", "#64748b",
];

/**
 * @param {string} name
 * @returns {string} hex color from COLOR_PALETTE
 */
export const pickColorFromName = (name) => {
  const s = String(name || "");
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return COLOR_PALETTE[h % COLOR_PALETTE.length];
};
