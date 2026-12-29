import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addRows } from "../src/lib/home-add.js";

/** @import { App } from "../../backend/contract.ts" */

/**
 * @param {string} id
 * @param {string} name
 * @param {Partial<App>} [extra]
 * @returns {App}
 */
const record = (id, name, extra = {}) => ({
  id,
  kind: "shell",
  name,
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

/**
 * @param {App} app
 * @param {boolean} [start]
 */
const entry = (app, start = false) => ({ id: app.id, record: app, start });

const words = /** @type {Record<string, string>} */ ({
  "home.add.me": "You",
  "home.add.meHint": "Your name",
  "home.add.messages": "Messages",
  "home.add.messagesHint": "What is new",
  "home.add.today": "Today",
  "home.add.todayHint": "Your tasks",
  "home.add.player": "Music",
  "home.add.playerHint": "What is playing",
  "home.add.weather": "Weather",
  "home.add.weatherHint": "Now, where you are",
});
const nameOf = (/** @type {string} */ key) => words[key] ?? key;

describe("the Add sheet's rows", () => {
  it("lists the live tiles in their own order, each marked when it is on a page", () => {
    const rows = addRows({
      entries: [],
      holds: (id) => id === "tile:messages",
      query: "",
      nameOf,
    });
    assert.deepEqual(rows.live.map((row) => row.id), ["tile:me", "tile:messages", "tile:today", "tile:player", "tile:weather"]);
    assert.deepEqual(rows.live.map((row) => row.name), ["You", "Messages", "Today", "Music", "Weather"]);
    assert.deepEqual(rows.live.map((row) => row.hint), ["Your name", "What is new", "Your tasks", "What is playing", "Now, where you are"]);
    assert.equal(rows.live.every((row) => row.glyph.startsWith("os-")), true);
    assert.deepEqual(rows.live.map((row) => row.here), [false, true, false, false, false]);
    assert.deepEqual(rows.apps, []);
  });

  it("lists only the apps not on a page, sorted by name", () => {
    const entries = [
      entry(record("files", "Files")),
      entry(record("weather", "Weather")),
      entry(record("tasks", "Tasks")),
      entry(record("browser", "Browser")),
    ];
    const onPage = new Set(["files"]);
    const rows = addRows({
      entries,
      holds: (id) => onPage.has(id),
      query: "",
      nameOf,
    });
    assert.deepEqual(rows.apps.map((row) => row.id), ["browser", "tasks", "weather"]);
    assert.equal(rows.apps[0]?.record?.name, "Browser");
    assert.equal(rows.apps.some((row) => row.id === "files"), false);
  });

  it("shows a folder once for its apps, with the folder's id and name", () => {
    const entries = [
      entry(record("video", "Video", { folder: "studio" })),
      entry(record("image", "Image", { folder: "studio" })),
      entry(record("files", "Files")),
    ];
    const rows = addRows({
      entries,
      holds: () => false,
      query: "",
      nameOf,
    });
    assert.deepEqual(rows.apps.map((row) => row.id), ["files", "folder:studio"]);
    const folder = rows.apps.find((row) => row.id === "folder:studio");
    assert.equal(folder?.name, "Studio");
    assert.equal(folder?.folder?.items.length, 2);
    assert.equal(rows.apps.some((row) => row.id === "video" || row.id === "image"), false);
  });

  it("treats an app whose folder is on a page as already on a page", () => {
    const entries = [
      entry(record("video", "Video", { folder: "studio" })),
      entry(record("image", "Image", { folder: "studio" })),
      entry(record("files", "Files")),
    ];
    const rows = addRows({
      entries,
      holds: (id) => id === "folder:studio",
      unitOf: (id) => (id === "video" || id === "image" ? "folder:studio" : id),
      query: "",
      nameOf,
    });
    assert.deepEqual(rows.apps.map((row) => row.id), ["files"]);
  });

  it("filters both lists by name, ignoring case and accents, and answers nothing when nothing matches", () => {
    const entries = [entry(record("musica", "Música")), entry(record("coracao", "Coração"))];
    const matching = addRows({
      entries,
      holds: () => false,
      query: "MUSI",
      nameOf,
    });
    assert.deepEqual(matching.live.map((row) => row.id), ["tile:player"]);
    assert.deepEqual(matching.apps.map((row) => row.id), ["musica"]);

    const accented = addRows({
      entries,
      holds: () => false,
      query: "música",
      nameOf,
    });
    assert.deepEqual(accented.apps.map((row) => row.id), ["musica"]);

    const plain = addRows({
      entries,
      holds: () => false,
      query: "coracao",
      nameOf,
    });
    assert.deepEqual(plain.apps.map((row) => row.id), ["coracao"]);

    const none = addRows({
      entries,
      holds: () => false,
      query: "zzz",
      nameOf,
    });
    assert.deepEqual(none, { live: [], apps: [] });
  });
});
