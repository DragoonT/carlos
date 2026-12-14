/**
 * The units running in Studio, read from `units/index.js` when it can be
 * loaded and from the running extensions otherwise. A unit asks here before
 * it draws or derives anything another unit owns.
 */
import { runningExtensions } from "@lightstart/app";

const KNOWN = ["series", "todo", "crm", "planning", "insights", "delivery", "library"];

/** @type {string[]} */
let names = ["series", "planning", "insights"];
let loaded = false;

/**
 * Load the unit list once.
 * @returns {Promise<string[]>}
 */
export const loadRunningUnits = async () => {
  if (loaded) return names;
  loaded = true;
  try {
    const mod = /** @type {{ runningUnits?: () => string[] }} */ (/** @type {unknown} */ (await import(/* @vite-ignore */ new URL("../../index.js", import.meta.url).href)));
    if (typeof mod.runningUnits === "function") {
      names = mod.runningUnits();
      return names;
    }
  } catch {}
  const running = runningExtensions.value.filter((name) => KNOWN.includes(name));
  if (running.length) names = running;
  return names;
};

/** The unit names as last loaded. */
export const runningUnits = () => names;
