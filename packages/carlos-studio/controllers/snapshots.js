/**
 * Undo around the files a controller writes: the files are recorded before
 * and after `fn`, as one step named `label`.
 */
import { history } from "../host/index.js";
import { fileUriToPath } from "../uri.js";
import { root } from "./fs.js";

/** @param {string} uri */
const fsPath = (uri) => {
  if (uri.startsWith("file:///")) return fileUriToPath(uri, root());
  return `${root()}/${uri.replace(/^\/+/, "")}`;
};

/**
 * Run `fn` with the files at `uris` recorded before and after it, as one undo
 * step named `label`.
 * @template T
 * @param {string} _uri
 * @param {string[]} uris
 * @param {string} label
 * @param {() => T | Promise<T>} fn
 * @returns {Promise<T>}
 */
export const withFileSnapshot = (_uri, uris, label, fn) =>
  history.snapshot(uris.map(fsPath), label, fn);
