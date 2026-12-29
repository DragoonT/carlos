import { Controller } from "@lightstart/light/controller/class";
import { keyedResource } from "@lightstart/light/controller/resource";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, signal } from "@lightstart/light/signals";
import navigation, { LAYER } from "./navigation.js";
import windows from "./windows.js";
import apps from "./apps.js";
import home from "./home.js";
import { backend } from "../lib/backend/index.js";
import { pourPages } from "@carlos/ui/home/arrange.js";
import { depthOf, packTiles } from "@lightstart/components/utils/tile-grid.js";
import photo from "../models/photo.js";
import { foldItems } from "../lib/folders.js";

/** @import { Installed } from "../../../backend/contract.ts" */
/** @import { HomeTile } from "../lib/home.js" */

/** How many tiles across Start is (design/grid/GRID.md). */
export const COLUMNS = 4;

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
  /** Start's pages as this screen holds them: what does not fit a page goes on one after it. @type {import("@lightstart/light/signals").Computed<HomeTile[][]>} */
  pages = computed(() => {
    const steps = this.grid.value.steps;
    return pourPages(home.pages.value, (tiles) => steps === 0 || depthOf(packTiles(tiles.map((tile) => ({ cols: tile.cols, steps: tile.steps, priority: 0 })), COLUMNS)) <= steps);
  });

  constructor() {
    super("start");
  }

  connected() {
    this.$own(navigation.layer({
      priority: LAYER.start,
      back: () => {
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
   * Go to a page: the tiles' by number, All apps after the last.
   * @param {number} index
   */
  goTo(index) {
    const last = this.pages.value.length;
    const next = Math.max(0, Math.min(last, index));
    this.listShown.value = next === last;
    if (next < last) this.page.value = next;
  }

  /** The place Start is at: a page's number, or the number of pages for All apps. @returns {number} */
  place() {
    const last = this.pages.value.length;
    return this.listShown.value ? last : Math.min(this.page.value, last - 1);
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
