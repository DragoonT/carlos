import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import host from "../src/controllers/host-api.js";
import { act } from "../src/lib/actions.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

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

/** @returns {import("../src/lib/frame.js").FrameElement} */
const fakeFrame = () => /** @type {import("../src/lib/frame.js").FrameElement} */ (/** @type {unknown} */ ({}));

/** @type {import("../../backend/contract.ts").Installed} */
const app = /** @type {import("../../backend/contract.ts").Installed} */ (/** @type {unknown} */ ({
  id: "media-demo",
  kind: "light",
  name: "Studio",
  description: "A video editor.",
  icon: { name: "", url: "", file: "", text: "S", ink: false },
  color: "#4d5b70",
  categories: [],
  layouts: ["phone", "desktop"],
  entry: "https://example.com/media-demo/",
  window: null,
  adapter: null,
  uses: [],
  version: "1.0.0",
  lock: null,
  home: null,
  source: "catalogue",
  tested: [],
  api: 6,
}));

describe("the media picker, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
  });

  after(async () => {
    await page?.stop();
  });

  it("picks two images, answers their URLs, and records the grants", async () => {
    await act("apps.install", { app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (app)), choice: { granted: [], refused: [], start: false, notifications: false } });
    await until(() => apps.byId("media-demo") !== null);
    const record = apps.byId("media-demo");
    assert.ok(record !== null);
    /** @type {Array<Record<string, unknown>>} */
    const sent = [];
    const session = host.open(record, fakeFrame(), "https://example.com/", (message) => sent.push(/** @type {Record<string, unknown>} */ (message)));
    /** @param {string} id @param {string} name @param {unknown[]} args */
    const ask = (id, name, args) => host.accept(record.id, session.token + JSON.stringify({ kind: "request", id, name, payload: args }));
    try {
      ask("r1", "media.pick", [{ kinds: ["image"], multiple: true, max: 2 }]);
      await opened().find("carlos-media-picker");
      await opened().shows("Studio wants photos");
      await opened().shows("Only what you pick is shared with Studio.");
      await until(() => document.querySelectorAll(".media-picker-item").length >= 2);

      const tiles = [...document.querySelectorAll(".media-picker-item")];
      const first = /** @type {HTMLElement} */ (tiles[0]);
      const second = /** @type {HTMLElement} */ (tiles[1]);
      first.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      second.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => document.querySelectorAll(".media-picker-check").length === 2);
      await opened().shows("2 picked");

      const add = document.querySelector(".media-picker-add");
      assert.ok(add instanceof HTMLElement);
      add.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => sent.some((message) => message.id === "r1" && message.kind === "response"));
      const response = sent.find((message) => message.id === "r1");
      assert.equal(response?.ok, true);
      const picked = /** @type {{ items: Array<{ hash: string, url: string }> }} */ (response?.value);
      assert.equal(picked.items.length, 2);
      for (const item of picked.items) assert.match(item.url, /\/\.carlos\/media\/[0-9a-f]{24}$/);
      const hashes = picked.items.map((item) => item.hash);
      await until(() => hashes.every((hash) => (apps.byId("media-demo")?.media ?? []).includes(hash)));
      assert.deepEqual(apps.byId("media-demo")?.media, hashes);
    } finally {
      host.forget(record.id);
      await act("apps.uninstall", { id: "media-demo" });
    }
  });

  it("searches Discover, imports a stock item, and says another provider needs a key", async () => {
    await act("apps.install", { app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (app)), choice: { granted: [], refused: [], start: false, notifications: false } });
    await until(() => apps.byId("media-demo") !== null);
    const record = apps.byId("media-demo");
    assert.ok(record !== null);
    /** @type {Array<Record<string, unknown>>} */
    const sent = [];
    const session = host.open(record, fakeFrame(), "https://example.com/", (message) => sent.push(/** @type {Record<string, unknown>} */ (message)));
    /** @param {string} id @param {string} name @param {unknown[]} args */
    const ask = (id, name, args) => host.accept(record.id, session.token + JSON.stringify({ kind: "request", id, name, payload: args }));
    try {
      ask("r3", "media.pick", [{ kinds: ["image"], multiple: true, max: 2 }]);
      await opened().find("carlos-media-picker");
      await opened().shows("Studio wants photos");
      const discover = document.querySelector('.media-picker-place[data-place="discover"]');
      assert.ok(discover instanceof HTMLElement);
      discover.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => document.querySelectorAll(".media-picker-provider").length >= 3);
      await opened().shows("Pexels photos");
      await opened().shows("Pexels licence");

      const search = document.querySelector("lc-search.media-picker-search");
      assert.ok(search instanceof HTMLElement);
      search.dispatchEvent(new CustomEvent("search-input", { detail: "dune", bubbles: true }));
      await until(() => document.querySelectorAll(".media-picker-result").length >= 2);
      await opened().shows("Ana Pexels · Pexels licence");

      const first = document.querySelector(".media-picker-result");
      assert.ok(first instanceof HTMLElement);
      first.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => document.querySelectorAll(".media-picker-check").length === 1);
      const add = document.querySelector(".media-picker-add");
      assert.ok(add instanceof HTMLElement);
      add.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => sent.some((message) => message.id === "r3" && message.kind === "response"));
      const response = sent.find((message) => message.id === "r3");
      assert.equal(response?.ok, true);
      const picked = /** @type {{ items: Array<{ hash: string, url: string }> }} */ (response?.value);
      assert.equal(picked.items.length, 1);
      assert.match(picked.items[0].hash, /^[0-9a-f]{24}$/);
      assert.match(picked.items[0].url, /\/\.carlos\/media\/[0-9a-f]{24}$/);

      ask("r4", "media.pick", [{ kinds: ["image"] }]);
      await opened().find("carlos-media-picker");
      await opened().shows("Studio wants photos");
      const discoverAgain = document.querySelector('.media-picker-place[data-place="discover"]');
      assert.ok(discoverAgain instanceof HTMLElement);
      discoverAgain.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => document.querySelectorAll(".media-picker-provider").length >= 3);
      const giphy = document.querySelector('.media-picker-provider[data-provider="giphy"]');
      assert.ok(giphy instanceof HTMLElement);
      giphy.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      const searchAgain = document.querySelector("lc-search.media-picker-search");
      assert.ok(searchAgain instanceof HTMLElement);
      searchAgain.dispatchEvent(new CustomEvent("search-input", { detail: "dune", bubbles: true }));
      await until(() => {
        const notice = document.querySelector(".media-picker-unavailable");
        return notice !== null && (notice.textContent ?? "").includes("needs a key");
      });
      await opened().shows("Settings › Passwords");
      await opened().shows("importers/giphy");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await until(() => sent.some((message) => message.id === "r4" && message.kind === "response"));
    } finally {
      host.forget(record.id);
      await act("apps.uninstall", { id: "media-demo" });
    }
  });

  it("answers no items when the person presses Escape", async () => {
    await act("apps.install", { app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (app)), choice: { granted: [], refused: [], start: false, notifications: false } });
    await until(() => apps.byId("media-demo") !== null);
    const record = apps.byId("media-demo");
    assert.ok(record !== null);
    /** @type {Array<Record<string, unknown>>} */
    const sent = [];
    const session = host.open(record, fakeFrame(), "https://example.com/", (message) => sent.push(/** @type {Record<string, unknown>} */ (message)));
    /** @param {string} id @param {string} name @param {unknown[]} args */
    const ask = (id, name, args) => host.accept(record.id, session.token + JSON.stringify({ kind: "request", id, name, payload: args }));
    try {
      ask("r2", "media.pick", [{ kinds: ["image"] }]);
      await opened().shows("Studio wants photos");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await until(() => sent.some((message) => message.id === "r2" && message.kind === "response"));
      const response = sent.find((message) => message.id === "r2");
      assert.equal(response?.ok, true);
      assert.deepEqual(/** @type {{ items: unknown[] }} */ (response?.value).items, []);
    } finally {
      host.forget(record.id);
      await act("apps.uninstall", { id: "media-demo" });
    }
  });
});
