import { Controller } from "@lightstart/light/controller/class";
import { keyedResource } from "@lightstart/light/controller/resource";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, signal } from "@lightstart/light/signals";
import navigation, { LAYER } from "./navigation.js";
import windows from "./windows.js";
import apps from "./apps.js";
import home from "./home.js";
import player from "./player.js";
import { backend } from "../lib/backend/index.js";
import { changeArrangement, nextSize, pourPages, settlePages } from "@carlos/ui/home/arrange.js";
import { depthOf, packTiles } from "@lightstart/components/utils/tile-grid.js";
import photo from "../models/photo.js";
import { foldItems } from "../lib/folders.js";
import { DOCK } from "../lib/home-apps.js";
import { doorOf, sizeOf, sizesOf } from "../lib/home.js";
import { withLive } from "../lib/home-live.js";

/** @import { Installed } from "../../../backend/contract.ts" */
/** @import { Arrangement, HomeChange, HomeItem } from "@carlos/ui/home/arrange.js" */
/** @import { DockApp, HomeTile } from "../lib/home.js" */

/** How many tiles across Start is (design/grid/GRID.md). */
export const COLUMNS = 4;

/** An item on Start: its id, and whether the one in the dock is meant. @typedef {{ id: string, dock: boolean }} StartItem */

/** An entry in All apps: an app, an installed app, or a folder of installed apps (lib/folders.js). @typedef {{ name: string, app?: string, installed?: Installed, folder?: { id: string, caption: string, entries: ListEntry[] } }} ListEntry */

class Start extends Controller {
  listShown = signal(false);
  /** The folder All apps shows instead of its list, or "" for none. @type {import("@lightstart/light/signals").Signal<string>} */
  folder = signal("");
  /** The page of tiles Start is on, from 0. @type {import("@lightstart/light/signals").Signal<number>} */
  page = signal(0);
  /** @type {import("@lightstart/light/model/binder").LiveRows<import("../../../backend/contract.ts").PhotoEntry>} */
  newestPhoto = /** @type {import("@lightstart/light/model/binder").LiveRows<import("../../../backend/contract.ts").PhotoEntry>} */ (/** @type {unknown} */ (liveRows(this, photo, () => ({ order: "-takenAt", limit: 1 }))));
  thumbs = keyedResource((name) => backend().call.photoThumbs([name]).then(([thumb]) => (thumb !== undefined && typeof thumb.data === "string" ? thumb.data : "")), { name: "start.thumb", ready: false, eager: true });
  /** The newest picture's thumbnail, for the Gallery tile; "" without one. @type {import("@lightstart/light/signals").Computed<string>} */
  latestPhoto = computed(() => {
    const newest = this.newestPhoto.value[0];
    return newest === undefined ? "" : this.thumbs.get(newest.name).value.value ?? "";
  });
  /** The grid as a page measured it: a tile's side, a step, and how many steps a page holds (0 until one is drawn). @type {import("@lightstart/light/signals").Signal<{ unit: number, step: number, steps: number }>} */
  grid = signal({ unit: 0, step: 0, steps: 0 });
  /** Whether the person is arranging Start: the pages step back and a tap marks a tile. @type {import("@lightstart/light/signals").Signal<boolean>} */
  arranging = signal(false);
  /** The item that is marked, with what can be done to it. @type {import("@lightstart/light/signals").Signal<StartItem | null>} */
  held = signal(/** @type {StartItem | null} */ (null));
  /** The item under the finger, off its page. @type {import("@lightstart/light/signals").Signal<StartItem | null>} */
  lifted = signal(/** @type {StartItem | null} */ (null));
  /** Where the lifted item would go: the pages are drawn as if it had. @type {import("@lightstart/light/signals").Signal<HomeChange | null>} */
  going = signal(/** @type {HomeChange | null} */ (null));
  /** The app All apps shows a menu for. @type {import("@lightstart/light/signals").Signal<{ id: string, name: string } | null>} */
  menu = signal(/** @type {{ id: string, name: string } | null} */ (null));
  /** Whether the last change could not be saved. @type {import("@lightstart/light/signals").Signal<boolean>} */
  failed = signal(false);
  /** The arrangement as this screen holds it: what does not fit a page goes on one after it. @type {import("@lightstart/light/signals").Computed<Arrangement>} */
  screen = computed(() => ({
    version: 1,
    pages: pourPages(home.items.value, (items) => this._fits(home.tiles(items))),
    dock: [...(home.arrangement.value?.dock ?? DOCK)],
  }));
  /** The same with the lifted item where it would go. @type {import("@lightstart/light/signals").Computed<Arrangement>} */
  shown = computed(() => {
    const going = this.going.value;
    if (going === null) return this.screen.value;
    const next = changeArrangement(this.screen.value, going);
    return { ...next, pages: this._settle(next.pages) };
  });
  /** Start's pages as tiles. @type {import("@lightstart/light/signals").Computed<HomeTile[][]>} */
  pages = computed(() => {
    const pages = this.shown.value.pages.map((items) => home.tiles(items)).filter((tiles) => tiles.length > 0);
    const first = pages[0] ?? [];
    const live = withLive(first, {
      workout: home.workout.value,
      lines: home.live.value,
      playing: player.hasTrack.value && player.playing.value,
      fits: (tiles) => this._fits([...tiles]),
    });
    // The live blocks take their room from Today and the player; what still does not fit goes on.
    return live === first ? (pages.length > 0 ? pages : [[]]) : [...pourPages([live], (tiles) => this._fits(tiles)), ...pages.slice(1)];
  });
  /** The dock, with a lifted app where it would go. @type {import("@lightstart/light/signals").Computed<DockApp[]>} */
  dock = computed(() => {
    if (this.going.value === null) return home.dock.value;
    const now = new Map(home.dock.value.map((entry) => [entry.door.app, entry]));
    const entries = new Map(home.entries.value.map((entry) => [entry.id, entry]));
    return this.shown.value.dock.flatMap((id) => {
      const entry = entries.get(id);
      return now.has(id) ? [/** @type {DockApp} */ (now.get(id))] : entry === undefined ? [] : [{ door: doorOf(entry.record, null), count: 0 }];
    });
  });

