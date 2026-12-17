/**
 * @file The person's files an app reaches through the host API. The backend owns the home; this
 * controller keeps its calls together, so a test can stand a fake in, and refuses nothing itself:
 * the path checks are in `lib/host-api.js`, and the backend does the real containment.
 */
import { Controller } from "@lightstart/light/controller/class";
import { backend } from "../lib/backend/index.js";

/** @import { FileRead, FileStat, GameRead, Listing, Place, Storage } from "../../../backend/contract.ts" */

/**
 * The backend's file calls, over another implementation in a test.
 * @typedef {{
 *   places: () => Place[] | Promise<Place[]>,
 *   listDir: (path: string, scope: string) => Listing | Promise<Listing>,
 *   makeDir: (path: string, scope: string) => Listing | Promise<Listing>,
 *   rename: (path: string, name: string, scope: string) => Listing | Promise<Listing>,
 *   remove: (path: string, scope: string) => Listing | Promise<Listing>,
 *   move: (paths: string[], folder: string) => Listing | Promise<Listing>,
 *   copy: (paths: string[], folder: string) => Listing | Promise<Listing>,
 *   readFile: (path: string, as: string, scope: string, range?: { offset: number, length: number } | null) => FileRead | Promise<FileRead>,
 *   writeFile: (path: string, text: string | null, data: string | null, scope: string, part?: { id: string, index: number, last: boolean } | null) => boolean | Promise<boolean>,
 *   stat: (path: string, scope: string) => FileStat | null | Promise<FileStat | null>,
 *   storage: () => Storage | Promise<Storage>,
 *   saveGame: (id: string, data: string) => boolean | Promise<boolean>,
 *   loadGame: (id: string) => GameRead | null | Promise<GameRead | null>,
 *   saveProgress: (id: string, data: string) => boolean | Promise<boolean>,
 *   loadProgress: (id: string) => GameRead | null | Promise<GameRead | null>,
 * }} FilesBackend
 */

class HostFiles extends Controller {
  /** The backend's calls, over another implementation in a test. @type {FilesBackend} */
  api = {
    places: () => backend().call.places(),
    listDir: (path, scope) => backend().call.listDir(path, scope),
    makeDir: (path, scope) => backend().call.makeDir(path, scope),
    rename: (path, name, scope) => backend().call.rename(path, name, scope),
    remove: (path, scope) => backend().call.remove(path, scope),
    move: (paths, folder) => backend().call.move(paths, folder),
    copy: (paths, folder) => backend().call.copy(paths, folder),
    readFile: (path, as, scope, range) => backend().call.readFile(path, as, scope, range ?? null),
    writeFile: (path, text, data, scope, part) => backend().call.writeFile(path, text, data, scope, part ?? null),
    stat: (path, scope) => backend().call.stat(path, scope),
    storage: () => backend().call.storage(),
    saveGame: (id, data) => backend().call.saveGame(id, data),
    loadGame: (id) => backend().call.loadGame(id),
    saveProgress: (id, data) => backend().call.saveProgress(id, data),
    loadProgress: (id) => backend().call.loadProgress(id),
  };

  constructor() {
    super("host-files");
  }

  /** @returns {Place[] | Promise<Place[]>} */
  places() {
    return this.api.places();
  }

  /** @param {string} path @param {string} [scope] @returns {Listing | Promise<Listing>} */
  list(path, scope = "") {
    return this.api.listDir(path, scope);
  }

  /** @param {string} path @param {string} [scope] @returns {Listing | Promise<Listing>} */
  createFolder(path, scope = "") {
    return this.api.makeDir(path, scope);
  }

  /** @param {string} path @param {string} name @param {string} [scope] @returns {Listing | Promise<Listing>} */
  rename(path, name, scope = "") {
    return this.api.rename(path, name, scope);
  }

  /** @param {string} path @param {string} [scope] @returns {Listing | Promise<Listing>} */
  remove(path, scope = "") {
    return this.api.remove(path, scope);
  }

  /** @param {string} path @param {string} as @param {string} [scope] @param {{ offset: number, length: number } | null} [range] @returns {FileRead | Promise<FileRead>} */
  readFile(path, as, scope = "", range = null) {
    return this.api.readFile(path, as, scope, range);
  }

  /** @param {string} path @param {string | null} text @param {string | null} data @param {string} [scope] @param {{ id: string, index: number, last: boolean } | null} [part] @returns {boolean | Promise<boolean>} */
  writeFile(path, text, data, scope = "", part = null) {
    return this.api.writeFile(path, text, data, scope, part);
  }

  /** @param {string} path @param {string} [scope] @returns {FileStat | null | Promise<FileStat | null>} */
  stat(path, scope = "") {
    return this.api.stat(path, scope);
  }

  /** @param {string[]} paths @param {string} folder @returns {Listing | Promise<Listing>} */
  move(paths, folder) {
    return this.api.move(paths, folder);
  }

  /** @param {string[]} paths @param {string} folder @returns {Listing | Promise<Listing>} */
  copy(paths, folder) {
    return this.api.copy(paths, folder);
  }

  /** @returns {Storage | Promise<Storage>} */
  storage() {
    return this.api.storage();
  }

  /** @param {string} id @param {string} data @returns {boolean | Promise<boolean>} */
  saveGame(id, data) {
    return this.api.saveGame(id, data);
  }

  /** @param {string} id @returns {GameRead | null | Promise<GameRead | null>} */
  loadGame(id) {
    return this.api.loadGame(id);
  }

  /** @param {string} id @param {string} data @returns {boolean | Promise<boolean>} */
  saveProgress(id, data) {
    return this.api.saveProgress(id, data);
  }

  /** @param {string} id @returns {GameRead | null | Promise<GameRead | null>} */
  loadProgress(id) {
    return this.api.loadProgress(id);
  }
}

export default new HostFiles();
