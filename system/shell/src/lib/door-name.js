/**
 * @file What a door on Start is called, in the person's language: carlOS's own apps by the
 * dictionary, every other app by its record's name.
 */
import { t } from "@lightstart/i18n";

/** @import { Door } from "./home.js" */

/** @type {Readonly<Record<string, string>>} */
const WORDS = Object.freeze({
  store: "home.tile.store",
  games: "home.tile.games",
  files: "home.tile.files",
  gallery: "home.tile.gallery",
  settings: "home.tile.settings",
  tasks: "home.tile.tasks",
  music: "home.tile.music",
  phone: "home.start.phone",
  browser: "home.start.browser",
  messages: "home.start.messages",
  camera: "home.start.camera",
});

/** @param {Door} door @returns {string} */
export const doorName = (door) => {
  const key = Object.hasOwn(WORDS, door.app) ? WORDS[door.app] : undefined;
  return key === undefined ? door.name : t(key);
};
