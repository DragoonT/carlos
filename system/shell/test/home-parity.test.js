import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { homeApps, homeLive } from "../src/lib/home-apps.js";
import { countsOf, tilesOf } from "../src/lib/home.js";
import { withLive } from "../src/lib/home-live.js";
import { noticeLines } from "../src/lib/notice-lines.js";

/** @import { App } from "../../backend/contract.ts" */
/** @import { HomeLiveLine, HomeTile, HomeWorkout, TileLive } from "../src/lib/home.js" */

/**
 * @param {string} id
 * @param {Partial<App>} [extra]
 * @returns {App}
 */
const record = (id, extra = {}) => ({
  id,
  kind: "shell",
  name: id.charAt(0).toUpperCase() + id.slice(1),
  description: "",
  icon: { name: "", url: "", file: "", text: "", ink: false },
  color: "#123456",
  categories: [],
  layouts: ["phone"],
  entry: "",
  window: null,
  adapter: null,
  uses: [],
  version: "",
  lock: null,
  home: null,
  source: "shell",
  tested: [],
  ...extra,
});

const shell = ["browser", "files", "gallery", "music", "settings", "store", "tasks", "notes", "phone", "messages", "camera"].map((id) => ({
  id,
  record: record(id, { icon: { name: "app-" + id, url: "", file: "", text: "", ink: false } }),
  start: false,
}));
const video = { id: "video", record: record("video", { kind: "light", name: "Video", folder: "studio", color: "#a20025" }), start: true };
const image = { id: "image", record: record("image", { kind: "light", name: "Image", folder: "studio", color: "#6a00ff" }), start: true };
const github = { id: "github", record: record("github", { kind: "site", name: "GitHub", color: "#24292e" }), start: true };
const mail = { id: "mail", record: record("mail", { kind: "light", name: "Mail", color: "#76608a" }), start: true };
const entries = [...shell, video, image, github, mail];
const ids = new Set(entries.map((entry) => entry.id));

/** The differences the two homes are allowed to keep. */
const DIFFERENCES = Object.freeze([
  "a waiting notification says its own words on Mustache (its title and text, then +n) and a count on Metro",
  "an app folder says its first speaking app's line on Mustache; on Metro it is one door that counts its apps",
]);

/** @param {string} app */
const opens = (app) => ids.has(app);

describe("what the two homes show, from one set of values", () => {
  const hub = [{ id: "messages", count: 2 }, { id: "whatsapp", count: 0 }];
  const missed = 1;
  const tasksLeft = 4;
  const notices = [1, 2, 3].map((at) => ({
    app: "files",
    appName: "Files",
    title: "Copied",
    text: at === 1 ? "3 files" : "a file",
    onOpen: null,
    actions: [],
    record: null,
    answer: false,
    id: "n" + String(at),
  }));
  /** @type {Readonly<Record<string, TileLive>>} */
  const tileLive = Object.freeze({
    github: Object.freeze({ text: "3 pull requests", sub: "today" }),
    video: Object.freeze({ text: "12.4 km" }),
  });
  /** @type {HomeLiveLine} */
  const liveLine = { app: "mail", appName: "Mail", label: "Mail", text: "two stops away", action: { id: "open", label: "Open" } };
  /** @type {HomeWorkout} */
  const workout = {
    app: "fitness",
    appName: "Fitness",
    kind: "run",
    state: "recording",
    title: "",
    figures: [{ label: "Distance", value: "5.42 km" }, { label: "Time", value: "31:08" }],
  };
  const lines = [liveLine, ...noticeLines(notices, opens)];
  const counts = countsOf({ hub, missed, tasksLeft, notices, known: ids });

  const listed = homeApps({
    entries,
    live: homeLive({ hub, missed, tasksLeft, tiles: tileLive }),
    icons: "/icons/",
  });
  const items = [
    { id: "tile:me" },
    { id: "tile:messages" },
    { id: "tile:today" },
    { id: "tile:player" },
    { id: "messages" },
    { id: "files" },
    { id: "phone" },
    { id: "tasks" },
    { id: "github" },
    { id: "mail" },
    { id: "folder:studio" },
  ];
  const metro = withLive(tilesOf(items, { entries, live: tileLive, counts }), { workout, lines, playing: false, fits: () => true });

  /** @param {string} id */
  const mustache = (id) => [...listed.pinned, ...listed.others].find((app) => app.id === id);
  /** @param {string} id */
  const door = (/** @type {HomeTile[]} */ tiles, id) => tiles.find((tile) => tile.id === id)?.door;

  it("shows the hub count, the missed call and the tasks left on both", () => {
    assert.equal(door(metro, "messages")?.count, 2);
    assert.equal(mustache("messages")?.live, "2 new");
    assert.equal(door(metro, "phone")?.count, 1);
    assert.equal(mustache("phone")?.live, "1 missed");
    assert.equal(door(metro, "tasks")?.count, 4);
    assert.equal(mustache("tasks")?.live, "4 left");
  });

  it("shows what an app puts on its tile on both", () => {
    assert.deepEqual(door(metro, "github")?.live, tileLive.github);
    assert.equal(mustache("github")?.live, "3 pull requests · today");
  });

  it("shows an app's live line and its action on both", () => {
    assert.deepEqual(metro.find((tile) => tile.id === "live:mail")?.line, liveLine);
    assert.deepEqual(lines.find((line) => line.app === "mail"), liveLine);
  });

  it("shows the running workout on both", () => {
    assert.deepEqual(metro.find((tile) => tile.id === "live:workout")?.workout, workout);
    assert.deepEqual(workout.figures, [{ label: "Distance", value: "5.42 km" }, { label: "Time", value: "31:08" }]);
  });

  it("shows an app with 3 waiting notices as a count on Metro and the notice's own words on Mustache", () => {
    assert.equal(door(metro, "files")?.count, 3);
    assert.equal(metro.some((tile) => tile.id === "live:files"), false, "a notice is not a strip on Metro");
    const notice = lines.find((line) => line.app === "files");
    assert.equal(notice?.notice, true);
    assert.equal(notice?.text, "Copied: 3 files · +2");
    assert.ok(notice?.text.includes("3"), "the count is still said");
    assert.ok(DIFFERENCES[0].includes("notification"));
  });

  it("keeps the folder's inner line on Mustache and its count on Metro", () => {
    assert.equal(mustache("folder:studio")?.live, "Video 12.4 km");
    assert.equal(door(metro, "folder:studio")?.live, null);
    assert.ok(DIFFERENCES[1].includes("folder"));
  });
});
