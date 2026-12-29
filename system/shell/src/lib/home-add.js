/**
 * @file What the Add sheet lists: the live tiles in their own order and the apps not on a page, a
 * folder once for the apps it holds, both filtered by name without case or accents. Pure: no DOM,
 * no signals, no backend.
 */
import { t } from "@lightstart/i18n";
import { FOLDER_PREFIX } from "./home-apps.js";
import { foldItems } from "./folders.js";

/** @import { App } from "../../../backend/contract.ts" */
/** @import { HomeEntry } from "../lib/home.js" */

/**
 * @typedef {{ id: string, name: string, hint: string, glyph: string, here: boolean }} AddLiveRow
 * @typedef {{ id: string, name: string, caption: string, items: HomeEntry[] }} HomeFolder
 * @typedef {{ id: string, name: string, record?: App, folder?: HomeFolder }} AddAppRow
 * @typedef {{
 *   entries: readonly HomeEntry[],
 *   holds: (id: string) => boolean,
 *   unitOf?: (id: string) => string,
 *   folders?: readonly HomeFolder[],
 *   query?: string,
 *   nameOf?: (key: string) => string,
 * }} AddRowsInput
 * @typedef {{ live: AddLiveRow[], apps: AddAppRow[] }} AddRows
 */

/** The live tiles in the order the sheet lists them, with their glyphs and word keys. */
const LIVE = Object.freeze([
  Object.freeze({ id: "tile:me", name: "home.add.me", hint: "home.add.meHint", glyph: "os-user" }),
  Object.freeze({ id: "tile:messages", name: "home.add.messages", hint: "home.add.messagesHint", glyph: "os-message" }),
  Object.freeze({ id: "tile:today", name: "home.add.today", hint: "home.add.todayHint", glyph: "os-app-tasks" }),
  Object.freeze({ id: "tile:player", name: "home.add.player", hint: "home.add.playerHint", glyph: "os-music" }),
  Object.freeze({ id: "tile:weather", name: "home.add.weather", hint: "home.add.weatherHint", glyph: "os-sun" }),
]);

/**
 * A name as the search reads it: no accents and no case.
 * @param {string} text
 * @returns {string}
 */
const plain = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/**
 * The sheet's rows for a query.
 * @param {AddRowsInput} input
 * @returns {AddRows}
 */
export const addRows = (input) => {
  const nameOf = input.nameOf ?? ((key) => t(key));
  const needle = plain((input.query ?? "").trim());
  const matches = (/** @type {string} */ name) => needle.length === 0 || plain(name).includes(needle);
  const live = LIVE.map((tile) => ({
    id: tile.id,
    name: nameOf(tile.name),
    hint: nameOf(tile.hint),
    glyph: tile.glyph,
    here: input.holds(tile.id),
  })).filter((row) => matches(row.name));

  const folders = input.folders ?? foldItems(input.entries, (entry) => entry.record).folders;
  const folded = new Set(folders.flatMap((folder) => folder.items.map((entry) => entry.id)));
  const unitOf = input.unitOf ?? ((id) => id);
  const rows = [
    ...input.entries
      .filter((entry) => !folded.has(entry.id) && !input.holds(unitOf(entry.id)))
      .map((entry) => ({ id: entry.id, name: entry.record.name, record: entry.record })),
    ...folders
      .map((folder) => ({ id: FOLDER_PREFIX + folder.id, name: folder.name, folder }))
      .filter((row) => !input.holds(row.id)),
  ];
  const apps = rows.filter((row) => matches(row.name)).sort((a, b) => a.name.localeCompare(b.name));
  return { live, apps };
};
