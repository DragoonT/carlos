/**
 * @file Start's home on the phone as data: the live tiles, the default order of items and the tiles
 * a home draws from them, each with its size in columns and steps of the grid (design/grid/GRID.md)
 * and, for a door, what it opens.
 */
import { SIZES } from "@carlos/ui/home/arrange.js";
import { markOf } from "./mark.js";
import { FOLDER_MARKS, foldItems } from "./folders.js";
import { contrast, hexColor } from "./theme.js";

/** @import { App } from "../../../backend/contract.ts" */
/** @import { HomeItem, TileSize } from "@carlos/ui/home/arrange.js" */

/**
 * @typedef {{ eyebrow?: string, text: string, sub?: string }} TileLive
 * @typedef {{ app: string, appName: string, kind: string, state: "recording" | "paused", title: string, figures: { label: string, value: string }[] }} HomeWorkout
 * @typedef {{ app: string, appName: string, label: string, text: string, action?: { id: string, label: string }, notice?: boolean }} HomeLiveLine
 * @typedef {{
 *   app: string,
 *   name: string,
 *   color: string,
 *   mark: string,
 *   markOnDark: string,
 *   glyph?: string,
 *   text?: string,
 *   image?: string,
 *   ink: boolean,
 *   folder?: string,
 *   tiles?: string[],
 *   live?: TileLive | null,
 *   count: number,
 * }} Door
 * @typedef {{ id: string, kind: string, cols: number, steps: number, door?: Door, workout?: HomeWorkout, line?: HomeLiveLine }} HomeTile
 * @typedef {{ door: Door, count: number }} DockApp
 * @typedef {{ id: string, record: App, start: boolean }} HomeEntry
 * @typedef {{ entries: readonly HomeEntry[], live?: Readonly<Record<string, TileLive>>, counts?: Readonly<Record<string, number>> }} HomeTilesInput
 * @typedef {{ kind: string, size: TileSize }} LiveTile
 */

/** The colour of a mark or name on a tile's own colour. */
export const ON_COLOUR = "#ffffff";
export const ON_COLOUR_DARK = "#15171c";
/** The least contrast of a tile's glyph on its ground. */
export const MARK_CONTRAST = 3;
/** The ground of the glass and dark tile styles for the contrast rule. */
export const DARK_GROUND = "#000000";

/**
 * Whether a tile whose ground is `color` draws its name and glyph in the dark ink: the one with
 * the greater contrast; an unreadable colour keeps `fallback`.
 * @param {string} color
 * @param {boolean} [fallback]
 * @returns {boolean}
 */
export const inkFor = (color, fallback = false) => {
  const text = hexColor(color);
  if (text === null) return fallback;
  return contrast(ON_COLOUR_DARK, text) >= contrast(ON_COLOUR, text);
};

/**
 * A mark's colour on a ground: the mark when it reads at MARK_CONTRAST, else the on-colour.
 * @param {string} mark
 * @param {string} ground
 * @param {string} [fallback]
 * @returns {string}
 */
export const readableMark = (mark, ground, fallback = ON_COLOUR) => {
  const one = hexColor(mark);
  const two = hexColor(ground);
  if (one === null || two === null) return mark;
  return contrast(one, two) >= MARK_CONTRAST ? one : fallback;
};

/**
 * What waits on each app: the hub's count per app, missed calls, tasks left, and each app's
 * waiting notices (never counted twice where the hub already counts the app: the larger stands).
 * @param {{
 *   hub: readonly { id: string, count: number }[],
 *   missed: number,
 *   tasksLeft: number,
 *   notices: readonly { app: string, answer?: boolean }[],
 *   known?: ReadonlySet<string>,
 * }} input
 * @returns {Record<string, number>}
 */
