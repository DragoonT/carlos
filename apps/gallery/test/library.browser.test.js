/**
 * @file Gallery over the media library in a tab, where the dev stand-in answers `library.*` at
 * level 6: the search field, the item it finds, a tag edited in the viewer, and videos played by
 * carlOS's native player or shown with their cover and the browser's fallback.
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

describe("Gallery over the library", () => {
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

      (await page.find('gallery-viewer carlos-command-bar button[aria-label="Info"]')).click();
      await until(() => photosState.sheet === "info");
      await page.find("gallery-viewer .pv-input");
      const inputs = Array.from(document.querySelectorAll("gallery-viewer .pv-input"));
      assert.equal(inputs.length, 2, "the title and the tags are editable");
      const tags = inputs[1];
      assert.ok(tags instanceof HTMLInputElement);
      typeInto(tags, "desert, dunes");

      const save = await page.find("gallery-viewer .pv-actions .pv-btn.primary");
      save.click();
      await until(() => (photos.entryFor("dunes.png")?.tags ?? []).includes("dunes"));
      assert.deepEqual(photos.entryFor("dunes.png")?.tags, ["desert", "dunes"]);
    } finally {
      await page.stop();
    }
  });

  it("shows a video's cover, play button, duration, Info and Delete in the viewer", async () => {
    const page = await openPage(manifest, { path: "/" });
    const hash = "555555555555555555555555";
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [{
        hash,
        kind: "video",
        name: "cover.mp4",
        title: "Golden clip",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 4000,
        url: "data:video/mp4;base64,AAAA",
      }];
      photos.searchResults.value = null;
      photos.posters.value = new Map([[hash, "data:image/png;base64,POSTER"]]);
      await page.navigate("/photo/cover.mp4");
      await page.find(".photos-viewer");

      const cover = await page.find(".pv-cover");
      assert.match(cover.getAttribute("style") ?? "", /POSTER/);
      const play = await page.find(".pv-play");
      assert.equal(play.getAttribute("aria-label"), "Play");
      assert.equal(document.querySelector("gallery-viewer carlos-video-player"), null);
      assert.equal((await page.find(".pv-caption")).textContent, "0:04");
      assert.notEqual(document.querySelector("gallery-viewer .pv-when"), null);
      assert.notEqual(document.querySelector('gallery-viewer carlos-command-bar button[aria-label="Info"]'), null);
      assert.notEqual(document.querySelector('gallery-viewer carlos-command-bar button[aria-label="Delete"]'), null);
    } finally {
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      photos.posters.value = new Map();
      await page.stop();
    }
  });

  it("posts from the viewer's play button and keeps the cover when the native player starts", async () => {
    const page = await openPage(manifest, { path: "/" });
    const realFetch = window.fetch;
    /** @type {Array<{ url: string, method: string, header: string | null }>} */
    const requests = [];
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [{
        hash: "666666666666666666666666",
        kind: "video",
        name: "play.mp4",
        title: "",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 4000,
        url: "/media/play.mp4?status",
      }];
      photos.searchResults.value = null;
      window.fetch = async (input, init) => {
        const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        const method = init?.method ?? "GET";
        requests.push({ url, method, header: new Headers(init?.headers).get("x-carlos-player") });
        return new Response(JSON.stringify({ mode: "starting" }), { status: 200 });
      };
      await page.navigate("/photo/play.mp4");
      await page.find(".pv-play");
      (await page.find(".pv-play")).click();
      await until(() => requests.length === 1);
      assert.equal(requests[0]?.method, "POST");
      assert.equal(requests[0]?.header, "open");
      assert.equal(requests[0]?.url, "/media/play.mp4", "the POST goes to the media URL without a query");
      await new Promise((resolve) => setTimeout(resolve, 100));
      assert.notEqual(document.querySelector("gallery-viewer .pv-cover"), null);
      assert.equal(document.querySelector("gallery-viewer .pv-video"), null);
    } finally {
      window.fetch = realFetch;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      await page.stop();
    }
  });

  it("replaces the cover with a plain video element when the native player is missing", async () => {
    const page = await openPage(manifest, { path: "/" });
    const realFetch = window.fetch;
    const url = "data:video/mp4;base64,BBBB";
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [{
        hash: "777777777777777777777777",
        kind: "video",
        name: "fallback.mp4",
        title: "",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 4000,
        url,
      }];
      photos.searchResults.value = null;
      window.fetch = async () => new Response(JSON.stringify({ mode: "missing" }), { status: 200 });
      await page.navigate("/photo/fallback.mp4");
      await page.find(".pv-play");
      (await page.find(".pv-play")).click();
      const video = /** @type {HTMLVideoElement} */ (await page.find("gallery-viewer .pv-video"));
      assert.equal(video.tagName, "VIDEO");
      assert.equal(video.getAttribute("src"), url);
      assert.equal(video.hasAttribute("controls"), true);
      assert.equal(video.hasAttribute("playsinline"), true);
      assert.equal(video.hasAttribute("autoplay"), true);
      assert.equal(document.querySelector("gallery-viewer .pv-cover"), null);
    } finally {
      window.fetch = realFetch;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      await page.stop();
    }
  });

  it("opens a video in the native player straight from the grid when it starts, and in the viewer when missing", async () => {
    const page = await openPage(manifest, { path: "/" });
    const realFetch = window.fetch;
    /** @type {Array<{ url: string, method: string, header: string | null }>} */
    const requests = [];
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [
        { hash: "aaaaaaaaaaaaaaaaaaaaaaaa", kind: "video", name: "native.mov", title: "", tags: [], size: 1000, added: Date.now(), duration: 4000, url: "/media/native.mov" },
        { hash: "bbbbbbbbbbbbbbbbbbbbbbbb", kind: "video", name: "missing.mov", title: "", tags: [], size: 1000, added: Date.now() - 1, duration: 4000, url: "/media/missing.mov" },
      ];
      photos.searchResults.value = null;
      photos.posters.value = new Map([["aaaaaaaaaaaaaaaaaaaaaaaa", "data:image/png;base64,POSTER"]]);
      window.fetch = async (input, init) => {
        const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        const method = init?.method ?? "GET";
        requests.push({ url, method, header: new Headers(init?.headers).get("x-carlos-player") });
        const mode = url.endsWith("missing.mov") ? "missing" : "starting";
        return new Response(JSON.stringify({ mode }), { status: 200 });
      };
      (await page.find('.photos-cell[data-name="native.mov"]')).click();
      await until(() => requests.length === 1);
      assert.equal(requests[0]?.method, "POST", "the grid posts straight away, with no status request");
      assert.equal(requests[0]?.header, "open");
      assert.equal(requests[0]?.url, "/media/native.mov", "the POST goes to the media URL without a query");
      await new Promise((resolve) => setTimeout(resolve, 150));
      assert.equal(document.querySelector(".photos-viewer"), null, "the native player opens straight from the grid: no viewer in between");

      (await page.find('.photos-cell[data-name="missing.mov"]')).click();
      await until(() => requests.length === 2);
      assert.equal(requests[1]?.url, "/media/missing.mov");
      await page.find("gallery-viewer .pv-play");
      assert.notEqual(document.querySelector("gallery-viewer .pv-cover"), null);
      assert.equal(document.querySelector("gallery-viewer carlos-video-player"), null);
    } finally {
      window.fetch = realFetch;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      photos.posters.value = new Map();
      await page.stop();
    }
  });

  it("swipes to the next photo over a video", async () => {
    const page = await openPage(manifest, { path: "/" });
    const realFetch = window.fetch;
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [
        { hash: "333333333333333333333333", kind: "video", name: "first.mp4", title: "", tags: [], size: 1000, added: Date.now(), duration: 4000, url: "data:video/mp4;base64,CCCC" },
        { hash: "444444444444444444444444", kind: "video", name: "second.mp4", title: "", tags: [], size: 1000, added: Date.now() - 1, duration: 5000, url: "data:video/mp4;base64,DDDD" },
      ];
      photos.searchResults.value = null;
      photos.posters.value = new Map([
        ["333333333333333333333333", "data:image/png;base64,FIRST"],
        ["444444444444444444444444", "data:image/png;base64,SECOND"],
      ]);
      window.fetch = async () => new Response(JSON.stringify({ mode: "missing" }), { status: 200 });
      (await page.find('.photos-cell[data-name="first.mp4"]')).click();
      const cover = await page.find("gallery-viewer .pv-cover");
      assert.match(cover.getAttribute("style") ?? "", /FIRST/);
      cover.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 7, button: 0, pointerType: "touch", clientX: 220, clientY: 100, bubbles: true, composed: true, cancelable: true }));
      document.dispatchEvent(new PointerEvent("pointermove", { pointerId: 7, pointerType: "touch", clientX: 80, clientY: 100, bubbles: true, composed: true }));
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
      document.dispatchEvent(new PointerEvent("pointerup", { pointerId: 7, pointerType: "touch", clientX: 80, clientY: 100, bubbles: true, composed: true }));
      await until(() => /SECOND/.test(document.querySelector("gallery-viewer .pv-cover")?.getAttribute("style") ?? ""));
      assert.equal((await page.find("gallery-viewer .pv-caption")).textContent, "0:05");
    } finally {
      window.fetch = realFetch;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      photos.posters.value = new Map();
      await page.stop();
    }
  });
});
