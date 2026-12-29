import assert from "node:assert/strict";
import { after, before, beforeEach, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import home from "../src/controllers/home.js";
import homeLook from "../src/controllers/home-look.js";
import lock from "../src/controllers/lock.js";
import navigation from "../src/controllers/navigation.js";
import preferences from "../src/controllers/preferences.js";
import start from "../src/controllers/start.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";
import { TILES } from "../src/lib/home-look.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/** @param {number} ms */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
/** @param {() => boolean} check @param {string} what @param {number} [timeout] */
const until = async (check, what, timeout = 6000) => {
  const end = Date.now() + timeout;
  while (!check()) {
    if (Date.now() >= end) throw new Error("timed out waiting: " + what);
    await sleep(20);
  }
};

const root = () => /** @type {HTMLElement} */ (document.querySelector("carlos-start"));
/** @param {string} id */
const tile = (id) => /** @type {HTMLElement} */ (root().querySelector(`.start-page-tiles [data-id="${id}"]`));
/** @param {string} id */
const docked = (id) => /** @type {HTMLElement} */ (root().querySelector(`.start-foot [data-id="${id}"]`));
/** @param {Element} element */
const middle = (element) => {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};
/** @param {string} type @param {Element} target @param {{ x: number, y: number }} at */
const point = (type, target, at) => target.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, isPrimary: true, button: type === "pointermove" ? -1 : 0, pointerType: "touch", clientX: at.x, clientY: at.y }));
const saved = () => preferences.saved.value?.homeArrangement ?? null;
/** @param {number} [from] */
const pagesNow = (from = 0) => home.items.value.slice(from).map((items) => items.map((item) => item.id).join(" "));

/** Hold an element, and drag it when told where to. @param {Element} element @param {Array<() => { x: number, y: number }>} path */
const drag = async (element, path) => {
  const from = middle(element);
  point("pointerdown", element, from);
  await sleep(500);
  assert.equal(start.arranging.value, true);
  let at = from;
  for (const next of path) {
    const to = next();
    for (let step = 1; step <= 6; step += 1) {
      point("pointermove", root(), { x: at.x + ((to.x - at.x) * step) / 6, y: at.y + ((to.y - at.y) * step) / 6 });
      await sleep(16);
    }
    at = to;
    await sleep(160);
  }
  point("pointerup", root(), at);
  await sleep(60);
};

