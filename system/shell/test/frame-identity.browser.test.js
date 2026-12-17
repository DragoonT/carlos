import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import identity from "../src/controllers/identity.js";
import lock from "../src/controllers/lock.js";
import preferences from "../src/controllers/preferences.js";
import { applyFrameIdentity } from "../src/attach/identity.js";
import { attachLightFrame } from "../src/lib/light-frame.js";
import { unnavigated } from "../src/lib/frame.js";

/** @import { FrameElement } from "../src/lib/frame.js" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/**
 * @param {() => boolean} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 3000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

const lightApp = /** @type {import("../../backend/contract.ts").Installed} */ (/** @type {unknown} */ ({
  id: "home-demo",
  kind: "home",
  name: "Home Demo",
  description: "A home package.",
  icon: { name: "", url: "", file: "", text: "H", ink: false },
  color: "#4d5b70",
  categories: [],
  layouts: ["phone"],
  entry: "https://example.com/home-demo/",
  window: null,
  adapter: null,
  uses: [],
  version: "1.0.0",
  lock: null,
  home: null,
  source: "catalogue",
  tested: [],
}));

/**
 * A controlled frame's element: the scripts it was given, and a loadstop for each address set.
 * @returns {FrameElement & { codes: string[] }}
 */
const fakeFrame = () => {
  const frame = /** @type {FrameElement & { codes: string[] }} */ (/** @type {unknown} */ (document.createElement("div")));
  frame.codes = [];
  frame.executeScript = (details) => {
    frame.codes.push(details.code);
    return Promise.resolve([]);
  };
  frame.addContentScripts = () => Promise.resolve();
  const set = frame.setAttribute.bind(frame);
  frame.setAttribute = (name, value) => {
    set(name, value);
    if (name === "src") setTimeout(() => frame.dispatchEvent(new Event("loadstop")), 0);
  };
  document.body.append(frame);
  return frame;
};

describe("a frame's identity", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    lock.unlock();
    await identity.load();
  });

  after(async () => {
    await page?.stop();
  });

  it("sends a home or Light app's frame to its own address", async () => {
    const frame = fakeFrame();
    await attachLightFrame(frame, lightApp, lightApp.entry, new WeakSet(), () => undefined);
    assert.equal(frame.getAttribute("src"), lightApp.entry, "the frame must not be left on about:blank");
    frame.remove();
  });

  it("leaves a site's frame alone when it wants the machine's own identity", async () => {
    const frame = fakeFrame();
    const mode = await applyFrameIdentity(frame, "example.com");
    assert.equal(mode, identity.identities.peek()?.default);
    assert.equal(frame.getAttribute("src"), null);
    assert.deepEqual(frame.codes, []);
    frame.remove();
  });

  it("gives a site another identity on about:blank, and the next site the machine's own back", async () => {
    const other = identity.identities.peek()?.default === "desktop" ? "mobile" : "desktop";
    await preferences.save({ siteAgents: { "other.example.com": other } });
    await until(() => preferences.saved.value?.siteAgents?.["other.example.com"] === other);
    const frame = fakeFrame();
    assert.equal(await applyFrameIdentity(frame, "other.example.com"), other);
    assert.equal(frame.getAttribute("src"), "about:blank");
    assert.equal(unnavigated(frame), true, "a site app still navigates a frame left on about:blank");
    assert.equal(frame.codes.length, 1);
    await applyFrameIdentity(frame, "example.com");
    assert.equal(frame.codes.length, 2, "the frame is set back to the machine's identity");
    await applyFrameIdentity(frame, "example.com");
    assert.equal(frame.codes.length, 2, "and not again while it has it");
    await preferences.save({ siteAgents: {} });
    frame.remove();
  });
});
