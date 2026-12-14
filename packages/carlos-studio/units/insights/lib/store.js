/**
 * The goals and achievements files, read and written under
 * `media/_social/` so platform integrations and a skill can share them.
 */
import { readText, writeText } from "../../../social/lib/storage.js";
import { socialPath } from "./paths.js";

/** @import { Goal, Achievements } from "../types.ts" */

export const GOALS_PATH = socialPath("goals.json");
export const ACHIEVEMENTS_PATH = socialPath("achievements.json");

/**
 * @param {string} path
 * @param {unknown} fallback
 */
const readJson = async (path, fallback) => {
  try {
    const source = await readText(path);
    if (source === null) return fallback;
    const parsed = JSON.parse(source);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

/**
 * @param {string} path
 * @param {unknown} value
 */
const writeJson = (path, value) => writeText(path, JSON.stringify(value, null, 2));

/** @returns {Promise<Goal[]>} */
export const listGoals = async () => {
  const goals = await readJson(GOALS_PATH, []);
  return Array.isArray(goals) ? goals : [];
};

/** @param {Goal[]} goals */
export const saveGoals = (goals) => writeJson(GOALS_PATH, goals);

/**
 * @param {{ metric?: string, target?: number, period?: string, profileId?: string | null, note?: string }} [spec]
 * @returns {Goal}
 */
export const newGoal = ({ metric = "posts", target = 3, period = "week", profileId = null, note = "" } = {}) => ({
  id: `goal_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
  metric,
  target,
  period,
  profileId,
  note,
  createdAt: new Date().toISOString(),
});

/** @returns {Promise<Achievements>} */
export const readAchievements = async () => readJson(ACHIEVEMENTS_PATH, { unlocked: {} });

/** @param {Achievements} achievements */
export const saveAchievements = (achievements) => writeJson(ACHIEVEMENTS_PATH, achievements);
