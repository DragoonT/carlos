/**
 * @file Photos over the media library in a tab, where the dev stand-in answers `library.*` at
 * level 6: the search field, the item it finds, and a tag edited in the viewer.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import photos from "../src/controllers/photos.js";
import photosState from "../src/controllers/photos-state.js";

/**
 * @param {() => boolean} check
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (check, timeout = 4000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @param {HTMLInputElement} input @param {string} value */
const typeInto = (input, value) => {
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
};

describe("Photos over the library", () => {
  it("shows a library video's poster when one comes, and the video element when none does", async () => {
    const page = await openPage(manifest, { path: "/" });
    const carlos = photos._carlos;
    const original = carlos === null ? null : carlos.request;
    let thumbsCalls = 0;
    try {
      await page.find(".photos-search");
      if (carlos !== null)
        carlos.request = async (method, args) => {
          if (method === "library.thumbs") thumbsCalls += 1;
          return original === null ? null : original(method, args);
        };
      photos.libraryItems.value = [{
        hash: "fedcba9876543210fedcba98",
        kind: "video",
        name: "clip.mp4",
        title: "Golden clip",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 125000,
        url: "data:video/mp4;base64,",
      }];
      photos.searchResults.value = null;
      await page.find('.photos-cell[data-name="clip.mp4"]');
      photos.requestThumb("clip.mp4");
      await until(() => thumbsCalls >= 1);
      await page.find('.photos-cell[data-name="clip.mp4"] .photos-video');
      assert.equal(photos.posters.value.size, 0, "the stand-in gives no poster");
      assert.equal((await page.find('.photos-cell[data-name="clip.mp4"]')).getAttribute("style"), "", "the cell falls back to the video element");
    } finally {
      if (carlos !== null && original !== null) carlos.request = original;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      photos.posters.value = new Map();
      await page.stop();
    }
  });

  it("searches for an item and edits its tags in the viewer", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.find(".photos-search");
      await page.find('.photos-cell[data-name="dunes.png"]');

      typeInto(/** @type {HTMLInputElement} */ (await page.find(".photos-search")), "dunes");
      await until(() => photos.searchResults.value !== null);
      (await page.find('.photos-cell[data-name="dunes.png"]')).click();
      await page.find(".photos-viewer");

      (await page.find('photos-viewer carlos-command-bar button[aria-label="Info"]')).click();
      await until(() => photosState.sheet === "info");
      await page.find("photos-viewer .pv-input");
      const inputs = Array.from(document.querySelectorAll("photos-viewer .pv-input"));
      assert.equal(inputs.length, 2, "the title and the tags are editable");
      const tags = inputs[1];
      assert.ok(tags instanceof HTMLInputElement);
      typeInto(tags, "desert, dunes");

      const save = await page.find("photos-viewer .pv-actions .pv-btn.primary");
      save.click();
      await until(() => (photos.entryFor("dunes.png")?.tags ?? []).includes("dunes"));
      assert.deepEqual(photos.entryFor("dunes.png")?.tags, ["desert", "dunes"]);
    } finally {
      await page.stop();
    }
  });
});