  constructor() {
    super("start");
  }

  connected() {
    this.$own(navigation.layer({
      priority: LAYER.start,
      back: () => {
        if (this.menu.value !== null) {
          this.menu.value = null;
          return true;
        }
        if (this.arranging.value) {
          this.done();
          return true;
        }
        if (!this.listShown.value) {
          if (this.page.value === 0) return false;
          this.page.value = 0;
          return true;
        }
        if (this.folder.value.length > 0) this.folder.value = "";
        else this.listShown.value = false;
        return true;
      },
      home: () => {
        this.menu.value = null;
        if (this.arranging.value) {
          this.done();
          return;
        }
        // Home from an app goes back to the page it was opened from; from Start itself, to the first.
        if (windows.front.peek() === null) this.page.value = 0;
        this.listShown.value = false;
        this.folder.value = "";
      },
    }));
    return null;
  }

  /** All apps by name, a folder's apps as one entry holding them. @returns {ListEntry[]} */
  listEntries() {
    const all = /** @type {ListEntry[]} */ (apps.list.value);
    const { folders, loose } = foldItems(all, (entry) => entry.installed ?? { id: entry.app ?? "", name: entry.name });
    return [...loose, ...folders.map((folder) => ({ name: folder.name, folder: { id: folder.id, caption: folder.caption, entries: folder.items } }))].sort((a, b) => a.name.localeCompare(b.name));
  }

  /** The folder All apps shows, or null. @returns {ListEntry | null} */
  openFolder() {
    const id = this.folder.value;
    return id.length === 0 ? null : (this.listEntries().find((entry) => entry.folder?.id === id) ?? null);
  }

  /** Show a folder's page in All apps. @param {string} id */
  showFolder(id) {
    this.folder.value = id;
    this.listShown.value = true;
  }

  showList() {
    this.listShown.value = true;
  }

  showTiles() {
    this.listShown.value = false;
  }

  /**
   * Go to a page: the tiles' by number, then All apps, or, while arranging, an empty page to put a
   * tile on.
   * @param {number} index
   */
  goTo(index) {
    const last = this.pages.value.length;
    const next = Math.max(0, Math.min(last, index));
    if (this.arranging.value) {
      this.page.value = next;
      return;
    }
    this.listShown.value = next === last;
    if (next < last) this.page.value = next;
  }

  /** The place Start is at: a page's number, or the number of pages for what comes after them. @returns {number} */
  place() {
    const last = this.pages.value.length;
    if (this.arranging.value) return Math.min(this.page.value, last);
    return this.listShown.value ? last : Math.min(this.page.value, last - 1);
  }

  /** @param {HomeTile[]} tiles */
  _fits(tiles) {
    const steps = this.grid.value.steps;
    return steps === 0 || depthOf(packTiles(tiles.map((tile) => ({ cols: tile.cols, steps: tile.steps, priority: 0 })), COLUMNS)) <= steps;
  }

  /** @param {HomeItem[][]} pages */
  _settle(pages) {
    return settlePages(pages, (items) => this._fits(home.tiles(items)));
  }

  /** Begin arranging, or go on with it, with this item marked. @param {string} id @param {boolean} dock */
  arrange(id, dock) {
    this.folder.value = "";
    this.listShown.value = false;
    if (!this.arranging.value) this.page.value = Math.min(this.page.value, this.pages.value.length - 1);
    this.arranging.value = true;
    this.held.value = { id, dock };
  }

