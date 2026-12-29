import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BLOCK, DOCK, FOLDER_PREFIX, homeApps, homeLive, tileLine } from "../src/lib/home-apps.js";
import { foldItems } from "../src/lib/folders.js";
import { DEFAULT_HOME, TILES, homeOf } from "../src/lib/home-look.js";

/** @import { App } from "../../backend/contract.ts" */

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

const mustache = record(DEFAULT_HOME, {
  kind: "home",
  name: "Mustache",
  home: {
    theme: "cobalt",
    options: [
      { id: "layout", name: "Layout", choices: [{ id: "lines", name: "Lines" }, { id: "words", name: "Words" }], default: "lines" },
      { id: "marks", name: "Marks", choices: [{ id: "square", name: "Colours" }, { id: "glyph", name: "Glyphs" }], default: "square" },
    ],
    preview: "preview.png",
  },
});
const other = record("home-other", { kind: "home", name: "Other", home: { ...(/** @type {NonNullable<App["home"]>} */ (mustache.home)), theme: "night" } });

describe("which home a phone shows", () => {
  it("is the chosen package, else Mustache, and the tiles when chosen or when there is none", () => {
    assert.equal(homeOf([other, mustache], "home-other")?.id, "home-other");
    assert.equal(homeOf([other, mustache], "")?.id, DEFAULT_HOME);
    assert.equal(homeOf([other, mustache], "gone")?.id, DEFAULT_HOME);
    assert.equal(homeOf([other, mustache], TILES), null);
    assert.equal(homeOf([other], ""), null, "without Mustache, a phone shows the tiles");
    assert.equal(homeOf([], "home-other"), null);
  });
});

describe("the apps a home lists", () => {
  const names = ["browser", "files", "gallery", "music", "settings", "store", "tasks", "notes", "phone", "messages", "camera", "terminal"];
  const shell = names.map((id) => ({ id, record: record(id), start: false }));
  const installed = [
    { id: "hacker-news", record: record("hacker-news", { kind: "site", name: "Hacker News", icon: { name: "", url: "", file: "", text: "Y", ink: false } }), start: true },
    { id: "github", record: record("github", { kind: "site", name: "GitHub" }), start: true },
    { id: "lichess", record: record("lichess", { kind: "site", name: "Lichess" }), start: false },
  ];
  const listed = homeApps({ entries: [...shell, ...installed], live: { messages: "6 new" }, icons: "/icons/" });

  it("starts with the shell's set order and the apps on Start, at most a block", () => {
    assert.deepEqual(listed.pinned.map((app) => app.id), ["browser", "files", "gallery", "music", "settings", "store", "tasks", "notes", "hacker-news", "github"]);
    assert.equal(listed.pinned.length, BLOCK);
  });

  it("lists every other app by name, the dock's too, and the dock's four in order", () => {
    assert.deepEqual(listed.others.map((app) => app.id), ["camera", "lichess", "messages", "phone", "terminal"]);
    assert.deepEqual(listed.dock.map((app) => app.id), [...DOCK]);
  });

  it("gives each its mark: the glyph as a URL the package loads, else its letters, and what it has to say", () => {
    const files = listed.pinned.find((app) => app.id === "files");
    assert.equal(files?.mark.glyph, "/icons/os-app-files.svg");
    assert.equal(files?.mark.text, "");
    const news = listed.pinned.find((app) => app.id === "hacker-news");
    assert.equal(news?.mark.glyph, "");
    assert.equal(news?.mark.text, "Y");
    assert.equal(listed.others.find((app) => app.id === "messages")?.live, "6 new");
  });

  it("gives a mark whose colour vanishes on the ground a square in a tone of it, not a bare glyph", () => {
    const ground = "#0abfbc";
    const teal = [{ id: "browser", record: record("browser", { color: ground }), start: true }];
    const [browser] = homeApps({ entries: teal, live: {}, icons: "/icons/", ground, ink: "#29221f" }).pinned;
    assert.equal(browser?.mark.on, "square");
    assert.notEqual(browser?.mark.color, ground);
    assert.equal(browser?.mark.ink, false, "a light glyph on the dark tone");
    const [bare] = homeApps({ entries: teal, live: {}, icons: "/icons/", ground }).pinned;
    assert.equal(bare?.mark.on, "ink", "with no ink given, its glyph alone as before");
  });

  it("says what is new, missed or left in a few words", () => {
    assert.deepEqual(homeLive({ hub: [{ id: "messages", count: 6 }, { id: "whatsapp", count: 0 }], missed: 1, tasksLeft: 4 }), { messages: "6 new", phone: "1 missed", tasks: "4 left" });
    assert.deepEqual(homeLive({ hub: [], missed: 0, tasksLeft: 0 }), {});
  });

  it("says what an app puts on its tile when it has no other words, cut to 28 characters", () => {
    assert.equal(tileLine({ text: "3 pull requests", sub: "since yesterday" }), "3 pull requests · since yes\u2026");
    assert.equal(tileLine({ text: "6,240", sub: "steps" }), "6,240 · steps");
    assert.equal(tileLine({ text: "a".repeat(40), sub: "b" }).length, 28);
    assert.equal(tileLine({ eyebrow: "Only", text: "" }), "");
    const tiles = { github: { text: "3 pull requests", sub: "today" }, files: { text: "Stale" } };
    const live = homeLive({ hub: [{ id: "messages", count: 2 }], missed: 0, tasksLeft: 0, tiles });
    assert.equal(live.github, "3 pull requests · today");
    assert.equal(live.files, "Stale");
    assert.equal(live.messages, "2 new");
    const spoken = homeLive({ hub: [], missed: 0, tasksLeft: 0, tiles: { files: { text: "Old" } } });
    assert.equal(spoken.files, "Old");
  });
});

