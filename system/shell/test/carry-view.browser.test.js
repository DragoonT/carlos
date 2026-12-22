import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import browser from "../src/controllers/browser.js";
import carlos from "../src/controllers/carlos.js";
import carlosAi from "../src/controllers/carlos-ai.js";
import carry from "../src/controllers/carry.js";
import lock from "../src/controllers/lock.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";
import { AIM_RISE, frameAim, ringBox, shellBox } from "../src/lib/carry.js";
import { HOLD_MS } from "../src/lib/navbar.js";
import { thingsAt } from "../src/lib/thing-script.js";

/** @import { Box, Point } from "../src/lib/carry.js" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/** @param {() => boolean} check @param {number} [timeout] @returns {Promise<void>} */
const until = async (check, timeout = 6000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @returns {Promise<void>} */
const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

/**
 * @param {EventTarget} target
 * @param {string} type
 * @param {{ x?: number, y?: number, id?: number, pointerType?: string }} [init]
 */
const point = (target, type, { x = 0, y = 0, id = 1, pointerType = "touch" } = {}) =>
  target.dispatchEvent(new PointerEvent(type, {
    pointerId: id, clientX: x, clientY: y, button: 0, pointerType,
    bubbles: true, composed: true, cancelable: true,
  }));

/** @param {Element} element @returns {Element} */
const captureless = (element) => {
  if (element instanceof HTMLElement) {
    element.setPointerCapture = () => {};
    element.releasePointerCapture = () => {};
    element.hasPointerCapture = () => true;
  }
  return element;
};

const navbar = () => /** @type {HTMLElement} */ (document.querySelector("carlos-navbar"));

/** @param {Point} at @returns {Point} */
const toWindow = (at) => {
  const { zoom } = system.viewport();
  return { x: at.x * zoom, y: at.y * zoom };
};

/** @param {Element} element @returns {Box} */
const layoutBoxOf = (element) => {
  const { zoom } = system.viewport();
  const rect = element.getBoundingClientRect();
  return { x: rect.left / zoom, y: rect.top / zoom, w: rect.width / zoom, h: rect.height / zoom };
};

/** @param {HTMLIFrameElement} iframe @param {Point} aim @returns {Box | null} */
const expectedBox = (iframe, aim) => {
  const doc = iframe.contentDocument;
  const win = iframe.contentWindow;
  if (doc === null || win === null) return null;
  const frameBox = layoutBoxOf(iframe);
  const scale = frameBox.w / win.innerWidth;
  const at = frameAim(aim, frameBox, scale);
  if (at === null) return null;
  const answer = thingsAt(doc, at.x, at.y, { own: false, text: false });
  const first = answer.chain[0];
  if (first === undefined || answer.secret) return null;
  return shellBox(first.box, frameBox, scale);
};

/** @param {Box} a @param {Box} b @returns {boolean} */
const near = (a, b) => Math.abs(a.x - b.x) <= 2 && Math.abs(a.y - b.y) <= 2 && Math.abs(a.w - b.w) <= 2 && Math.abs(a.h - b.h) <= 2;

let heldId = 0;

/** @returns {void} */
const reset = () => {
  if (heldId !== 0) {
    const bar = document.querySelector("carlos-navbar");
    if (bar instanceof Element) point(bar, "pointercancel", { id: heldId });
    heldId = 0;
  }
  carry.cancel();
  carlos.cancel();
  carlos.dismiss();
};

/** @param {number} [id] @returns {Promise<{ x: number, y: number, id: number }>} */
const holdMustache = async (id = 1) => {
  const button = navbar().querySelector('[data-nav="home"]');
  if (!(button instanceof Element)) throw new Error("no home button");
  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  point(button, "pointerdown", { x, y, id });
  heldId = id;
  await until(() => carry.carry.value.phase === "lifted", HOLD_MS + 2000);
  return { x, y, id };
};

/** @param {number} id @param {Point} layoutFinger @returns {Promise<void>} */
const moveFinger = async (id, layoutFinger) => {
  const at = toWindow(layoutFinger);
  point(navbar(), "pointermove", { x: at.x, y: at.y, id });
  await frame();
};

/** @param {number} id @param {Point} layoutFinger @returns {Promise<void>} */
const releaseFinger = async (id, layoutFinger) => {
  const at = toWindow(layoutFinger);
  point(navbar(), "pointerup", { x: at.x, y: at.y, id });
  await frame();
};

describe("the carry on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/src/styles.css";
    await new Promise((resolve, reject) => {
      link.onload = () => resolve(undefined);
      link.onerror = () => reject(new Error("the page's stylesheet did not load"));
      document.head.append(link);
    });
    system.setModeChoice("phone");
    system.width.value = 390;
    carlosAi.setEnabled(true);
    carlos.attachVoice({
      prepare: async () => undefined,
      start: async () => undefined,
      stop: async () => null,
      cancel: async () => undefined,
      transcribe: async () => "",
    });
    lock.unlock();
    captureless(navbar());
    await until(() => navbar() !== null && document.querySelector("carlos-carry") !== null);
    await until(() => {
      const home = document.querySelector('carlos-component-frame[component="home"] iframe');
      return home instanceof HTMLIFrameElement && home.contentDocument?.body?.children.length !== undefined && home.contentDocument.body.children.length > 0;
    }, 12000);
  });

  after(async () => {
    reset();
    await page?.stop();
    page = null;
  });

  it("lifts on a hold with the face closed, and rings the thing under the aim over the home", async () => {
    const home = /** @type {HTMLIFrameElement} */ (document.querySelector('carlos-component-frame[component="home"] iframe'));
    const box = layoutBoxOf(home);
    const aim = { x: box.x + box.w / 2, y: box.y + box.h / 2 };
    const start = await holdMustache(1);
    try {
      assert.equal(carry.carry.value.phase, "lifted");
      assert.equal(carlos.phase.value, "listening");
      assert.equal(document.querySelector("carlos-face .face.open"), null, "the face stays closed while carrying");
      await until(() => document.querySelector("carlos-carry .mark") !== null && document.querySelector("carlos-carry .hole") !== null, 2000);
      const homeIcon = document.querySelector('carlos-navbar [data-nav="home"] lc-icon');
      assert.ok(homeIcon instanceof Element);
      assert.equal(getComputedStyle(homeIcon).opacity, "0", "the bar's mustache gives way to the outline");

      await moveFinger(1, { x: aim.x, y: aim.y + AIM_RISE });
      await until(() => carry.thing.value !== null, 4000);
      const expected = expectedBox(home, aim);
      assert.ok(expected !== null, "the home frame has a thing at the aim");
      assert.ok(near(/** @type {Box} */ (carry.thing.value?.box), expected), "the controller's box matches the thing");
      await until(() => {
        const ring = document.querySelector("carlos-carry .ring");
        return ring instanceof Element && near(layoutBoxOf(ring), ringBox(expected, system.viewport()));
      }, 2000);
      await releaseFinger(1, { x: aim.x, y: aim.y + AIM_RISE });
    } finally {
      reset();
    }
    assert.ok(start.id > 0);
  });

  it("rings the thing in a demo app and keeps the full thing in pointed when let go", async () => {
    assert.equal(apps.open("messages"), true);
    await until(() => windows.front.value === "app:messages", 4000);
    await until(() => {
      const app = document.querySelector('.fwin[data-app="app:messages"] iframe');
      return app instanceof HTMLIFrameElement && app.contentDocument?.body?.children.length !== undefined && app.contentDocument.body.children.length > 0;
    }, 12000);
    const app = /** @type {HTMLIFrameElement} */ (document.querySelector('.fwin[data-app="app:messages"] iframe'));
    const box = layoutBoxOf(app);
    const aim = { x: box.x + box.w / 2, y: box.y + box.h / 2 };
    await holdMustache(2);
    try {
      await moveFinger(2, { x: aim.x, y: aim.y + AIM_RISE });
      await until(() => carry.thing.value !== null, 4000);
      const expected = expectedBox(app, aim);
      assert.ok(expected !== null, "the app frame has a thing at the aim");
      assert.ok(near(/** @type {Box} */ (carry.thing.value?.box), expected));
      await until(() => {
        const ring = document.querySelector("carlos-carry .ring");
        return ring instanceof Element && near(layoutBoxOf(ring), ringBox(expected, system.viewport()));
      }, 2000);

      await releaseFinger(2, { x: aim.x, y: aim.y + AIM_RISE });
      await until(() => carry.pointed.value !== null, 2000);
      assert.equal(carry.carry.value.phase, "idle");
      assert.ok(near(/** @type {Box} */ (carry.pointed.value?.box), expected));
      const text = carry.pointed.value?.answer.chain[0].text;
      assert.equal(typeof text, "string", "the full ask carries the thing's text");
    } finally {
      reset();
      windows.close("app:messages");
      await until(() => windows.front.value === null, 3000);
    }
  });

  it("keeps the face closed until the mustache is let go when the microphone cannot be used", async () => {
    const voice = {
      prepare: async () => undefined,
      stop: async () => null,
      cancel: async () => undefined,
      transcribe: async () => "",
    };
    carlos.attachVoice({ ...voice, start: async () => { throw new Error("no microphone"); } });
    await holdMustache(6);
    try {
      await until(() => carlos.phase.value !== "listening", 2000);
      await moveFinger(6, { x: 195, y: 360 });
      await until(() => carry.carry.value.phase === "carrying", 2000);
      assert.equal(document.querySelector("carlos-face .face.open"), null, "nothing covers what is being pointed at");
      await releaseFinger(6, { x: 195, y: 360 });
      await until(() => document.querySelector("carlos-face .face.open") !== null, 2000);
    } finally {
      reset();
      carlos.attachVoice({ ...voice, start: async () => undefined });
    }
  });

  it("cancels and goes idle when put back in the bar", async () => {
    await holdMustache(3);
    try {
      await moveFinger(3, { x: 195, y: 360 });
      await until(() => carry.carry.value.phase === "carrying", 2000);
      await moveFinger(3, { x: 195, y: 800 });
      await until(() => carry.carry.value.phase === "returning", 2000);
      await releaseFinger(3, { x: 195, y: 800 });
      await until(() => carry.carry.value.phase === "idle", 2000);
      assert.equal(carlos.phase.value, "idle");
      assert.equal(document.querySelector("carlos-face .face.open"), null, "nothing is said about a mustache put back");
      assert.equal(carry.pointed.value, null);
      assert.equal(document.querySelector("carlos-carry .mark"), null);
    } finally {
      reset();
    }
  });

  it("refuses a private tab before running any code in its frame", async () => {
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null, 4000);
    const tab = browser.newPrivateTab();
    browser.navigateTo(tab.id, "https://example.com/");
    browser.activate(tab.id);
    await until(() => document.querySelector('carlos-browser-frame [data-tab="' + tab.id + '"]') !== null, 4000);
    const iframe = /** @type {HTMLIFrameElement} */ (document.querySelector('carlos-browser-frame [data-tab="' + tab.id + '"]'));
    let ran = false;
    const controlled = /** @type {HTMLIFrameElement & { executeScript: (details: unknown) => Promise<unknown> }} */ (/** @type {unknown} */ (iframe));
    controlled.executeScript = () => {
      ran = true;
      return Promise.resolve("[]");
    };
    const box = layoutBoxOf(iframe);
    const aim = { x: box.x + box.w / 2, y: box.y + box.h / 2 };
    await holdMustache(4);
    try {
      ran = false;
      await moveFinger(4, { x: aim.x, y: aim.y + AIM_RISE });
      await until(() => carry.refused.value === "private", 4000);
      assert.equal(carry.thing.value, null);
      assert.equal(ran, false, "no code was run in the private frame");
      await until(() => document.querySelector("carlos-carry .refuse-line") !== null, 2000);
    } finally {
      reset();
      browser.closeTab(tab.id);
      windows.close("browser");
      await until(() => windows.front.value === null, 3000);
    }
  });

  it("still goes home on a quick tap on the mustache", async () => {
    assert.equal(apps.open("messages"), true);
    await until(() => windows.front.value === "app:messages", 4000);
    const button = navbar().querySelector('[data-nav="home"]');
    if (!(button instanceof Element)) throw new Error("no home button");
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    point(button, "pointerdown", { x, y, id: 5 });
    point(button, "pointerup", { x, y, id: 5 });
    await frame();
    await until(() => windows.front.value === null, 3000);
    assert.equal(carry.carry.value.phase, "idle");
    windows.close("app:messages");
    await until(() => document.querySelector('.fwin[data-app="app:messages"]') === null, 3000);
  });
});
