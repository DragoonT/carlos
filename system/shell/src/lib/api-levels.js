/**
 * @file The Settings API page's data: the levels this carlOS serves, newest first with what each
 * brought and the release it shipped in, and the installed apps with the level each asks for and
 * whether this carlOS runs it.
 */
import { API_FLOOR, API_LEVEL, LEVELS, apiOf } from "./host-api.js";

/** @import { Installed } from "../../../backend/contract.ts" */

/**
 * A level's row: its number, its release (null while it is not released yet), and its summary.
 * @typedef {{ level: number, released: string | null, summary: string }} LevelRow
 */

/**
 * An installed app's row: what it is, the level it asks for, and whether this carlOS serves it.
 * @typedef {{ id: string, name: string, level: number, runs: boolean }} AppLevelRow
 */

/**
 * @typedef {{ level: number, floor: number, levels: LevelRow[], apps: AppLevelRow[] }} ApiLevels
 */

/**
 * The API page's data: the served levels from the newest down to the floor, and the installed apps
 * sorted by the level they ask for and then by name. An app above the served level does not run.
 * @param {ReadonlyArray<Pick<Installed, "id" | "name" | "api">>} installed
 * @returns {ApiLevels}
 */
export const apiLevels = (installed) => {
  /** @type {LevelRow[]} */
  const levels = [];
  for (let level = API_LEVEL; level >= API_FLOOR; level -= 1) {
    const entry = LEVELS[level];
    if (entry === undefined) continue;
    levels.push({ level, released: entry.released, summary: entry.summary });
  }
  const apps = installed
    .map((app) => {
      const level = apiOf(app);
      return { id: app.id, name: app.name, level, runs: level <= API_LEVEL };
    })
    .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));
  return { level: API_LEVEL, floor: API_FLOOR, levels, apps };
};
