/**
 * @file The home's controller: one arrangement, and every value a home shows. Metro reads it
 * directly, and the host API passes the same values to a home package (docs/homes.md). The pages
 * are not cut to the screen here; the view does that with the grid it measured.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed } from "@lightstart/light/signals";
import { readArrangement } from "@carlos/ui/home/arrange.js";
import { DOCK, homeApps, homeLive } from "../lib/home-apps.js";
import { defaultItems, doorOf, tilesOf } from "../lib/home.js";
import { foldItems } from "../lib/folders.js";
import { lockLines } from "../lib/lock-lines.js";
import { lockMusic } from "../lib/lock-music.js";
import call from "../models/call.js";
import apps from "./apps.js";
import device from "./device.js";
import hub from "./hub.js";
import look from "./look.js";
import player from "./player.js";
import preferences from "./preferences.js";
import system from "./system.js";
import tasks from "./tasks.js";
import weather from "./weather.js";

/** @import { CallLogEntry } from "../../../backend/contract.ts" */
/** @import { Arrangement } from "@carlos/ui/home/arrange.js" */
/** @import { DockApp, HomeEntry, HomeTile, TileLive } from "../lib/home.js" */
/** @import { LockMusic } from "../lib/lock-music.js" */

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
  /** The person's arrangement, or null until they first change it. @type {import("@lightstart/light/signals").Computed<Arrangement | null>} */
  arrangement = computed(() => readArrangement(preferences.saved.value?.homeArrangement));
  /** The home's pages as tiles, not cut to the screen. @type {import("@lightstart/light/signals").Computed<HomeTile[][]>} */
  pages = computed(() => {
    const installed = apps.installed.value.filter((record) => record.start === true);
    const { folders } = foldItems(installed, (record) => record);
    const folderOf = new Map(folders.flatMap((folder) => folder.items.map((record) => [record, folder])));
    /** @type {string[]} */
    const started = [];
    for (const record of installed) {
      const folder = folderOf.get(record);
      if (folder === undefined) started.push(record.id);
      else if (!started.includes("folder:" + folder.id)) started.push("folder:" + folder.id);
    }
    const entries = this.entries.value;
    const live = /** @type {Record<string, TileLive>} */ (preferences.saved.value?.gameTiles ?? {});
    const arrangement = this.arrangement.value;
    const items = arrangement === null ? [defaultItems(started)] : arrangement.pages;
    const hasToday = tasks.today.value.length > 0;
    const pages = items
      .map((page) => tilesOf(page, { entries, live }).filter((tile) => hasToday || tile.id !== "tile:today"))
      .filter((page) => page.length > 0);
    return pages.length > 0 ? pages : [[]];
  });
  /** The dock's apps, in the arrangement's order or the default four. @type {import("@lightstart/light/signals").Computed<DockApp[]>} */
  dock = computed(() => {
    const entries = this.entries.value;
    const byId = new Map(entries.map((entry) => [entry.id, entry]));
    const arrangement = this.arrangement.value;
    const arranged = arrangement === null ? [] : arrangement.dock.map((id) => byId.get(id)).filter((entry) => entry !== undefined);
    const picked = arranged.length > 0 ? arranged : DOCK.map((id) => byId.get(id)).filter((entry) => entry !== undefined);
    const missed = this.missedCalls.value;
    const unread = hub.summary.value.apps.find((entry) => entry.id === "messages")?.count ?? 0;
    return picked.map((entry) => ({
      door: doorOf(entry.record, null),
      count: entry.id === "phone" ? missed : entry.id === "messages" ? unread : 0,
    }));
  });

  constructor() {
    super("home");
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
    return homeApps({
      entries: this.entries.value,
      live: homeLive({ hub: hub.summary.value.apps, missed: this.missedCalls.value, tasksLeft: Math.max(0, state.total - state.done) }),
      icons: system.controlledFrames.peek() ? "/.carlos/icons/" : "/icons/",
      ground: look.theme.value.roles.ground,
      ink: look.theme.value.roles.text,
      arrangement: this.arrangement.value,
    });
  }
}

export default new Home();
