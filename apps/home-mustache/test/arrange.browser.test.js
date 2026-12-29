import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import home from "../src/controllers/home.js";

/** @param {() => boolean} done @param {number} [timeout] */
const until = async (done, timeout = 1000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
};

/** @param {Element} element */
const pointOf = (element) => {
  const box = element.getBoundingClientRect();
  return { x: box.left + Math.min(8, box.width / 2), y: box.top + Math.min(8, box.height / 2) };
};

const pinnedIds = () => [...document.querySelectorAll(".mh-arrange-pinned .mh-arrange-slot:not(.mh-arrange-placeholder)")].map((element) => element.getAttribute("data-id") ?? "");

/** @param {string} selector */
const find = (selector) => /** @type {HTMLElement} */ (document.querySelector(selector));

describe("arranging the Mustache home", () => {
  it("opens on a held word without opening the app, then removes, adds, moves with keys and is done", async () => {
    const opened = /** @type {string[]} */ ([]);
    const original = home.open;
    Reflect.set(home, "open", (/** @type {string} */ id) => opened.push(id));
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.find('.mh-app[data-id="browser"]');
      const word = find('.mh-app[data-id="browser"]');
      const point = pointOf(word);
      word.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 1, pointerType: "touch", button: 0, clientX: point.x, clientY: point.y }));
      await new Promise((resolve) => setTimeout(resolve, 500));
      await page.find(".mh-arrange");
      find("home-face").dispatchEvent(new PointerEvent("pointerup", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 1, pointerType: "touch", button: 0, clientX: point.x, clientY: point.y }));
      word.click();
      assert.deepEqual(opened, []);
      await new Promise((resolve) => setTimeout(resolve, 100));
      await page.shows("Your apps");
      await page.shows("The rest, by name");

      find('[aria-label="Remove Files"]').click();
      await until(() => !pinnedIds().includes("files") && document.querySelector('.mh-arrange-others [data-id="files"]') !== null);

      find('[aria-label="Add Camera"]').click();
      await until(() => pinnedIds().at(-1) === "camera" && document.querySelector('.mh-arrange-others [data-id="camera"]') === null);

      const before = pinnedIds();
      const at = before.indexOf("music");
      const button = find('.mh-arrange-main[data-id="music"]');
      button.focus();
      button.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }));
      await until(() => pinnedIds()[at - 1] === "music");
      assert.equal(pinnedIds()[at - 2], before[at - 2]);
      assert.equal(document.activeElement instanceof HTMLElement ? document.activeElement.getAttribute("data-id") : "", "music");

      find(".mh-done").click();
      await until(() => document.querySelector(".mh-arrange") === null);
      assert.ok(document.querySelector(".mh-block") !== null);
    } finally {
      Reflect.set(home, "open", original);
      await page.stop();
    }
  });

  it("lifts an item after a hold and drops it where the pointer is", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.find('.mh-app[data-id="browser"]');
      const word = find('.mh-app[data-id="browser"]');
      const menu = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
      word.dispatchEvent(menu);
      assert.equal(menu.defaultPrevented, true);
      await page.find(".mh-arrange");

      const item = find('.mh-arrange-main[data-id="browser"]');
      const point = pointOf(item);
      item.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 13, pointerType: "touch", button: 0, clientX: point.x, clientY: point.y }));
      await new Promise((resolve) => setTimeout(resolve, 230));
      find("home-arrange").dispatchEvent(new PointerEvent("pointermove", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 13, pointerType: "touch", clientX: 40, clientY: 10000 }));
      await until(() => document.querySelector(".mh-lift") !== null);
      await new Promise((resolve) => setTimeout(resolve, 40));
      const before = pinnedIds();
      find("home-arrange").dispatchEvent(new PointerEvent("pointerup", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 13, pointerType: "touch", clientX: 40, clientY: 10000 }));
      await until(() => document.querySelector(".mh-lift") === null && pinnedIds().at(-1) === "browser");
      assert.equal(pinnedIds()[0], before[0]);
      home.pressed.value += 1;
      await until(() => document.querySelector(".mh-arrange") === null);
    } finally {
      await page.stop();
    }
  });

  it("opens from a context menu and puts a cancelled drag back", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.find('.mh-app[data-id="browser"]');
      find('.mh-app[data-id="browser"]').dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
      await page.find(".mh-arrange");
      const before = pinnedIds();
      const item = find('.mh-arrange-main[data-id="browser"]');
      const point = pointOf(item);
      item.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 21, pointerType: "touch", button: 0, clientX: point.x, clientY: point.y }));
      await new Promise((resolve) => setTimeout(resolve, 230));
      find("home-arrange").dispatchEvent(new PointerEvent("pointermove", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 21, pointerType: "touch", clientX: 40, clientY: 10000 }));
      await new Promise((resolve) => setTimeout(resolve, 10));
      find("home-arrange").dispatchEvent(new PointerEvent("pointercancel", { bubbles: true, cancelable: true, isPrimary: true, pointerId: 21, pointerType: "touch", clientX: 40, clientY: 10000 }));
      await until(() => document.querySelector(".mh-lift") === null);
      assert.deepEqual(pinnedIds(), before);

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
      await until(() => document.querySelector(".mh-arrange") === null);
    } finally {
      await page.stop();
    }
  });
});
