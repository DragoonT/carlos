/**
 * @file The installed apps' place in the shell: the id a window knows them by (`app:<id>`, which a
 * shell app's id can never be), the entry a window opens with, the list All apps reads, and the
 * text colour for an app's colour.
 */
import { textFor } from "./bars.js";
import { MIN_HEIGHT, MIN_WIDTH } from "./desktop.js";

/** @import { Installed } from "../../../backend/contract.ts" */

export const DEFAULT_WIDTH = 1200;
export const DEFAULT_HEIGHT = 860;
/** A phone-only app's window on a desktop: a phone's shape, not resizable. */
export const PHONE_WINDOW_WIDTH = 412;
export const PHONE_WINDOW_HEIGHT = 860;

/**
 * @typedef {{
 *   name: string,
 *   width: number,
 *   height: number,
 *   maximized?: boolean,
 *   route?: string,
 *   minWidth?: number,
 *   minHeight?: number,
 *   resizable?: boolean,
 * }} WindowEntry
 */

/**
 * @typedef {{ name: string, app?: string, installed?: Installed }} AppListEntry
 */

/**
 * @typedef {{ id: string, name: string }} NamedApp
 */

/**
 * @param {string} id
 * @returns {string}
 */
export const windowId = (id) => "app:" + id;

/**
 * The installed app's id a window id names, else null.
 * @param {string} id
 * @returns {string | null}
 */
export const idOfWindow = (id) => (id.startsWith("app:") ? id.slice(4) : null);

/**
 * @param {string} id
 * @param {readonly Installed[]} installed
 * @returns {Installed | null}
 */
export const appOfWindow = (id, installed) => {
  const appId = idOfWindow(id);
  return appId === null ? null : installed.find((entry) => entry.id === appId) ?? null;
};

/**
 * The window an installed app opens: its record's size, else the shell's default. On a desktop an
 * app whose `layouts` lacks `desktop` opens in a phone-shaped window that does not resize and has
 * no maximise; its minimum size is the record's, else the shell's.
 * @param {Installed} record
 * @param {"phone" | "desktop"} [mode]
 * @returns {WindowEntry}
 */
export const windowEntry = (record, mode = "phone") => {
  const minWidth = record.window?.minWidth ?? MIN_WIDTH;
  const minHeight = record.window?.minHeight ?? MIN_HEIGHT;
  if (mode === "desktop" && !record.layouts.includes("desktop"))
    return { name: record.name, width: PHONE_WINDOW_WIDTH, height: PHONE_WINDOW_HEIGHT, minWidth, minHeight, resizable: false };
  return {
    name: record.name,
    width: record.window?.width ?? DEFAULT_WIDTH,
    height: record.window?.height ?? DEFAULT_HEIGHT,
    minWidth,
    minHeight,
    resizable: record.window?.resizable !== false,
  };
};

/**
 * Where a window's frame loads: its origin, plus the route it was opened at when it has one. In a
 * tab an app is a folder of the page's build (`/apps/files/`), where a deep path would reach the
 * page's own server rather than the app, so the route rides in the query (`?__route=`), which the
 * route script `@carlos/build` adds to the shell's copy puts back as its path.
 * @param {string} origin
 * @param {string | null} [route]
 * @returns {string}
 */
export const addressOf = (origin, route) => {
  if (route === null || route === undefined || route.length === 0) return origin;
  if (origin.startsWith("/")) return origin.replace(/\/*$/, "/") + "?__route=" + encodeURIComponent(route);
  return origin.replace(/\/+$/, "") + route;
};

/**
 * Every app people see in a list: the shell's own, then the installed ones, by name.
 * @param {readonly NamedApp[]} shell
 * @param {readonly Installed[]} installed
 * @returns {AppListEntry[]}
 */
export const appList = (shell, installed) =>
  [
    ...shell.map((app) => ({ name: app.name, app: app.id })),
    ...installed.map((record) => ({ name: record.name, installed: record })),
  ].sort((a, b) => a.name.localeCompare(b.name));

/**
 * Dark or light text that reads on an app's colour.
 * @param {string} colour
 * @returns {string}
 */
export const textOn = (colour) => {
  const match = /^#([0-9a-f]{6})$/i.exec(colour.trim());
  if (match === null) return "#ffffff";
  const value = match[1];
  const rgb = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return textFor("rgb(" + rgb.join(", ") + ")");
};
