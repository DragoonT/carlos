/**
 * @file The home's controller: one arrangement, and every value a home shows. Metro reads it
 * directly, and the host API passes the same values to a home package (docs/homes.md). The pages
 * are not cut to the screen here; the view does that with the grid it measured.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, signal } from "@lightstart/light/signals";
import { changeArrangement, readArrangement } from "@carlos/ui/home/arrange.js";
import { DOCK, FOLDER_PREFIX, homeApps, homeLive } from "../lib/home-apps.js";
import { LIVE_TILES, countsOf, defaultItems, doorOf, tilesOf } from "../lib/home.js";
import { foldItems } from "../lib/folders.js";
import { lockLines } from "../lib/lock-lines.js";
import { lockMusic } from "../lib/lock-music.js";
import call from "../models/call.js";
import apps from "./apps.js";
import device from "./device.js";
import hub from "./hub.js";
import look from "./look.js";
import notifications from "./notifications.js";
import player from "./player.js";
import preferences from "./preferences.js";
import system from "./system.js";
import tasks from "./tasks.js";
import weather from "./weather.js";

/** @import { CallLogEntry } from "../../../backend/contract.ts" */
/** @import { Arrangement, HomeChange, HomeItem } from "@carlos/ui/home/arrange.js" */
/** @import { DockApp, HomeEntry, HomeTile, TileLive } from "../lib/home.js" */
/** @import { LockMusic } from "../lib/lock-music.js" */

/** How long after a save the row is asked whether it has the change, and how many times. */
const KEPT_MS = 400;
const KEPT_TRIES = 8;

/** @typedef {import("../lib/home.js").HomeWorkout} HomeWorkout */
/** @typedef {import("../lib/home.js").HomeLiveLine} HomeLiveLine */
/** @typedef {{ workout: (action: "pause" | "resume" | "lap") => Promise<boolean>, live: (app: string, action: string) => void, notice: (app: string) => boolean }} HomeActions */

class Home extends Controller {
  /** @type {import("@lightstart/light/model/binder").LiveRows<CallLogEntry>} */
  missedRows = /** @type {import("@lightstart/light/model/binder").LiveRows<CallLogEntry>} */ (/** @type {unknown} */ (liveRows(this, call, () => ({ where: { missed: true } }))));
  /** The calls missed since Phone was last opened. @type {import("@lightstart/light/signals").Computed<number>} */
  missedCalls = computed(() => {
    const seen = preferences.saved.value?.callsSeenAt ?? 0;
    return this.missedRows.value.filter((entry) => entry.at > seen).length;
  });
  /** The shell's apps, then the installed ones a home can show. @type {import("@lightstart/light/signals").Computed<HomeEntry[]>} */
  entries = computed(() => [
    ...apps.shell.value.map((record) => ({ id: record.id, record, start: false })),
    ...apps.installed.value.filter((record) => record.kind !== "lockscreen" && record.kind !== "home").map((record) => ({ id: record.id, record, start: record.start })),
  ]);
  /** The change being saved, shown until the row says the same. @type {import("@lightstart/light/signals").Signal<Arrangement | null>} */
  _saving = signal(/** @type {Arrangement | null} */ (null));
  /** @type {ReturnType<typeof setTimeout> | null} */
  _keeping = null;
  /** What Undo brings back after a removal, and what was removed. @type {import("@lightstart/light/signals").Signal<{ id: string, arrangement: Arrangement } | null>} */
  removed = signal(/** @type {{ id: string, arrangement: Arrangement } | null} */ (null));
  /** The person's arrangement, or null until they first change it. @type {import("@lightstart/light/signals").Computed<Arrangement | null>} */
  arrangement = computed(() => this._saving.value ?? readArrangement(preferences.saved.value?.homeArrangement));
  /** The home's pages as items, not cut to the screen: the arrangement's, or Start's default. @type {import("@lightstart/light/signals").Computed<HomeItem[][]>} */
  items = computed(() => {
    const arrangement = this.arrangement.value;
    if (arrangement !== null) return arrangement.pages;
    /** @type {string[]} */
    const started = [];
    for (const record of apps.installed.value) {
      if (record.start !== true) continue;
      const id = this.unitOf(record.id);
      if (!started.includes(id)) started.push(id);
    }
    return [defaultItems(started)];
  });
  /** The home's pages as tiles, not cut to the screen. @type {import("@lightstart/light/signals").Computed<HomeTile[][]>} */
  pages = computed(() => {
    const pages = this.items.value.map((page) => this.tiles(page)).filter((page) => page.length > 0);
    return pages.length > 0 ? pages : [[]];
  });
  /** What waits on each app: the hub's count, missed calls, tasks left and waiting notices. @type {import("@lightstart/light/signals").Computed<Record<string, number>>} */
  counts = computed(() => {
    const state = tasks.state.value;
    return countsOf({
      hub: hub.summary.value.apps,
      missed: this.missedCalls.value,
      tasksLeft: Math.max(0, state.total - state.done),
      notices: notifications.items.value,
      known: new Set(this.entries.value.map((entry) => entry.id)),
    });
  });
  /** The dock's apps, in the arrangement's order or the default four. @type {import("@lightstart/light/signals").Computed<DockApp[]>} */
  dock = computed(() => {
    const entries = this.entries.value;
    const byId = new Map(entries.map((entry) => [entry.id, entry]));
    const arrangement = this.arrangement.value;
    const picked = (arrangement === null ? DOCK : arrangement.dock).map((id) => byId.get(id)).filter((entry) => entry !== undefined);
    const counts = this.counts.value;
    return picked.map((entry) => {
      const count = counts[entry.id] ?? 0;
      const door = doorOf(entry.record, null, count);
      return { door: { ...door, mark: door.markOnDark }, count };
    });
  });

