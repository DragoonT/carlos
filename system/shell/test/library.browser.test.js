import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import browser from "../src/controllers/browser.js";
import library from "../src/controllers/library.js";
import windows from "../src/controllers/windows.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

describe("the Browser's library on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null);
  });

  after(async () => {
    await page?.stop();
  });

  it("records two visits newest first in history, bookmarks one and shows it on the start page", async () => {
    const firstUrl = "https://first.example/article";
    const secondUrl = "https://second.example/notes";
    const first = browser.createTab(firstUrl);
    browser.loaded(first.id, firstUrl);
    browser.setMeta(first.id, "First Article", "");
    await until(() => library.visits.value.some((row) => row.url === firstUrl && row.title === "First Article"));
    await new Promise((resolve) => setTimeout(resolve, 10));

    const second = browser.createTab(secondUrl);
    browser.loaded(second.id, secondUrl);
    browser.setMeta(second.id, "Second Notes", "");
    await until(() => library.visits.value.some((row) => row.url === secondUrl && row.title === "Second Notes"));
    await opened().settle();

    assert.deepEqual(library.visits.value.slice(0, 2).map((row) => row.url), [secondUrl, firstUrl]);

    browser.openLibrary("history");
    await opened().settle();
    const rows = [...document.querySelectorAll("carlos-browser-library .lib-row .lib-title")].map((entry) => entry.textContent?.trim());
    assert.deepEqual(rows.slice(0, 2), ["Second Notes", "First Article"]);
    browser.closeLibrary();

    browser.activate(second.id);
    await library.addBookmark(browser.activeTab());
    await until(() => library.bookmarks.value.some((row) => row.url === secondUrl));
    browser.newTab();
    await opened().settle();
    await opened().find('carlos-browser-newtab .nt-site');
    assert.equal(document.querySelector("carlos-browser-newtab .nt-site .nt-site-name")?.textContent?.trim(), "Second Notes");
  });
});