export const countsOf = (input) => {
  /** @type {Record<string, number>} */
  const counts = {};
  for (const entry of input.hub) if (entry.count > 0) counts[entry.id] = entry.count;
  counts.phone = Math.max(counts.phone ?? 0, input.missed);
  counts.tasks = Math.max(counts.tasks ?? 0, input.tasksLeft);
  /** @type {Map<string, number>} */
  const waiting = new Map();
  for (const notice of input.notices) {
    if (notice.answer === true || notice.app === "messages") continue;
    if (input.known !== undefined && !input.known.has(notice.app)) continue;
    waiting.set(notice.app, (waiting.get(notice.app) ?? 0) + 1);
  }
  for (const [app, count] of waiting) counts[app] = Math.max(counts[app] ?? 0, count);
  return counts;
};

/** The live tiles, by the id an arrangement names them with, and each one's own size. */
/** @type {Readonly<Record<string, LiveTile>>} */
export const LIVE_TILES = Object.freeze({
  "tile:me": Object.freeze({ kind: "person", size: "large" }),
  "tile:messages": Object.freeze({ kind: "hub", size: "large" }),
  "tile:today": Object.freeze({ kind: "today", size: "full" }),
  "tile:player": Object.freeze({ kind: "player", size: "strip" }),
  "tile:weather": Object.freeze({ kind: "weather", size: "wide" }),
});

/** @type {Readonly<Record<string, readonly TileSize[]>>} */
const LIVE_SIZES = Object.freeze({
  "tile:me": Object.freeze(/** @type {const} */ (["large", "wide"])),
  "tile:messages": Object.freeze(/** @type {const} */ (["large", "wide"])),
  "tile:today": Object.freeze(/** @type {const} */ (["full"])),
  "tile:player": Object.freeze(/** @type {const} */ (["strip"])),
  "tile:weather": Object.freeze(/** @type {const} */ (["wide", "small"])),
});
const DOOR_SIZES = Object.freeze(/** @type {const} */ (["small", "wide", "large"]));
const FOLDER_SIZES = Object.freeze(/** @type {const} */ (["small", "wide"]));

/** The sizes an item may take, its own first. @param {string} id @returns {readonly TileSize[]} */
export const sizesOf = (id) => LIVE_SIZES[id] ?? (id.startsWith("folder:") ? FOLDER_SIZES : DOOR_SIZES);

/** The size an item is drawn at: the one it names when it may take it, else its own. @param {HomeItem} item @returns {TileSize} */
export const sizeOf = (item) => {
  const sizes = sizesOf(item.id);
  return item.size !== undefined && sizes.includes(item.size) ? item.size : sizes[0];
};

/** @type {Readonly<Record<string, string>>} */
const MARK_COLOURS = Object.freeze({
  store: "#8fd3f5",
  games: "#ffffff",
  files: "#f6c454",
  tasks: "#ff6b81",
  gallery: "#3ccf6e",
  settings: "#c8d1de",
  phone: "#8fdc4a",
  browser: "#7aa7ff",
  messages: "#4fd2c8",
  camera: "#ff9a4d",
});

const DEFAULT_HEAD = Object.freeze(["tile:me", "tile:messages", "tile:today", "tile:player", "store", "games", "tasks"]);
const DEFAULT_TAIL = Object.freeze(["gallery", "files", "settings"]);

/**
 * The items Start has had by default: the live tiles, the shell's chosen apps, the first two apps
 * on Start, Gallery (wide), Files and Settings, then the rest of the started apps. An id appears
 * once; a started id already in the list is skipped before the first two are picked.
 * @param {readonly string[]} started
 * @returns {HomeItem[]}
 */
export const defaultItems = (started) => {
  const fixed = new Set([...DEFAULT_HEAD, ...DEFAULT_TAIL]);
  /** @type {string[]} */
  const rest = [];
  for (const id of started) {
    if (typeof id !== "string" || fixed.has(id)) continue;
    fixed.add(id);
    rest.push(id);
  }
  /** @type {HomeItem[]} */
  const items = DEFAULT_HEAD.map((id) => ({ id }));
  for (const id of rest.slice(0, 2)) items.push({ id });
  items.push({ id: "gallery", size: "wide" }, { id: "files" }, { id: "settings" });
  for (const id of rest.slice(2)) items.push({ id });
  return items;
};

