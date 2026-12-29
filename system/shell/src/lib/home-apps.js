/**
 * @file The apps a home package lists (home.apps): the person's first block in a set order, every
 * other app by name, and the dock's four. Apps whose records name a folder (lib/folders.js) come as
 * one entry, `folder:<id>`, holding them in `apps`, its mark their first four colours (`tiles`) and
 * its live line the first thing one of them says. Each app comes with its mark (a picture, a glyph from the shell's
 * icon set as a URL the package can load, or letters, on its colour in the theme, in its square;
 * when the contrast rule says that colour vanishes on the ground, on a tone of the ground instead)
 * and what it has to say live.
 */

/** @import { App } from "../../../backend/contract.ts" */
/** @import { Arrangement } from "@carlos/ui/home/arrange.js" */
/** @import { TileLive } from "./home.js" */

import { t } from "@lightstart/i18n";
import { inkOn, markOf } from "./mark.js";
import { markOn, markTone } from "./theme.js";
import { FOLDER_MARKS, foldItems } from "./folders.js";

/**
 * @typedef {{ image: string, glyph: string, text: string, color: string, ink: boolean, on: "square" | "ink", tiles?: string[] }} HomeMark
 * @typedef {{ id: string, name: string, mark: HomeMark, live: string, apps?: HomeApp[], caption?: string }} HomeApp
 * @typedef {{ pinned: HomeApp[], others: HomeApp[], dock: HomeApp[] }} HomeApps
 * @typedef {{ id: string, record: App, start: boolean }} HomeEntry
 * @typedef {{ id: string, name: string, start: boolean, home: () => HomeApp }} HomeUnit
 * @typedef {{ entries: readonly HomeEntry[], live: Readonly<Record<string, string>>, icons: string, ground?: string, ink?: string, arrangement?: Arrangement | null }} HomeAppsInput
 */

/** The shell's apps a home's first block starts with, in this order; then the installed ones on Start. */
export const PINNED = Object.freeze(["browser", "files", "gallery", "music", "people", "settings", "store", "tasks", "notes"]);

/** The dock: the four a phone opens all day. */
export const DOCK = Object.freeze(["phone", "browser", "messages", "camera"]);

/** How many apps a block holds. */
export const BLOCK = 10;

/**
 * @param {HomeEntry} entry
 * @param {Readonly<Record<string, string>>} live
 * @param {string} icons where the shell's icons are served, ending in "/"
 * @param {string} ground the theme's ground, for the contrast rule
 * @param {string} ink the theme's ink: a mark whose colour vanishes on the ground gets a square in
 *   a tone between the two (markTone), its glyph in what reads on it; with no ink, its glyph alone
 * @returns {HomeApp}
 */
const homeAppOf = (entry, live, icons, ground, ink) => {
  const mark = markOf(entry.record);
  const glyph = mark.image.length === 0 && mark.glyph.length > 0 ? icons + "os-" + mark.glyph + ".svg" : "";
  const vanishes = mark.image.length === 0 && markOn(mark.color, ground) === "ink";
  const tone = vanishes && ink.length > 0 ? markTone(ground, ink) : "";
  const color = tone.length > 0 ? tone : mark.color;
  return {
    id: entry.id,
    name: entry.record.name,
    mark: {
      image: mark.image,
      glyph,
      text: mark.image.length === 0 && glyph.length === 0 ? mark.text : "",
      color,
      ink: tone.length > 0 ? inkOn(tone) : mark.ink,
      on: vanishes && tone.length === 0 ? "ink" : "square",
    },
    live: live[entry.id] ?? "",
  };
};

/** The id a folder's entry has on a home: never an app's, which has no colon. */
export const FOLDER_PREFIX = "folder:";

/**
 * A folder as one entry: its apps inside, its mark their first colours, its live line the first
 * thing one of them says, with that app's name.
 * @param {{ id: string, name: string, caption: string }} folder
 * @param {HomeApp[]} inside
 * @returns {HomeApp}
 */
const folderAppOf = (folder, inside) => {
  const speaking = inside.find((app) => app.live.length > 0);
  return {
    id: FOLDER_PREFIX + folder.id,
    name: folder.name,
    caption: folder.caption,
    mark: { image: "", glyph: "", text: "", color: inside[0]?.mark.color ?? "", ink: false, on: "square", tiles: inside.slice(0, FOLDER_MARKS).map((app) => app.mark.color) },
    live: speaking === undefined ? "" : speaking.name + " " + speaking.live,
    apps: inside,
  };
};

/**
 * @param {HomeAppsInput} input
 * @returns {HomeApps}
 */
