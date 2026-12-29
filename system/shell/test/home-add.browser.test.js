import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import home from "../src/controllers/home.js";
import homeAdd from "../src/controllers/home-add.js";
import homeLook from "../src/controllers/home-look.js";
import lock from "../src/controllers/lock.js";
import navigation from "../src/controllers/navigation.js";
import system from "../src/controllers/system.js";
import { TILES } from "../src/lib/home-look.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/**
 * @param {() => boolean} check
 * @param {string} what
 * @param {number} [timeout]
 */
const until = async (check, what, timeout = 6000) => {
  const end = Date.now() + timeout;
  while (!check()) {
    if (Date.now() >= end) throw new Error("timed out waiting: " + what);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

const sheet = () => document.querySelector("carlos-home-add carlos-sheet");

/**
 * @param {string} id
 * @returns {HTMLButtonElement}
 */
const addButton = (id) => {
  const found = document.querySelector(`carlos-home-add button[data-add-id="${id}"]`);
  if (!(found instanceof HTMLButtonElement)) throw new Error("no + button for " + id);
  return found;
};

describe("the Add sheet, on the demo backend", () => {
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
    await homeLook.setHome(TILES);
    await until(() => home.entries.value.length > 0, "the home's apps");
    await until(() => homeAdd.rows.value.apps.length > 0, "the apps not on Start");
  });

  after(async () => {
    await page?.stop();
  });

  it("opens with the live tiles and the apps not on a page", async () => {
    homeAdd.show();
    await until(() => sheet() !== null, "the Add sheet");
    assert.equal(homeAdd.open.value, true);
    assert.equal(sheet()?.getAttribute("title"), "Add to Start");
    const input = document.querySelector("carlos-home-add lc-input input");
    assert.ok(input instanceof HTMLInputElement, "the search field");
    assert.equal(input.placeholder, "Find an app or a tile");
    const rows = homeAdd.rows.value;
    assert.deepEqual(rows.live.map((row) => row.id), ["tile:me", "tile:messages", "tile:today", "tile:player", "tile:weather"]);
    assert.ok(rows.apps.length > 0, "the demo has apps not on Start");
    await until(() => document.querySelectorAll("carlos-home-add .home-add-row").length > 0, "the rows are drawn");
  });

  it("filters both lists by name as the person types", async () => {
    const input = document.querySelector("carlos-home-add lc-input input");
    if (!(input instanceof HTMLInputElement)) throw new Error("no search field");
    input.value = "wea";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await until(() => homeAdd.query.value === "wea", "the query");
    await until(() => homeAdd.rows.value.live.length === 1 && homeAdd.rows.value.live[0]?.id === "tile:weather", "only the Weather tile");
    assert.deepEqual(homeAdd.rows.value.apps, []);
    input.value = "zzzz";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await until(() => document.querySelector("carlos-home-add .home-add-empty") !== null, "Nothing found");
    assert.equal(document.querySelector("carlos-home-add .home-add-empty")?.textContent?.trim(), "Nothing found");
    homeAdd.setQuery("");
    await until(() => homeAdd.rows.value.live.length === 5 && homeAdd.rows.value.apps.length > 0, "both lists again");
    await until(() => document.querySelectorAll("carlos-home-add button[data-add-id]").length > 0, "the + buttons are drawn");
  });

  it("adds an app at the end of the last page and takes its row away", async () => {
    const app = homeAdd.rows.value.apps.find((row) => row.record !== undefined);
    if (app === undefined) throw new Error("no app to add");
    const had = home.holds(app.id);
    assert.equal(had, false);
    await until(() => document.querySelector(`carlos-home-add button[data-add-id="${app.id}"]`) !== null, "the app's + button");
    addButton(app.id).click();
    await until(() => home.holds(app.id), "the app is on Start");
    await until(() => home.items.value.at(-1)?.at(-1)?.id === app.id, "the app is at the end of the last page");
    await until(() => !homeAdd.rows.value.apps.some((row) => row.id === app.id), "the app leaves the list");
  });

  it("adds Weather, and its row says it is on Start", async () => {
    assert.equal(home.holds("tile:weather"), false);
    await until(() => document.querySelector('carlos-home-add button[data-add-id="tile:weather"]') !== null, "Weather's + button");
    addButton("tile:weather").click();
    await until(() => home.holds("tile:weather"), "Weather is on Start");
    assert.equal(home.items.value.at(-1)?.at(-1)?.id, "tile:weather");
    await until(() => document.querySelector('carlos-home-add [data-row-id="tile:weather"] .home-add-here') !== null, "the row changes");
    assert.equal(document.querySelector('carlos-home-add [data-row-id="tile:weather"] .home-add-here')?.textContent?.trim(), "On Start");
    assert.equal(document.querySelector('carlos-home-add button[data-add-id="tile:weather"]'), null);
  });

  it("closes on Back", async () => {
    assert.equal(navigation.back(), true);
    await until(() => !homeAdd.open.value && sheet() === null, "the sheet is gone");
  });
});
