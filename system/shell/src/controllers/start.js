import { Controller } from "@lightstart/light/controller/class";
import { keyedResource } from "@lightstart/light/controller/resource";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, signal } from "@lightstart/light/signals";
import navigation, { LAYER } from "./navigation.js";
import windows from "./windows.js";
import apps from "./apps.js";
import { backend } from "../lib/backend/index.js";
import { HOME } from "../lib/home.js";
import { fillStartTiles } from "../lib/installed.js";
import call from "../models/call.js";
import preferences from "./preferences.js";
import photo from "../models/photo.js";
import { foldItems } from "../lib/folders.js";

/** @import { HomeRuns, HomeSuggestion, Installed } from "../../../backend/contract.ts" */

/** An entry in All apps: an app, an installed app, or a folder of installed apps (lib/folders.js). @typedef {{ name: string, app?: string, installed?: Installed, folder?: { id: string, caption: string, entries: ListEntry[] } }} ListEntry */

class Start extends Controller {
  listShown = signal(false);
  /** The folder All apps shows instead of its list, or "" for none. @type {import("@lightstart/light/signals").Signal<string>} */
  folder = signal("");
  /** @type {import("@lightstart/light/signals").Signal<HomeSuggestion | null>} */
  suggested = signal(/** @type {HomeSuggestion | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<HomeRuns | null>} */
  runs = signal(/** @type {HomeRuns | null} */ (null));
  workshop = signal(false);
  /** @type {import("@lightstart/light/model/binder").LiveRows<import("../../../backend/contract.ts").CallLogEntry>} */
  missedRows = /** @type {import("@lightstart/light/model/binder").LiveRows<import("../../../backend/contract.ts").CallLogEntry>} */ (/** @type {unknown} */ (liveRows(this, call, () => ({ where: { missed: true } }))));
  /** The calls missed since Phone was last opened. @type {import("@lightstart/light/signals").Computed<number>} */
  missedCalls = computed(() => {
    const seen = preferences.saved.value?.callsSeenAt ?? 0;
    return this.missedRows.value.filter((entry) => entry.at > seen).length;
  });
  /** @type {import("@lightstart/light/model/binder").LiveRows<import("../../../backend/contract.ts").PhotoEntry>} */
  newestPhoto = /** @type {import("@lightstart/light/model/binder").LiveRows<import("../../../backend/contract.ts").PhotoEntry>} */ (/** @type {unknown} */ (liveRows(this, photo, () => ({ order: "-takenAt", limit: 1 }))));
  thumbs = keyedResource((name) => backend().call.photoThumbs([name]).then(([thumb]) => (thumb !== undefined && typeof thumb.data === "string" ? thumb.data : "")), { name: "start.thumb", ready: false, eager: true });
  /** The newest picture's thumbnail, for the Gallery tile; "" without one. @type {import("@lightstart/light/signals").Computed<string>} */
  latestPhoto = computed(() => {
    const newest = this.newestPhoto.value[0];
    return newest === undefined ? "" : this.thumbs.get(newest.name).value.value ?? "";
  });
  /** @type {import("@lightstart/light/signals").Signal<{ unit: number, step: number, out: number }>} */
  grid = signal({ unit: 0, step: 0, out: 0 });
  tiles = computed(() => fillStartTiles(HOME, apps.installed.value, /** @type {Record<string, import("../lib/home.js").TileLive>} */ (preferences.saved.value?.gameTiles ?? {})));

  constructor() {
    super("start");
  }

  connected() {
    const on = backend().on;
    this.$own(on("suggested", (value) => {
      this.suggested.value = value !== null && typeof value.offer === "string" ? value : null;
    }));
    this.$own(on("runs", (value) => {
      this.runs.value = value !== null && typeof value.distance === "number" ? value : null;
    }));
    this.$own(on("workshop", (value) => {
      this.workshop.value = value === true;
    }));
    this.$own(navigation.layer({
      priority: LAYER.start,
      back: () => {
        if (!this.listShown.value) return false;
        if (this.folder.value.length > 0) this.folder.value = "";
        else this.listShown.value = false;
        return true;
      },
      home: () => {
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