  /** The running workout, as the lock and a home draw it; the host API keeps it. @type {import("@lightstart/light/signals").Signal<HomeWorkout | null>} */
  workout = signal(/** @type {HomeWorkout | null} */ (null));
  /** The apps' live lines, then a line for each app whose notifications wait; the host API keeps them. @type {import("@lightstart/light/signals").Signal<HomeLiveLine[]>} */
  live = signal(/** @type {HomeLiveLine[]} */ ([]));
  /** What can be done to a workout and a live line, which the host API gives. @type {HomeActions | null} */
  actions = null;

  constructor() {
    super("home");
  }

  connected() {
    this.$own(() => {
      if (this._keeping !== null) clearTimeout(this._keeping);
    });
    return null;
  }

  /** Items as the tiles the home draws; Today is out while it has no task. @param {readonly HomeItem[]} items @returns {HomeTile[]} */
  tiles(items) {
    const live = /** @type {Record<string, TileLive>} */ (preferences.saved.value?.gameTiles ?? {});
    const hasToday = tasks.today.value.length > 0;
    return tilesOf(items, { entries: this.entries.value, live, counts: this.counts.value }).filter((tile) => hasToday || tile.id !== "tile:today");
  }

  /** What stands for an app on a home: its folder's id when its record names one, else its own. @param {string} id @returns {string} */
  unitOf(id) {
    const { folders } = foldItems(this.entries.value, (entry) => entry.record);
    const folder = folders.find((candidate) => candidate.items.some((entry) => entry.id === id));
    return folder === undefined ? id : FOLDER_PREFIX + folder.id;
  }

  /** Whether an item is on a page of the home, by itself or in its folder. @param {string} id @returns {boolean} */
  holds(id) {
    const unit = this.unitOf(id);
    return this.items.value.some((page) => page.some((item) => item.id === id || item.id === unit));
  }

  /**
   * The arrangement a change starts from: the person's, or, for the first change, what is on screen.
   * A home package shows the apps in its own order, so there the live tiles Metro has go first.
   * @param {"tiles" | "package"} [home]
   * @returns {Arrangement}
   */
  base(home = "tiles") {
    const arrangement = this.arrangement.peek();
    if (arrangement !== null) return arrangement;
    if (home === "tiles") return { version: 1, pages: this.items.peek(), dock: [...DOCK] };
    const live = /** @type {HomeItem[]} */ (this.items.peek().flat().filter((item) => LIVE_TILES[item.id] !== undefined).map((item) => ({ id: item.id })));
    return { version: 1, pages: [[...live, ...this.listed().pinned.map((app) => ({ id: app.id }))]], dock: [...DOCK] };
  }