export const homeApps = (input) => {
  const appOf = (/** @type {HomeEntry} */ entry) => homeAppOf(entry, input.live, input.icons, input.ground ?? "", input.ink ?? "");
  const appUnit = (/** @type {HomeEntry} */ entry) => ({ id: entry.id, name: entry.record.name, start: entry.start, home: () => appOf(entry) });
  const { folders, loose } = foldItems(input.entries, (entry) => entry.record);
  /** @type {HomeUnit[]} */
  const units = [
    ...loose.map(appUnit),
    ...folders.map((folder) => ({ id: FOLDER_PREFIX + folder.id, name: folder.name, start: folder.items.some((entry) => entry.start), home: () => folderAppOf(folder, folder.items.map(appOf)) })),
  ];
  const byId = new Map(units.map((unit) => [unit.id, unit]));
  const arrangement = input.arrangement ?? null;
  /** @type {HomeUnit[]} */
  let pinned;
  /** @type {HomeUnit[]} */
  let others;
  if (arrangement === null) {
    /** @type {HomeUnit[]} */
    const first = [];
    for (const id of PINNED) {
      const unit = byId.get(id);
      if (unit !== undefined) first.push(unit);
    }
    for (const unit of units)
      if (unit.start && !PINNED.includes(unit.id) && !DOCK.includes(unit.id) && !first.includes(unit)) first.push(unit);
    pinned = first.slice(0, BLOCK);
    others = units.filter((unit) => !pinned.includes(unit)).sort((a, b) => a.name.localeCompare(b.name));
  } else {
    /** @type {Array<[string, HomeUnit]>} */
    const pairs = input.entries.map((entry) => [entry.id, appUnit(entry)]);
    for (const unit of units) pairs.push([unit.id, unit]);
    const arranged = new Map(pairs);
    /** @type {HomeUnit[]} */
    const chosen = [];
    const chosenIds = new Set();
    for (const page of arrangement.pages)
      for (const item of page) {
        if (item.id.startsWith("tile:")) continue;
        const unit = arranged.get(item.id);
        if (unit === undefined || chosenIds.has(unit.id)) continue;
        chosenIds.add(unit.id);
        chosen.push(unit);
      }
    pinned = chosen;
    others = units.filter((unit) => !chosenIds.has(unit.id)).sort((a, b) => a.name.localeCompare(b.name));
  }
  const entries = new Map(input.entries.map((entry) => [entry.id, entry]));
  const dock = (arrangement === null ? DOCK : arrangement.dock).map((id) => entries.get(id)).filter((entry) => entry !== undefined);
  return {
    pinned: pinned.map((unit) => unit.home()),
    others: others.map((unit) => unit.home()),
    dock: dock.map(appOf),
  };
};

/**
 * A dictionary word, or the English it ships with when the page has no dictionary yet.
 * @param {string} key
 * @param {string} english
 * @param {Record<string, unknown>} [params]
 * @returns {string}
 */
const word = (key, english, params = {}) => {
  const text = t(key, params);
  return text === key ? english : text;
};

/**
 * What an app puts on its tile as one line: its text, with its sub after " · " when the whole
 * fits in 28 characters, cut with an ellipsis past that.
 * @param {TileLive} tile
 * @returns {string}
 */
export const tileLine = (tile) => {
  const text = typeof tile.text === "string" ? tile.text.trim() : "";
  if (text.length === 0) return "";
  const sub = typeof tile.sub === "string" ? tile.sub.trim() : "";
  const full = sub.length > 0 ? text + " · " + sub : text;
  if (full.length <= 28) return full;
  return full.slice(0, 27).trimEnd() + "\u2026";
};

/**
 * What each app has to say on a home, in a few words: new messages (the hub's count per app),
 * missed calls, the tasks left today, and what an app puts on its tile when it has nothing else.
 * @param {{ hub: readonly { id: string, count: number }[], missed: number, tasksLeft: number, tiles?: Readonly<Record<string, TileLive>> }} input
 * @returns {Record<string, string>}
 */
export const homeLive = (input) => {
  /** @type {Record<string, string>} */
  const live = {};
  for (const entry of input.hub) if (entry.count > 0) live[entry.id] = word("home.hub.new", String(entry.count) + " new", { count: entry.count });
  if (input.missed > 0) live.phone = word("home.hub.missed", String(input.missed) + " missed", { count: input.missed });
  if (input.tasksLeft > 0) live.tasks = word("home.hub.left", String(input.tasksLeft) + " left", { count: input.tasksLeft });
  for (const [id, tile] of Object.entries(input.tiles ?? {})) {
    if ((live[id] ?? "").length > 0) continue;
    const line = tileLine(tile);
    if (line.length > 0) live[id] = line;
  }
  return live;
};
