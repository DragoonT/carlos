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

  it("draws a video with carlOS's player, its src, poster and the app's carlOS client", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.find(".photos-search");
      const hash = "111111111111111111111111";
      const url = "data:video/mp4;base64,AAAA";
      photos.libraryItems.value = [{
        hash,
        kind: "video",
        name: "clip.mp4",
        title: "Golden clip",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 4000,
        url,
      }];
      photos.searchResults.value = null;
      photos.posters.value = new Map([[hash, "data:image/png;base64,POSTER"]]);
      (await page.find('.photos-cell[data-name="clip.mp4"]')).click();
      const player = /** @type {HTMLElement & { src: string, poster: string, title: string, back: boolean, host: unknown }} */ (await page.find("photos-viewer carlos-video-player"));
      const carlos = await photos.host();
      assert.equal(player.src, url);
      assert.equal(player.poster, "data:image/png;base64,POSTER");
      assert.equal(player.title, "");
      assert.equal(player.back, false);
      assert.equal(player.host, carlos, "the player gets the client object, not its promise");
      assert.equal(carlos instanceof Promise, false);
      assert.equal(player.querySelector('[part~="carlos-video-player-back"]'), null);
      assert.equal(document.querySelector("photos-viewer .pv-video"), null, "the old video markup is gone");
      assert.equal(document.querySelector("photos-viewer .pv-video-note"), null, "the waiting pane is gone");
    } finally {
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      photos.posters.value = new Map();
      await page.stop();
    }
  });

  it("hides Photos' date line and command band while the player is fullscreen, and brings them back", async () => {
    const page = await openPage(manifest, { path: "/" });
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/src/styles.css";
    try {
      await new Promise((resolve, reject) => {
        css.onload = () => resolve(undefined);
        css.onerror = () => reject(new Error("the page's stylesheet did not load"));
        document.head.append(css);
      });
      await page.find(".photos-search");
      photos.libraryItems.value = [{
        hash: "222222222222222222222222",
        kind: "video",
        name: "full.mp4",
        title: "",
        tags: [],
        size: 1000,
        added: Date.now(),
        duration: 4000,
        url: "data:video/mp4;base64,BBBB",
      }];
      photos.searchResults.value = null;
      (await page.find('.photos-cell[data-name="full.mp4"]')).click();
      const player = await page.find("photos-viewer carlos-video-player");
      const viewer = await page.find(".photos-viewer-view > .photos-viewer");
      /** @param {string} selector */
      const styleOf = async (selector) => getComputedStyle(/** @type {HTMLElement} */ (await page.find(selector))).display;
      assert.notEqual(await styleOf(".photos-viewer-view > .photos-viewer > .pv-top"), "none");
      assert.notEqual(await styleOf(".photos-viewer-view > .photos-viewer > carlos-command-bar"), "none");

      player.dispatchEvent(new CustomEvent("fullscreen", { detail: { on: true }, bubbles: true }));
      await until(() => viewer.classList.contains("video-fullscreen"));
      assert.equal(await styleOf(".photos-viewer-view > .photos-viewer > .pv-top"), "none", "the date line goes");
      assert.equal(await styleOf(".photos-viewer-view > .photos-viewer > carlos-command-bar"), "none", "the command band goes");

      player.dispatchEvent(new CustomEvent("fullscreen", { detail: { on: false }, bubbles: true }));
      await until(() => !viewer.classList.contains("video-fullscreen"));
      assert.notEqual(await styleOf(".photos-viewer-view > .photos-viewer > .pv-top"), "none", "the date line comes back");
      assert.notEqual(await styleOf(".photos-viewer-view > .photos-viewer > carlos-command-bar"), "none", "the command band comes back");
    } finally {
      css.remove();
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      await page.stop();
    }
  });

  it("swipes to the next photo over a video", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [
        { hash: "333333333333333333333333", kind: "video", name: "first.mp4", title: "", tags: [], size: 1000, added: Date.now(), duration: 4000, url: "data:video/mp4;base64,CCCC" },
        { hash: "444444444444444444444444", kind: "video", name: "second.mp4", title: "", tags: [], size: 1000, added: Date.now() - 1, duration: 5000, url: "data:video/mp4;base64,DDDD" },
      ];
      photos.searchResults.value = null;
      (await page.find('.photos-cell[data-name="first.mp4"]')).click();
      const player = await page.find("photos-viewer carlos-video-player");
      player.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 7, button: 0, pointerType: "touch", clientX: 220, clientY: 100, bubbles: true, composed: true, cancelable: true }));
      document.dispatchEvent(new PointerEvent("pointermove", { pointerId: 7, pointerType: "touch", clientX: 80, clientY: 100, bubbles: true, composed: true }));
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
      document.dispatchEvent(new PointerEvent("pointerup", { pointerId: 7, pointerType: "touch", clientX: 80, clientY: 100, bubbles: true, composed: true }));
      await until(() => /** @type {{ src?: string } | null} */ (/** @type {unknown} */ (document.querySelector("photos-viewer carlos-video-player")))?.src === "data:video/mp4;base64,DDDD");
      assert.match(/** @type {HTMLElement} */ (await page.find(".pv-caption")).textContent ?? "", /0:05/);
    } finally {
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      await page.stop();
    }
  });
  it("opens a video in the native player when the media route says so, with the header and no query, and says when missing", async () => {
    const page = await openPage(manifest, { path: "/" });
    const realFetch = window.fetch;
    /** @type {Array<{ url: string, method: string, header: string | null }>} */
    const posts = [];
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
        if (method === "POST") {
          posts.push({ url, method, header: new Headers(init?.headers).get("x-carlos-player") });
          const mode = url.endsWith("missing.mov") ? "missing" : "starting";
          return new Response(JSON.stringify({ mode }), { status: 200 });
        }
        return new Response(JSON.stringify({ state: "native", progress: 1, streamable: true, codec: "h264", player: "native" }), { status: 200 });
      };
      (await page.find('.photos-cell[data-name="native.mov"]')).click();
      const note = await page.find("photos-viewer .pv-native-note");
      await until(() => posts.length === 1);
      assert.equal(posts[0]?.method, "POST");
      assert.equal(posts[0]?.header, "open");
      assert.equal(posts[0]?.url, "/media/native.mov", "the POST goes to the media URL without a query");
      assert.equal(note.textContent, "Playing in the native player");
      assert.equal(document.querySelector("photos-viewer carlos-video-player"), null, "the page's player is not drawn");
      const cover = await page.find("photos-viewer .pv-native-cover");
      assert.match(cover.getAttribute("style") ?? "", /POSTER/);

      globalThis.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      await until(() => document.querySelector(".photos-viewer") === null);
      (await page.find('.photos-cell[data-name="missing.mov"]')).click();
      const missing = await page.find("photos-viewer .pv-native-note");
      await until(() => posts.length === 2);
      assert.equal(posts[1]?.url, "/media/missing.mov");
      await until(() => missing.textContent === "carlOS's native player is not installed");
    } finally {
      window.fetch = realFetch;
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      photos.posters.value = new Map();
      photos.videoPlayers.value = new Map();
      photos.nativePlayers.value = new Map();
      await page.stop();
    }
  });

});