describe("folders on a home", () => {
  const studio = ["coach", "video", "image", "audio", "posts"].map((id, at) => ({
    id,
    record: record(id, { kind: "light", folder: "studio", color: ["#0e7c66", "#a20025", "#6a00ff", "#a0522d", "#f472d0"][at] }),
    start: true,
  }));
  const shell = ["browser", "files", "phone", "messages", "camera"].map((id) => ({ id, record: record(id), start: false }));

  it("gathers a folder's apps in its order, and leaves one alone or an unknown folder's loose", () => {
    const lone = { id: "lone", record: record("lone", { folder: "studio" }), start: false };
    const { folders, loose } = foldItems([...studio, ...shell], (entry) => entry.record);
    assert.deepEqual(folders.map((folder) => folder.id), ["studio"]);
    assert.deepEqual(folders[0]?.items.map((entry) => entry.id), ["video", "image", "audio", "posts", "coach"]);
    assert.deepEqual(loose.map((entry) => entry.id), shell.map((entry) => entry.id));
    assert.deepEqual(foldItems([lone, ...shell], (entry) => entry.record).folders, []);
    const stranger = { id: "x", record: record("x", { folder: "nowhere" }), start: false };
    assert.deepEqual(foldItems([stranger, stranger], (entry) => entry.record).folders, []);
  });

  it("lists a folder as one entry holding its apps, its mark their colours, its line what one of them says", () => {
    const listed = homeApps({ entries: [...shell, ...studio], live: { posts: "2 scheduled" }, icons: "/icons/" });
    const folder = [...listed.pinned, ...listed.others].find((app) => app.id === FOLDER_PREFIX + "studio");
    assert.ok(folder, "Studio is listed");
    assert.equal(folder.name, "Studio");
    assert.deepEqual(folder.apps?.map((app) => app.id), ["video", "image", "audio", "posts", "coach"]);
    assert.deepEqual(folder.mark.tiles, ["#a20025", "#6a00ff", "#a0522d", "#f472d0"]);
    assert.equal(folder.live, "Posts 2 scheduled");
    const ids = [...listed.pinned, ...listed.others].map((app) => app.id);
    for (const entry of studio) assert.ok(!ids.includes(entry.id), entry.id + " is only inside the folder");
    assert.ok(listed.pinned.some((app) => app.id === FOLDER_PREFIX + "studio"), "its apps asked for Start, so it is in the first block");
  });
});

describe("the apps a home lists with an arrangement", () => {
  const shellIds = ["browser", "files", "gallery", "music", "settings", "store", "tasks", "notes", "phone", "messages", "camera", "terminal"];
  const shell = shellIds.map((id) => ({ id, record: record(id), start: false }));
  const studio = ["video", "image", "audio", "posts", "coach"].map((id) => ({ id, record: record(id, { kind: "light", folder: "studio" }), start: true }));
  const github = { id: "github", record: record("github", { kind: "site", name: "GitHub" }), start: true };
  const lichess = { id: "lichess", record: record("lichess", { kind: "site", name: "Lichess" }), start: false };
  const entries = [...shell, ...studio, github, lichess];
  const arrangement = {
    version: /** @type {1} */ (1),
    pages: [
      [
        { id: "tile:me" },
        { id: "video" },
        { id: FOLDER_PREFIX + "studio" },
        { id: "browser" },
        { id: "files" },
        { id: "gallery" },
        { id: "music" },
        { id: "settings" },
        { id: "store" },
        { id: "tasks" },
        { id: "notes" },
        { id: "phone" },
      ],
      [{ id: "messages" }, { id: "camera" }, { id: "github" }, { id: "missing" }],
    ],
    dock: ["camera", "notes", "gone"],
  };

  it("pins its apps and folders across pages in order, past the block limit, and its dock", () => {
    const listed = homeApps({ entries, live: {}, icons: "/icons/", arrangement });
    assert.deepEqual(listed.pinned.map((app) => app.id), [
      "video",
      FOLDER_PREFIX + "studio",
      "browser",
      "files",
      "gallery",
      "music",
      "settings",
      "store",
      "tasks",
      "notes",
      "phone",
      "messages",
      "camera",
      "github",
    ]);
    assert.ok(listed.pinned.length > BLOCK, "the arrangement is not cut to a block");
    const video = listed.pinned.find((app) => app.id === "video");
    assert.equal(video?.apps, undefined, "an app inside a folder is listed loose when the arrangement names it");
    assert.deepEqual(listed.dock.map((app) => app.id), ["camera", "notes"]);
  });

  it("lists every other unit by name", () => {
    const listed = homeApps({ entries, live: {}, icons: "/icons/", arrangement });
    assert.deepEqual(listed.others.map((app) => app.id), ["lichess", "terminal"]);
  });

  it("keeps the person's dock when its apps are gone: an emptied dock is a choice", () => {
    const listed = homeApps({ entries, live: {}, icons: "/icons/", arrangement: { ...arrangement, dock: ["gone"] } });
    assert.deepEqual(listed.dock, []);
  });
});
