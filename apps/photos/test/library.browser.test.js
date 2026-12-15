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

  it("says an HEVC video is being converted and why, starts it when enough is ready, and says when it cannot play", async () => {
    const page = await openPage(manifest, { path: "/" });
    const realFetch = window.fetch;
    const realLoad = HTMLVideoElement.prototype.load;
    let loads = 0;
    /** @type {Record<string, unknown>} */
    let status = { state: "converting", codec: "H.265 / HEVC", progress: 0.35, streamable: false };
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [{
        hash: "0123456789abcdef01234567",
        kind: "video",
        name: "phone.mov",
        title: "",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 4000,
        url: "data:video/mp4;base64,",
      }];
      photos.searchResults.value = null;
      // carlOS's media route says how the conversion goes (`?status`), 503 while it converts.
      window.fetch = async () => new Response(JSON.stringify(status), { status: status.state === "failed" ? 415 : 503 });
      HTMLVideoElement.prototype.load = function () {
        loads += 1;
      };
      (await page.find('.photos-cell[data-name="phone.mov"]')).click();
      const title = await page.find("photos-viewer .pv-video-title");
      assert.equal(title.textContent, "HEVC video");
      assert.match(document.querySelector("photos-viewer .pv-video-why")?.textContent ?? "", /patent license/);
      assert.equal(document.querySelector("photos-viewer .pv-video-step")?.textContent, "Converting · 35%");
      assert.ok(document.querySelector("photos-viewer .pv-video") instanceof HTMLVideoElement, "the player stays, to play once enough is ready");

      status = { state: "converting", codec: "H.265 / HEVC", progress: 0.5, streamable: true };
      await until(() => loads === 1, 4000);
      await until(() => document.querySelector("photos-viewer .pv-video-step")?.textContent === "Converting · 50%", 4000);

      status = { state: "failed", codec: "H.265 / HEVC", progress: 0, streamable: false };
      await until(() => document.querySelector("photos-viewer .pv-video-note")?.textContent === "This video can't be played", 4000);
      assert.equal(loads, 1, "a streamed video is loaded once");
    } finally {
      window.fetch = realFetch;
      HTMLVideoElement.prototype.load = realLoad;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      await page.stop();
    }
  });

  it("waits for a tap when carlOS converts only on request, and links to the conversion settings", async () => {
    const page = await openPage(manifest, { path: "/" });
    const realFetch = window.fetch;
    const carlos = photos._carlos;
    const original = carlos === null ? null : carlos.request;
    /** @type {string[]} */
    const asked = [];
    /** @type {unknown[]} */
    const opened = [];
    /** @type {Record<string, unknown>} */
    let status = { state: "idle", codec: "H.265 / HEVC", progress: 0, streamable: false };
    try {
      await page.find(".photos-search");
      if (carlos !== null)
        carlos.request = async (method, args) => {
          if (method === "apps.open") {
            opened.push(args);
            return null;
          }
          return original === null ? null : original(method, args);
        };
      photos.libraryItems.value = [{
        hash: "abcdef0123456789abcdef01",
        kind: "video",
        name: "waiting.mov",
        title: "",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 4000,
        url: "data:video/mp4;base64,",
      }];
      photos.searchResults.value = null;
      window.fetch = async (input) => {
        const url = String(input);
        asked.push(url.slice(url.lastIndexOf("?") + 1));
        if (url.endsWith("?convert")) status = { state: "waiting", codec: "H.265 / HEVC", progress: 0, streamable: false };
        return new Response(JSON.stringify(status), { status: 503 });
      };
      (await page.find('.photos-cell[data-name="waiting.mov"]')).click();
      const convert = await page.find("photos-viewer .pv-video-convert");
      assert.equal(convert.textContent, "Convert");
      assert.equal(document.querySelector("photos-viewer .pv-video-bar"), null, "no progress while nothing converts");

      convert.click();
      await until(() => asked.includes("convert"));
      await until(() => document.querySelector("photos-viewer .pv-video-step")?.textContent === "Waiting to convert", 4000);

      (await page.find("photos-viewer .pv-video-link")).click();
      await until(() => opened.length === 1);
      assert.deepEqual(opened[0], ["settings", "/videos"]);
    } finally {
      window.fetch = realFetch;
      if (carlos !== null && original !== null) carlos.request = original;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      await page.stop();
    }
  });
});