  /**
   * Make one change and keep it. `base` is the arrangement it starts from when that is not the
   * saved one, and `settle` what a home does to the pages after it (Metro's keep to the screen).
   * @param {HomeChange} change
   * @param {{ base?: Arrangement, settle?: (pages: HomeItem[][]) => HomeItem[][] }} [options]
   * @returns {Promise<boolean>} whether anything changed
   */
  async change(change, { base = this.base(), settle } = {}) {
    const changed = changeArrangement(base, change);
    if (changed === base) return false;
    this.removed.value = change.do === "remove" ? { id: change.id, arrangement: base } : null;
    await this._keep(settle === undefined ? changed : { ...changed, pages: settle(changed.pages) });
    return true;
  }

  /** Bring back what was last removed. */
  async undo() {
    const removed = this.removed.peek();
    if (removed === null) return;
    this.removed.value = null;
    await this._keep(removed.arrangement);
  }

  /** @param {Arrangement} arrangement */
  async _keep(arrangement) {
    this._saving.value = arrangement;
    try {
      await preferences.save({ homeArrangement: arrangement });
      if (this._saving.peek() === arrangement) this._yield(arrangement, KEPT_TRIES);
    } catch (error) {
      if (this._saving.peek() === arrangement) this._saving.value = null;
      throw error;
    }
  }

  /**
   * The saved row takes over from the change once it says the same. It is asked a moment after the
   * save, not at once: a row that has yet to hear of two quick changes can match the second by
   * being older than both.
   * @param {Arrangement} arrangement
   * @param {number} tries
   */
  _yield(arrangement, tries) {
    if (this._keeping !== null) clearTimeout(this._keeping);
    this._keeping = setTimeout(() => {
      this._keeping = null;
      if (this._saving.peek() !== arrangement) return;
      const same = JSON.stringify(readArrangement(preferences.saved.peek()?.homeArrangement)) === JSON.stringify(readArrangement(arrangement));
      if (same || tries <= 1) this._saving.value = null;
      else this._yield(arrangement, tries - 1);
    }, KEPT_MS);
  }

  /** An app was installed: it goes to the end of an arrangement the person already has. @param {string} id */
  async installed(id) {
    if (this.arrangement.peek() === null || this.holds(id)) return;
    await this.change({ do: "add", id: this.unitOf(id) });
    this.removed.value = null;
  }

  /** An app was uninstalled: it leaves the pages and the dock. @param {string} id */
  async uninstalled(id) {
    const arrangement = this.arrangement.peek();
    if (arrangement === null) return;
    const next = changeArrangement(changeArrangement(arrangement, { do: "remove", id }), { do: "remove", id, from: "dock" });
    if (next !== arrangement) await this._keep(next);
  }

  /** The lines a home draws: messages, the next task, the weather, what is playing and the battery. @returns {ReturnType<typeof lockLines>} */
  lines() {
    return lockLines({
      messages: { count: hub.summary.value.total, senders: hub.summary.value.senders },
      tasks: tasks.state.value,
      weather: weather.current.value,
      playing: player.nowPlaying.value,
      battery: device.battery.value,
      privacy: { messages: "names", task: "title", weather: true, music: true, live: true },
    });
  }

  /** What a home shows of the song, or null. @returns {LockMusic | null} */
  music() {
    return lockMusic({
      hasTrack: player.hasTrack.value,
      title: player.title.value,
      artist: player.artist.value,
      playing: player.playing.value,
      position: player.position.value,
      duration: player.duration.value,
    }, true, Date.now());
  }

  /** The apps a home package lists: its pinned block, the rest by name and the dock. @returns {ReturnType<typeof homeApps>} */
  listed() {
    const state = tasks.state.value;
    const tiles = /** @type {Record<string, TileLive>} */ (preferences.saved.value?.gameTiles ?? {});
    return homeApps({
      entries: this.entries.value,
      live: homeLive({ hub: hub.summary.value.apps, missed: this.missedCalls.value, tasksLeft: Math.max(0, state.total - state.done), tiles }),
      icons: system.controlledFrames.peek() ? "/.carlos/icons/" : "/icons/",
      ground: look.theme.value.roles.ground,
      ink: look.theme.value.roles.text,
      arrangement: this.arrangement.value,
    });
  }
}

export default new Home();
