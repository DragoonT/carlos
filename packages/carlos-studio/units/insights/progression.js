/**
 * Progression themes: level names, milestone ladders and badge copy are data,
 * so each workspace can brand its own game. Resolution order: the
 * `media/_social/progression.json` override, then the app's
 * `settings.insights.preset`, then the creator preset.
 */
import { readText } from "../../social/lib/storage.js";
import { socialPath } from "./lib/paths.js";

/** @import { Theme } from "./types.ts" */

export const PROGRESSION_PATH = socialPath("progression.json");

/** @type {Record<string, number[]>} */
const LADDERS = {
  followers: [1000, 5000, 10000, 50000, 100000],
  posts: [10, 25, 50, 100, 250],
  bestViews: [10000, 100000, 1000000],
  totalViews: [50000, 500000, 5000000],
  streakWeeks: [4, 8, 12, 26, 52],
};

const POINTS_PER_RUNG = 10;

/** @type {Record<string, Theme>} */
export const PRESETS = {
  creator: {
    id: "creator",
    levels: [
      { name: "Rookie", icon: "sprout", points: 0 },
      { name: "Creator", icon: "pencil-line", points: 30 },
      { name: "Storyteller", icon: "clapperboard", points: 80 },
      { name: "Influencer", icon: "flame", points: 150 },
      { name: "Icon", icon: "crown", points: 230 },
    ],
    ladders: LADDERS,
    categories: {
      followers: { label: "Followers", icon: "users", description: "Total followers across profiles" },
      posts: { label: "Posts published", icon: "send", description: "Content shipped" },
      bestViews: { label: "Best post views", icon: "trending-up", description: "Your biggest hit" },
      totalViews: { label: "Total views", icon: "eye", description: "All-time reach" },
      streakWeeks: { label: "Posting streak", icon: "flame", description: "Consecutive weeks with a post" },
    },
  },
  travel: {
    id: "travel",
    levels: [
      { name: "Wanderer", icon: "footprints", points: 0 },
      { name: "Explorer", icon: "compass", points: 30 },
      { name: "Globetrotter", icon: "earth", points: 80 },
      { name: "Jetsetter", icon: "plane", points: 150 },
      { name: "Legend", icon: "mountain-snow", points: 230 },
    ],
    ladders: LADDERS,
    categories: {
      followers: { label: "Followers", icon: "users", description: "Total followers" },
      posts: { label: "Posts", icon: "send", description: "Posts published" },
      bestViews: { label: "Best post", icon: "trending-up", description: "Views on your biggest post" },
      totalViews: { label: "Total views", icon: "eye", description: "Views across all posts" },
      streakWeeks: { label: "Streak", icon: "flame", description: "Consecutive weeks posting" },
    },
  },
};

/**
 * @param {unknown} raw
 * @returns {Theme | null}
 */
const normalizeTheme = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const input = /** @type {Record<string, unknown>} */ (raw);
  const preset = typeof input.preset === "string" ? PRESETS[input.preset] : null;
  const base = preset || PRESETS.creator;
  return {
    id: typeof input.id === "string" ? input.id : base.id,
    levels: Array.isArray(input.levels) && input.levels.length ? /** @type {Theme["levels"]} */ (input.levels) : base.levels,
    ladders: { ...base.ladders, ...(input.ladders && typeof input.ladders === "object" ? /** @type {Theme["ladders"]} */ (input.ladders) : {}) },
    categories: { ...base.categories, ...(input.categories && typeof input.categories === "object" ? /** @type {Theme["categories"]} */ (input.categories) : {}) },
  };
};

/**
 * The active progression theme.
 * @param {string} [preset] the settings preset when the workspace names none
 * @returns {Promise<Theme>}
 */
export const getProgressionTheme = async (preset = "creator") => {
  try {
    const source = await readText(PROGRESSION_PATH);
    if (source !== null) {
      const theme = normalizeTheme(JSON.parse(source));
      if (theme) return theme;
    }
  } catch {}
  return PRESETS[preset] || PRESETS.creator;
};

export const POINTS = POINTS_PER_RUNG;
