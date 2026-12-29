/**
 * @file Start's home on the phone as data: the live tiles, the default order of items and the tiles
 * a home draws from them, each with its size in columns and steps of the grid (design/grid/GRID.md)
 * and, for a door, what it opens.
 */
import { SIZES } from "@carlos/ui/home/arrange.js";
import { markOf } from "./mark.js";
import { FOLDER_MARKS, foldItems } from "./folders.js";

/** @import { App } from "../../../backend/contract.ts" */
/** @import { HomeItem, TileSize } from "@carlos/ui/home/arrange.js" */

/**
 * @typedef {{ eyebrow?: string, text: string, sub?: string }} TileLive
 * @typedef {{
 *   app: string,
 *   name: string,
 *   color: string,
 *   mark: string,
 *   glyph?: string,
 *   text?: string,
 *   image?: string,
 *   ink?: boolean,
 *   folder?: string,
 *   tiles?: string[],
 *   live?: TileLive | null,
 * }} Door
 * @typedef {{ id: string, kind: string, cols: number, steps: number, door?: Door }} HomeTile
 * @typedef {{ door: Door, count: number }} DockApp
 * @typedef {{ id: string, record: App, start: boolean }} HomeEntry
 * @typedef {{ entries: readonly HomeEntry[], live?: Readonly<Record<string, TileLive>> }} HomeTilesInput
 * @typedef {{ kind: string, size: TileSize }} LiveTile
 */

/** The live tiles, by the id an arrangement names them with, and each one's own size. */
/** @type {Readonly<Record<string, LiveTile>>} */
export const LIVE_TILES = Object.freeze({
  "tile:me": Object.freeze({ kind: "person", size: "large" }),
  "tile:messages": Object.freeze({ kind: "hub", size: "large" }),
  "tile:today": Object.freeze({ kind: "today", size: "full" }),
  "tile:player": Object.freeze({ kind: "player", size: "strip" }),
});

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
 * is the record's own icon.
 * @param {App} record
 * @param {TileLive | null} [live]
 * @returns {Door}
 */
export const doorOf = (record, live = null) => {
  const mark = markOf(record);
  const color = Object.hasOwn(MARK_COLOURS, record.id) ? MARK_COLOURS[record.id] : mark.ink ? "#15171c" : "#ffffff";
  return {
    app: record.id,
    name: record.name,
    color: mark.color,
    mark: color,
    image: mark.image.length > 0 ? mark.image : undefined,
    glyph: mark.glyph.length > 0 ? mark.glyph : undefined,
    text: mark.image.length === 0 && mark.glyph.length === 0 ? mark.text : undefined,
    ink: mark.ink,
    live,
  };
};

/**
 * A folder's door: its name, its first apps' colours as its mark, opening the folder's page.
 * @param {{ id: string, name: string, items: readonly HomeEntry[] }} folder
 * @returns {Door}
 */
const folderDoor = (folder) => {
  const first = folder.items[0];
  return {
    app: "",
    name: folder.name,
    color: first === undefined ? "" : markOf(first.record).color,
    mark: "#ffffff",
    folder: folder.id,
    tiles: folder.items.slice(0, FOLDER_MARKS).map((entry) => markOf(entry.record).color),
    live: null,
  };
};

/**
 * Turn items into tiles, skipping ids that name nothing. A live tile keeps its own kind and size;
 * every other item is a door (Gallery has its own kind), at the size it names or small.
 * @param {readonly HomeItem[]} items
 * @param {HomeTilesInput} input
 * @returns {HomeTile[]}
 */
export const tilesOf = (items, input) => {
  const live = input.live ?? {};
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
      const size = SIZES[liveTile.size];
      tiles.push({ id: item.id, kind: liveTile.kind, cols: size.cols, steps: size.steps });
      continue;
    }
    const entry = byId.get(item.id);
    if (entry !== undefined) {
      const size = SIZES[item.size ?? "small"];
      tiles.push({
        id: item.id,
        kind: item.id === "gallery" ? "gallery" : "door",
        cols: size.cols,
        steps: size.steps,
        door: doorOf(entry.record, live[item.id] ?? null),
      });
      continue;
    }
    if (!item.id.startsWith("folder:")) continue;
    const folder = folderById.get(item.id.slice("folder:".length));
    if (folder === undefined || folder.items.length === 0) continue;
    const size = SIZES[item.size ?? "small"];
    tiles.push({ id: item.id, kind: "door", cols: size.cols, steps: size.steps, door: folderDoor(folder) });
  }
  return tiles;
};
