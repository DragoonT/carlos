import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SIZES } from "@carlos/ui/home/arrange.js";
import { LIVE_TILES, countsOf, defaultItems, doorOf, inkFor, readableMark, tilesOf } from "../src/lib/home.js";
import { markOf } from "../src/lib/mark.js";

/** @import { App } from "../../backend/contract.ts" */

/**
 * @param {string} id
 * @param {string} [name]
 * @param {Partial<App>} [extra]
 * @returns {App}
 */
const record = (id, name = id.charAt(0).toUpperCase() + id.slice(1), extra = {}) => ({
  id,
  kind: "shell",
  name,
  description: "",
  icon: { name: "app-" + id, url: "", file: "", text: "", ink: false },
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

describe("the default order of a home", () => {
  it("puts the live tiles, the shell's apps, the first two started apps, gallery wide, files and settings, then the rest", () => {
    const items = defaultItems(["folder:studio", "github", "lichess", "hacker-news"]);
    assert.deepEqual(items.map((item) => item.id), [
      "tile:me",
      "tile:messages",
      "tile:today",
      "tile:player",
      "store",
      "games",
      "tasks",
      "folder:studio",
      "github",
      "gallery",
      "files",
      "settings",
      "lichess",
      "hacker-news",
    ]);
    assert.equal(items.find((item) => item.id === "gallery")?.size, "wide");
    assert.equal(items.find((item) => item.id === "files")?.size, undefined);
  });

  it("skips started ids already in the list before picking the first two, and keeps each id once", () => {
    const items = defaultItems(["store", "files", "github", "github", "lichess", "settings"]);
    assert.deepEqual(items.map((item) => item.id), [
      "tile:me",
      "tile:messages",
      "tile:today",
      "tile:player",
      "store",
      "games",
      "tasks",
      "github",
      "lichess",
      "gallery",
      "files",
      "settings",
    ]);
    assert.equal(new Set(items.map((item) => item.id)).size, items.length);
  });
});

describe("countsOf", () => {
  it("puts the hub's counts, missed calls and tasks left, then takes the larger notice count", () => {
    const counts = countsOf({
      hub: [{ id: "messages", count: 2 }, { id: "whatsapp", count: 1 }],
      missed: 1,
      tasksLeft: 4,
      notices: [
        { app: "files" },
        { app: "files" },
        { app: "files" },
        { app: "whatsapp" },
        { app: "whatsapp" },
        { app: "messages" },
        { app: "files", answer: true },
        { app: "gone" },
      ],
      known: new Set(["messages", "whatsapp", "files", "phone", "tasks"]),
    });
    assert.deepEqual(counts, { messages: 2, whatsapp: 2, phone: 1, tasks: 4, files: 3 });
  });
});

describe("doorOf", () => {
  it("keeps the shell apps' mark colours and draws their records' glyphs", () => {
    const files = doorOf(record("files", "Files", { color: "#f0a30a", icon: { name: "app-files", url: "", file: "", text: "", ink: false } }));
    assert.equal(files.app, "files");
    assert.equal(files.mark, "#f6c454");
    assert.equal(files.glyph, "app-files");
    assert.equal(files.text, undefined);
    assert.equal(files.color, markOf(record("files", "Files", { color: "#f0a30a" })).color);
    assert.equal(doorOf(record("store", "App Store")).mark, "#8fd3f5");
    assert.equal(doorOf(record("phone", "Phone")).mark, "#8fdc4a");
    assert.equal(doorOf(record("camera", "Camera")).mark, "#ff9a4d");
  });

  it("gives other apps light or dark marks by their ink", () => {
    const dark = doorOf(record("whatsapp", "WhatsApp", { color: "#128c4a" }));
    assert.equal(dark.mark, "#ffffff");
    assert.equal(dark.app, "whatsapp");
    const light = doorOf(record("light", "Light", { color: "#ffffff" }));
    assert.equal(light.mark, "#15171c");
  });

  it("keeps the count, 0 for none, and gives a dark mark the on-colour on the dark styles", () => {
    const plain = doorOf(record("files", "Files"));
    assert.equal(plain.count, 0);
    const three = doorOf(record("files", "Files"), { text: "3 files" }, 3);
    assert.equal(three.count, 3);
    assert.deepEqual(three.live, { text: "3 files" });
    const news = doorOf(record("hacker-news", "Hacker News", { color: "#ff6600", icon: { name: "", url: "", file: "", text: "Y", ink: true } }));
    assert.equal(news.mark, "#15171c");
    assert.equal(news.markOnDark, "#ffffff");
    assert.equal(news.ink, true);
  });

  it("chooses the ink and the mark colour by contrast", () => {
    assert.equal(inkFor("#ffffff"), true);
    assert.equal(inkFor("#15171c"), false);
    assert.equal(inkFor("#ff6600"), true);
    assert.equal(inkFor("var(--color-amber)", true), true);
    assert.equal(readableMark("#15171c", "#000000"), "#ffffff");
    assert.equal(readableMark("#f6c454", "#000000"), "#f6c454");
    assert.equal(readableMark("var(--color-teal)", "#000000"), "var(--color-teal)");
  });

  it("gives a door its picture, its letters, or its first letter", () => {
    const pictured = doorOf(record("whatsapp", "WhatsApp", { icon: { name: "", url: "https://example.com/icon.png", file: "", text: "", ink: false } }));
    assert.equal(pictured.image, "https://example.com/icon.png");
    assert.equal(pictured.text, undefined);
    assert.equal(pictured.glyph, undefined);
    const letters = doorOf(record("whatsapp", "WhatsApp", { icon: { name: "", url: "", file: "", text: "WA", ink: false } }));
    assert.equal(letters.text, "WA");
    const first = doorOf(record("whatsapp", "WhatsApp", { icon: { name: "", url: "", file: "", text: "", ink: false } }));
    assert.equal(first.text, "W");
  });
});

describe("tilesOf", () => {
  it("gives each live tile its kind, at the size the item names when it may take it, else its own", () => {
    assert.deepEqual(Object.keys(LIVE_TILES).sort(), ["tile:me", "tile:messages", "tile:player", "tile:today", "tile:weather"]);
    const tiles = tilesOf(
      [
        { id: "tile:me", size: "small" },
        { id: "tile:messages", size: "wide" },
        { id: "tile:today" },
        { id: "tile:player" },
      ],
      { entries: [] },
    );
    assert.deepEqual(tiles.map((tile) => [tile.id, tile.kind, tile.cols, tile.steps]), [
      ["tile:me", "person", SIZES.large.cols, SIZES.large.steps],
      ["tile:messages", "hub", SIZES.wide.cols, SIZES.wide.steps],
      ["tile:today", "today", SIZES.full.cols, SIZES.full.steps],
      ["tile:player", "player", SIZES.strip.cols, SIZES.strip.steps],
    ]);
  });

  it("makes a door per resolved app at its item's size or small, Gallery its own kind, and fills its live text", () => {
    const live = { github: { eyebrow: "Code", text: "3 pull requests", sub: "since yesterday" } };
    const entries = [entry(record("gallery", "Gallery")), entry(record("github", "GitHub")), entry(record("files", "Files"))];
    const tiles = tilesOf([{ id: "gallery" }, { id: "github", size: "wide" }, { id: "files", size: "large" }], { entries, live });
    assert.deepEqual(tiles.map((tile) => [tile.id, tile.kind, tile.cols, tile.steps]), [
      ["gallery", "gallery", SIZES.small.cols, SIZES.small.steps],
      ["github", "door", SIZES.wide.cols, SIZES.wide.steps],
      ["files", "door", SIZES.large.cols, SIZES.large.steps],
    ]);
    assert.equal(tiles[0]?.door?.app, "gallery");
    assert.deepEqual(tiles[1]?.door?.live, live.github);
    assert.equal(tiles[2]?.door?.live, null);
  });

  it("skips ids that resolve to nothing", () => {
    const entries = [entry(record("files", "Files"))];
    assert.deepEqual(tilesOf([{ id: "gone" }, { id: "folder:gone" }, { id: "files" }], { entries }).map((tile) => tile.id), ["files"]);
  });

  it("gives a folder's apps one door in the folder's order, where its first app was, with their colours", () => {
    const studio = [
      entry(record("posts", "Posts", { kind: "light", folder: "studio", color: "#f472d0" }), true),
      entry(record("audio", "Audio", { kind: "light", folder: "studio", color: "#a0522d" }), true),
      entry(record("image", "Image", { kind: "light", folder: "studio", color: "#6a00ff" }), true),
      entry(record("video", "Video", { kind: "light", folder: "studio", color: "#a20025" }), true),
    ];
    const github = entry(record("github", "GitHub"), true);
    const items = defaultItems(["folder:studio", "github"]);
    const tiles = tilesOf(items, { entries: [...studio, github] });
    const names = tiles.map((tile) => tile.id);
    assert.ok(names.indexOf("folder:studio") < names.indexOf("github"), "the folder stands where its first app was");
    assert.equal(names.includes("video"), false);
    const folder = tiles.find((tile) => tile.id === "folder:studio");
    assert.equal(folder?.kind, "door");
    assert.equal(folder?.door?.app, "");
    assert.equal(folder?.door?.name, "Studio");
    assert.equal(folder?.door?.folder, "studio");
    assert.equal(folder?.door?.color, "var(--color-raised)");
    assert.deepEqual(folder?.door?.tiles, ["#a20025", "#6a00ff", "#a0522d", "#f472d0"]);
    assert.equal(folder?.door?.count, 0);
  });

  it("puts each app's count on its door and sums a folder's counts", () => {
    const entries = [
      entry(record("files", "Files")),
      entry(record("video", "Video", { kind: "light", folder: "studio", color: "#a20025" }), true),
      entry(record("image", "Image", { kind: "light", folder: "studio", color: "#6a00ff" }), true),
      entry(record("github", "GitHub"), true),
    ];
    const tiles = tilesOf([{ id: "files" }, { id: "folder:studio" }, { id: "github" }], { entries, counts: { files: 3, video: 2, image: 5 } });
    assert.equal(tiles.find((tile) => tile.id === "files")?.door?.count, 3);
    assert.equal(tiles.find((tile) => tile.id === "folder:studio")?.door?.count, 7);
    assert.equal(tiles.find((tile) => tile.id === "github")?.door?.count, 0);
  });
});