/**
 * A door for a shell app or an installed one, from its mark. The shell's own apps keep the mark
 * colours Start has always given them; the rest draw dark or light by their ink. The door's glyph
 * is the record's own icon. Its mark on the glass and dark styles is the on-colour when the mark
 * would not read there.
 * @param {App} record
 * @param {TileLive | null} [live]
 * @param {number} [count]
 * @returns {Door}
 */
export const doorOf = (record, live = null, count = 0) => {
  const mark = markOf(record);
  const color = Object.hasOwn(MARK_COLOURS, record.id) ? MARK_COLOURS[record.id] : mark.ink ? ON_COLOUR_DARK : ON_COLOUR;
  return {
    app: record.id,
    name: record.name,
    color: mark.color,
    mark: color,
    markOnDark: readableMark(color, DARK_GROUND),
    image: mark.image.length > 0 ? mark.image : undefined,
    glyph: mark.glyph.length > 0 ? mark.glyph : undefined,
    text: mark.image.length === 0 && mark.glyph.length === 0 ? mark.text : undefined,
    ink: inkFor(mark.color, mark.ink),
    live,
    count,
  };
};

/**
 * A folder's door: its name, its first apps' colours as its mark on a neutral ground, the sum of
 * its apps' counts, opening the folder's page.
 * @param {{ id: string, name: string, items: readonly HomeEntry[] }} folder
 * @param {Readonly<Record<string, number>>} counts
 * @returns {Door}
 */
const folderDoor = (folder, counts) => {
  return {
    app: "",
    name: folder.name,
    color: "var(--color-raised)",
    mark: ON_COLOUR,
    markOnDark: ON_COLOUR,
    folder: folder.id,
    tiles: folder.items.slice(0, FOLDER_MARKS).map((entry) => markOf(entry.record).color),
    live: null,
    ink: false,
    count: folder.items.reduce((sum, entry) => sum + (counts[entry.id] ?? 0), 0),
  };
};

/**
 * Turn items into tiles, skipping ids that name nothing. A live tile keeps its own kind; every
 * other item is a door (Gallery has its own kind). Each is at the size it names, or its own.
 * @param {readonly HomeItem[]} items
 * @param {HomeTilesInput} input
 * @returns {HomeTile[]}
 */
export const tilesOf = (items, input) => {
  const live = input.live ?? {};
  const counts = input.counts ?? {};
  /** @type {Map<string, HomeEntry>} */
  const byId = new Map(input.entries.map((entry) => [entry.id, entry]));
  const { folders } = foldItems(input.entries, (entry) => entry.record);
  /** @type {Map<string, { id: string, name: string, items: readonly HomeEntry[] }>} */
  const folderById = new Map(folders.map((folder) => [folder.id, folder]));
  /** @type {HomeTile[]} */
  const tiles = [];
  for (const item of items) {
    const liveTile = LIVE_TILES[item.id];
    if (liveTile !== undefined) {
      const size = SIZES[sizeOf(item)];
      tiles.push({ id: item.id, kind: liveTile.kind, cols: size.cols, steps: size.steps });
      continue;
    }
    const entry = byId.get(item.id);
    if (entry !== undefined) {
      const size = SIZES[sizeOf(item)];
      tiles.push({
        id: item.id,
        kind: item.id === "gallery" ? "gallery" : "door",
        cols: size.cols,
        steps: size.steps,
        door: doorOf(entry.record, live[item.id] ?? null, counts[item.id] ?? 0),
      });
      continue;
    }
    if (!item.id.startsWith("folder:")) continue;
    const folder = folderById.get(item.id.slice("folder:".length));
    if (folder === undefined || folder.items.length === 0) continue;
    const size = SIZES[sizeOf(item)];
    tiles.push({ id: item.id, kind: "door", cols: size.cols, steps: size.steps, door: folderDoor(folder, counts) });
  }
  return tiles;
};
