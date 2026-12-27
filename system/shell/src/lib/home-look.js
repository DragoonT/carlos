/**
 * @file How the phone's home resolves: a home package by id, or the shell's own tiles. Its own
 * settings are lib/look-options.js, its colours the system theme's (lib/theme.js).
 */

/** @import { App } from "../../../backend/contract.ts" */

import { TILES } from "./layouts.js";

export { TILES };

/** The home a phone starts with when it has it. */
export const DEFAULT_HOME = "home-mustache";

/**
 * The chosen home package, or null for the tiles (chosen, or no package to show).
 * @param {readonly App[]} homes
 * @param {unknown} chosen
 * @returns {App | null}
 */
export const homeOf = (homes, chosen) => {
  const id = typeof chosen === "string" ? chosen : "";
  if (id === TILES) return null;
  return homes.find((home) => home.id === id) ?? homes.find((home) => home.id === DEFAULT_HOME) ?? null;
};