  /** End arranging; every change is already kept. */
  done() {
    this.putBack();
    this.arranging.value = false;
    this.held.value = null;
    this.failed.value = false;
    home.removed.value = null;
    this.page.value = Math.min(this.page.value, this.pages.value.length - 1);
  }

  /** @param {string} id @param {boolean} dock */
  lift(id, dock) {
    this.held.value = { id, dock };
    this.lifted.value = { id, dock };
  }

  /** Draw the pages with the lifted item in a place, and stay on the page it is on. @param {HomeChange} change */
  showPlace(change) {
    if (JSON.stringify(this.going.peek()) === JSON.stringify(change)) return;
    this.going.value = change;
    if (change.dock === undefined) this._goToItem(change.id);
  }

  /** @param {string} id */
  _goToItem(id) {
    const at = this.pages.value.findIndex((tiles) => tiles.some((tile) => tile.id === id));
    if (at >= 0) this.page.value = at;
  }

  /** The lifted item was let go: it stays where it was shown. */
  async drop() {
    const change = this.going.peek();
    const saved = change === null ? null : this.change(change);
    if (change !== null) this.held.value = { id: change.id, dock: change.dock !== undefined };
    this.lifted.value = null;
    this.going.value = null;
    await saved;
  }

  /** The lifted item goes back to where it was. */
  putBack() {
    this.lifted.value = null;
    this.going.value = null;
  }

  /** Make a change to what this screen shows, and keep it. @param {HomeChange} change @returns {Promise<boolean>} */
  async change(change) {
    this.failed.value = false;
    try {
      return await home.change(change, { base: this.screen.peek(), settle: (pages) => this._settle(pages) });
    } catch (error) {
      this.failed.value = true;
      void backend().log("warn", "start: " + (error instanceof Error ? error.message : String(error)));
      return false;
    }
  }

  /** @param {string} id @param {boolean} dock */
  async remove(id, dock) {
    this.held.value = null;
    await this.change({ do: "remove", id, ...(dock ? { from: "dock" } : {}) });
  }

  /** The next size an item may take. @param {string} id */
  async resize(id) {
    const item = this.screen.peek().pages.flat().find((candidate) => candidate.id === id);
    if (item !== undefined) await this.change({ do: "resize", id, size: nextSize(sizesOf(id), sizeOf(item)) });
    this._goToItem(id);
  }

  /** Move an item one place earlier or later, for a hand without a finger. @param {string} id @param {boolean} dock @param {-1 | 1} way */
  async step(id, dock, way) {
    this.held.value = { id, dock };
    if (dock) {
      const at = this.screen.peek().dock.indexOf(id) + way;
      if (at >= 0 && at < this.screen.peek().dock.length) await this.change({ do: "move", id, from: "dock", dock: at });
      return;
    }
    const tiles = this.pages.peek().flat().filter((tile) => !tile.id.startsWith("live:"));
    const at = tiles.findIndex((tile) => tile.id === id);
    const beside = tiles[at + way];
    if (at < 0 || (beside === undefined && way < 0)) return;
    if (beside === undefined) await this.change({ do: "move", id, page: "new" });
    else await this.change({ do: "move", id, [way < 0 ? "before" : "after"]: beside.id });
    this._goToItem(id);
  }

  /** Put something new on the page that shows, at its end. @param {HomeChange} change @returns {Promise<boolean>} */
  async add(change) {
    const page = this.pages.peek()[this.place()];
    const last = page?.filter((tile) => !tile.id.startsWith("live:")).at(-1);
    const added = await this.change({ ...change, ...(last === undefined ? { page: "new" } : { after: last.id }) });
    this._goToItem(change.id);
    return added;
  }

  /** Whether an app or a folder has a tile of its own. @param {string} id @returns {boolean} */
  pinned(id) {
    return home.items.value.some((page) => page.some((item) => item.id === id));
  }

  /** @param {string} id @param {string} name */
  openMenu(id, name) {
    this.menu.value = { id, name };
  }

  /** Pin to Start, or Remove from Start, from All apps. @param {string} id */
  async togglePin(id) {
    this.menu.value = null;
    await this.change({ do: this.pinned(id) ? "remove" : "add", id });
    home.removed.value = null;
  }

  /** Whether an item has more than one size. @param {string} id @returns {boolean} */
  resizes(id) {
    return sizesOf(id).length > 1;
  }

  /** @param {string} id */
  launch(id) {
    void apps.launch(id);
  }

  /** @param {string} url */
  async openUrl(url) {
    windows.open("browser");
    const { default: browser } = await import("./browser.js");
    browser.openUrl(url);
  }

  async search() {
    const { default: search } = await import("./search.js");
    search.open();
  }
}

export default new Start();