describe("arranging Start, on the demo backend", () => {
  before(async () => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/src/styles.css";
    await new Promise((resolve, reject) => {
      link.onload = resolve;
      link.onerror = () => reject(new Error("the page's stylesheet did not load"));
      document.head.append(link);
    });
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    system.width.value = 390;
    lock.unlock();
    Object.assign(root().style, { right: "auto", bottom: "auto", width: "360px", height: "694px" });
    await homeLook.setHome(TILES);
    await until(() => start.grid.value.steps > 0, "the grid is measured");
  });

  beforeEach(async () => {
    start.done();
    start.goTo(0);
    await preferences.save({ homeArrangement: { version: 1, pages: [[{ id: "tile:me" }, { id: "store" }, { id: "games" }, { id: "tasks" }, { id: "files" }], [{ id: "gallery" }, { id: "settings" }]], dock: ["phone", "browser", "messages", "camera"] } });
    await until(() => pagesNow().join("|") === "tile:me store games tasks files|gallery settings" && tile("settings") !== null && start.pages.value.length === 2, "the arrangement to change");
    await sleep(40);
  });

  after(async () => {
    await page?.stop();
  });

  it("a hold marks the tile, steps the page back and opens nothing", async () => {
    const wide = root().querySelector(".start-page-tiles")?.getBoundingClientRect().width ?? 0;
    const grid = start.grid.value;
    const store = tile("store");
    point("pointerdown", store, middle(store));
    await sleep(500);
    point("pointerup", store, middle(store));
    store.click();
    await until(() => root().querySelector(".start-handles") !== null, "the handles");
    assert.equal(start.arranging.value, true);
    assert.equal(windows.front.value, null, "nothing opened");
    assert.deepEqual(start.held.value, { id: "store", dock: false }, "the one held is the one marked");
    const page = /** @type {Element} */ (root().querySelector(".start-page-tiles")).getBoundingClientRect();
    assert.ok(Math.abs(page.width / wide - 0.84) < 0.01, "at 84 %: " + String(page.width / wide));
    assert.deepEqual(start.grid.value, grid, "the same grid, drawn smaller");
    const frame = /** @type {Element} */ (root().querySelector(".start-handles")).getBoundingClientRect();
    const box = tile("store").getBoundingClientRect();
    for (const side of /** @type {const} */ (["left", "top", "right", "bottom"])) assert.ok(Math.abs(frame[side] - box[side]) < 1.5, side + ": " + String(frame[side]) + " and " + String(box[side]));
    const foot = /** @type {Element} */ (root().querySelector(".dock4")).getBoundingClientRect();
    const commands = /** @type {Element} */ (root().querySelector(".start-cmds")).getBoundingClientRect();
    assert.ok(page.bottom <= commands.top && foot.bottom <= commands.top, "the commands have room");
    assert.equal(navigation.back(), true);
    await until(() => !start.arranging.value && root().querySelector(".start-cmds") === null, "Back ends it");
    assert.equal(windows.front.value, null);
  });

  it("a finger that moves at once scrolls: nothing is held", async () => {
    const store = tile("store");
    const at = middle(store);
    point("pointerdown", store, at);
    point("pointermove", store, { x: at.x - 30, y: at.y });
    await sleep(520);
    assert.equal(start.arranging.value, false);
    point("pointerup", store, at);
  });

  it("drags a tile to another's place, and keeps it", async () => {
    await drag(tile("store"), [() => middle(tile("files"))]);
    assert.deepEqual(pagesNow(), ["tile:me games tasks files store", "gallery settings"]);
    await until(() => JSON.stringify(saved()).includes('"files"},{"id":"store"'), "saved");
    assert.equal(root().querySelector(".start-lift"), null);
    await drag(tile("store"), [() => middle(tile("games"))]);
    assert.equal(pagesNow()[0], "tile:me store games tasks files");
  });

  it("turns the page at the edge, and puts the tile there", async () => {
    const edge = () => ({ x: root().getBoundingClientRect().right - 8, y: middle(tile("store")).y });
    const store = tile("store");
    point("pointerdown", store, middle(store));
    await sleep(500);
    for (let step = 1; step <= 6; step += 1) {
      point("pointermove", root(), { x: middle(tile("store")).x + step, y: edge().y });
      await sleep(10);
    }
    point("pointermove", root(), edge());
    await until(() => start.place() === 1, "the second page");
    await sleep(350);
    const to = middle(tile("settings"));
    point("pointermove", root(), { x: to.x - 12, y: to.y });
    await sleep(200);
    assert.equal(start.place(), 1);
    point("pointerup", root(), { x: to.x - 12, y: to.y });
    await sleep(60);
    assert.deepEqual(pagesNow(), ["tile:me games tasks files", "gallery store settings"]);
  });

  it("makes a page of its own past the last", async () => {
    const store = tile("store");
    point("pointerdown", store, middle(store));
    await sleep(500);
    point("pointermove", root(), { x: middle(store).x + 20, y: middle(store).y });
    await sleep(20);
    const box = root().getBoundingClientRect();
    point("pointermove", root(), { x: box.right - 8, y: box.top + 200 });
    await until(() => start.place() === 2, "the empty page");
    await sleep(350);
    point("pointermove", root(), { x: box.left + 180, y: box.top + 200 });
    await sleep(200);
    point("pointerup", root(), { x: box.left + 180, y: box.top + 200 });
    await sleep(60);
    assert.deepEqual(pagesNow(), ["tile:me games tasks files", "gallery settings", "store"]);
    assert.equal(start.place(), 2);
  });

  it("changes places with an app in the dock, and moves one out", async () => {
    await drag(tile("store"), [() => middle(docked("browser"))]);
    assert.deepEqual(home.arrangement.value?.dock, ["phone", "store", "messages", "camera"]);
    assert.equal(pagesNow()[0], "tile:me browser games tasks files");
    await drag(docked("camera"), [() => middle(tile("games"))]);
    assert.deepEqual(home.arrangement.value?.dock, ["phone", "store", "messages"]);
    assert.ok(pagesNow()[0].includes("camera"));
  });

  it("puts a tile back when the drag is cancelled", async () => {
    const store = tile("store");
    point("pointerdown", store, middle(store));
    await sleep(500);
    const to = middle(tile("files"));
    point("pointermove", root(), to);
    await sleep(160);
    assert.notEqual(root().querySelector(".start-lift"), null);
    point("pointercancel", root(), to);
    await sleep(40);
    assert.equal(root().querySelector(".start-lift"), null);
    assert.equal(pagesNow()[0], "tile:me store games tasks files");
  });

  it("removes with the cross, and brings back with Undo", async () => {
    start.arrange("games", false);
    await until(() => root().querySelector(".start-remove") !== null, "the cross");
    /** @type {HTMLElement} */ (root().querySelector(".start-remove")).click();
    await until(() => pagesNow()[0] === "tile:me store tasks files", "gone");
    await until(() => (root().querySelector(".start-said")?.textContent ?? "").includes("Games"), "said");
    /** @type {HTMLElement} */ (root().querySelector(".start-cmd.undo")).click();
    await until(() => pagesNow()[0] === "tile:me store games tasks files", "back");
    await until(() => root().querySelector(".start-cmd.undo") === null, "Undo is gone");
  });

  it("goes round the sizes with the corner, and has none for a tile with one", async () => {
    start.arrange("store", false);
    for (const cols of ["2", "2", "1"]) {
      await until(() => root().querySelector(".start-resize") !== null, "the corner");
      /** @type {HTMLElement} */ (root().querySelector(".start-resize")).click();
      await sleep(60);
      await until(() => tile("store").dataset.cols === cols, "a size of " + cols);
    }
    start.arrange("tile:today", false);
    assert.equal(start.resizes("tile:today"), false);
  });

  it("moves, removes and ends with the keys", async () => {
    start.arrange("store", false);
    await until(() => tile("store").hasAttribute("data-held"), "marked");
    /** @param {string} key */
    const press = async (key) => {
      tile("store").dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
      await sleep(60);
    };
    await press("ArrowRight");
    assert.equal(pagesNow()[0], "tile:me games store tasks files");
    await press("ArrowLeft");
    assert.equal(pagesNow()[0], "tile:me store games tasks files");
    await press("Delete");
    assert.equal(pagesNow()[0], "tile:me games tasks files");
    root().dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    assert.equal(start.arranging.value, false);
  });

  it("pins and removes from All apps", async () => {
    start.goTo(2);
    await until(() => start.listShown.value, "All apps");
    const row = /** @type {HTMLElement} */ (root().querySelector('.start-page-list [data-id="music"]'));
    row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
    await until(() => start.menu.value?.id === "music", "the menu");
    assert.equal(start.pinned("music"), false);
    await start.togglePin("music");
    assert.equal(pagesNow().at(-1), "gallery settings music");
    await start.togglePin("music");
    assert.equal(pagesNow().at(-1), "gallery settings");
    await sleep(700);
    assert.equal(pagesNow().at(-1), "gallery settings", "and it stays so once the row has both changes");
  });
});
