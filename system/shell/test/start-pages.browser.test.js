import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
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

const track = () => /** @type {HTMLElement} */ (document.querySelector("carlos-start > .start-pages"));
const place = () => Math.round(track().scrollLeft / track().clientWidth);
const drawn = () => [...document.querySelectorAll("carlos-start .start-page-tiles")];

/** The tiles of the arrangement: the live lines among them (`live:` ids) are not part of it. */
const ARRANGED = '[data-cols]:not([data-id^="live:"])';

describe("Start's pages, on the demo backend", () => {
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
    const menu = /** @type {HTMLElement} */ (document.querySelector("carlos-start"));
    Object.assign(menu.style, { right: "auto", bottom: "auto", width: "360px", height: "694px" });
    await homeLook.setHome(TILES);
    await until(() => track() !== null && start.grid.value.steps > 0, "the grid is measured");
  });

  after(async () => {
    await page?.stop();
  });

  it("draws every tile of the home, on as many pages as they need, none left out", async () => {
    await until(() => drawn().length > 1 && drawn().length === start.pages.value.length, "a page for each");
    const footTop = () => /** @type {Element} */ (document.querySelector("carlos-start .dock4")).getBoundingClientRect().top;
    await until(() => drawn().every((element) => [...element.querySelectorAll("[data-cols]")].every((tile) => tile.getBoundingClientRect().bottom <= footTop() + 0.5)), "the tiles cut to the measured page");
    assert.ok(start.pages.value.length >= 2, "the demo's apps need more than one page");
    const wanted = home.pages.value.flat().length;
    assert.equal(document.querySelectorAll(`carlos-start .start-page-tiles ${ARRANGED}`).length, wanted);
    assert.equal(document.querySelectorAll("carlos-start [data-grid-out]").length, 0);
    for (const element of drawn()) {
      const room = element.getBoundingClientRect();
      for (const tile of element.querySelectorAll("[data-cols]")) {
        const box = tile.getBoundingClientRect();
        assert.ok(box.bottom <= footTop() + 0.5, tile.tagName + " ends above the dock");
        assert.ok(box.right <= room.right + 0.5, tile.tagName + " is inside its page");
      }
    }
  });

  it("follows the pages as they are scrolled, All apps after the last", async () => {
    const last = start.pages.value.length;
    track().scrollTo({ left: track().clientWidth, behavior: "instant" });
    await until(() => start.page.value === 1, "the second page");
    assert.equal(start.listShown.value, false);
    track().scrollTo({ left: last * track().clientWidth, behavior: "instant" });
    await until(() => start.listShown.value, "All apps");
    const foot = /** @type {HTMLElement} */ (document.querySelector("carlos-start .start-foot"));
    await until(() => foot.getBoundingClientRect().right <= track().getBoundingClientRect().left + 1, "the dock has left with the last page");
  });

  it("goes back a step at a time, and to the first page with Home", async () => {
    assert.equal(navigation.back(), true);
    await until(() => !start.listShown.value && place() === start.page.value, "off All apps");
    start.goTo(1);
    await until(() => place() === 1, "the second page");
    navigation.home();
    await until(() => place() === 0 && start.page.value === 0, "the first page");
    start.goTo(1);
    await until(() => place() === 1, "the second page again");
    assert.equal(navigation.back(), true);
    await until(() => place() === 0, "back on the first");
  });

  it("comes back to the page an app was opened from", async () => {
    start.goTo(1);
    await until(() => place() === 1, "the second page");
    windows.open("tasks");
    await until(() => windows.front.value === "tasks", "Tasks in front");
    navigation.home();
    await until(() => windows.front.value === null, "Start in front");
    assert.equal(start.page.value, 1);
    windows.close("tasks");
    start.goTo(0);
    await until(() => place() === 0, "the first page");
  });

  it("marks the pages above the dock, and goes to the one tapped", async () => {
    const marks = () => /** @type {HTMLElement[]} */ ([...document.querySelectorAll("carlos-start .start-marks button")]);
    await until(() => marks().length === start.pages.value.length + 1, "a mark for each page and for All apps");
    marks()[1].click();
    await until(() => place() === 1 && marks()[1].getAttribute("aria-current") === "page", "the second page");
    marks()[0].click();
    await until(() => place() === 0, "the first page");
  });

  it("follows a saved arrangement, its order, sizes and dock", async () => {
    await preferences.save({ homeArrangement: { version: 1, pages: [[{ id: "settings", size: "wide" }, { id: "store" }], [{ id: "tile:me" }]], dock: ["phone", "settings"] } });
    await until(() => drawn().length === 2 && drawn()[0].querySelectorAll(ARRANGED).length === 2, "the two pages");
    const first = /** @type {HTMLElement[]} */ ([...drawn()[0].querySelectorAll(ARRANGED)]);
    assert.deepEqual(first.map((tile) => [tile.getAttribute("aria-label"), tile.dataset.cols]), [["Settings", "2"], ["App Store", "1"]]);
    assert.ok(drawn()[1].querySelector("carlos-tile-person") !== null);
    assert.equal(document.querySelectorAll("carlos-start .dock4 .sq").length, 2);
    await preferences.save({ homeArrangement: null });
    await until(() => home.pages.value.flat().length > 3, "the default again");
  });
});
