/**
 * @file Put what is live on the first page of Metro's tiles: the running workout and the apps'
 * live lines, after the person and the hub, taking room from Today and the player first so no
 * door is pushed to another page while there is room to give. Pure: the page's fits comes from
 * the grid the caller measured.
 */

/** @import { HomeTile, HomeWorkout, HomeLiveLine } from "./home.js" */

/** @typedef {{
 *   workout?: HomeWorkout | null,
 *   lines?: readonly HomeLiveLine[],
 *   playing?: boolean,
 *   fits: (tiles: readonly HomeTile[]) => boolean,
 * }} WithLiveInput
 */

const COLUMNS = 4;

/**
 * The first page's tiles with the workout and the live lines in it.
 * @param {readonly HomeTile[]} tiles
 * @param {WithLiveInput} input
 * @returns {HomeTile[]}
 */
export const withLive = (tiles, input) => {
  const workout = input.workout ?? null;
  const lines = (input.lines ?? []).filter((line) => line.notice !== true);
  if (workout === null && lines.length === 0) return /** @type {HomeTile[]} */ (tiles);

  let after = 0;
  while (after < tiles.length && (tiles[after].kind === "person" || tiles[after].kind === "hub")) after += 1;

  /** @type {HomeTile[]} */
  const liveTiles = [];
  if (workout !== null) liveTiles.push({ id: "live:workout", kind: "workout", cols: COLUMNS, steps: 3, workout });
  for (const line of lines) liveTiles.push({ id: "live:" + line.app, kind: "line", cols: COLUMNS, steps: 1, line });

  /** @type {HomeTile[]} */
  let out = [...tiles.slice(0, after), ...liveTiles, ...tiles.slice(after)];
  const fits = () => input.fits(out);
  const hasWorkout = workout !== null;

  for (const target of [3, 2]) {
    if (fits()) return out;
    const at = out.findIndex((tile) => tile.kind === "today");
    if (at < 0 || out[at].steps <= target) continue;
    out = out.map((tile, index) => (index === at ? { ...tile, steps: target } : tile));
  }

  if (!fits() && input.playing !== true) out = out.filter((tile) => tile.kind !== "player");

  if (!fits() && hasWorkout) {
    const at = out.findIndex((tile) => tile.id === "live:workout");
    if (at >= 0 && out[at].steps !== 1) out = out.map((tile, index) => (index === at ? { ...tile, steps: 1 } : tile));
  }

  if (!fits()) {
    const keep = hasWorkout ? 0 : 1;
    let count = out.filter((tile) => tile.kind === "line").length;
    while (!fits() && count > keep) {
      for (let index = out.length - 1; index >= 0; index -= 1) {
        if (out[index].kind !== "line") continue;
        out = [...out.slice(0, index), ...out.slice(index + 1)];
        break;
      }
      count -= 1;
    }
  }

  if (!fits() && hasWorkout) out = out.filter((tile) => tile.kind !== "player");

  // What was given up in whole pieces may leave room over: the song has it back first, then Today.
  const player = tiles.find((tile) => tile.kind === "player");
  if (player !== undefined && !out.includes(player)) {
    const later = new Set(tiles.slice(tiles.indexOf(player) + 1).map((tile) => tile.id));
    const at = out.findIndex((tile) => later.has(tile.id));
    const back = at < 0 ? [...out, player] : [...out.slice(0, at), player, ...out.slice(at)];
    if (input.fits(back)) out = back;
  }
  const today = tiles.find((tile) => tile.kind === "today");
  if (today !== undefined)
    for (let steps = 3; steps <= today.steps; steps += 1) {
      const back = out.map((tile) => (tile.kind === "today" && tile.steps === steps - 1 ? { ...today, steps } : tile));
      if (input.fits(back)) out = back;
    }

  return out;
};
