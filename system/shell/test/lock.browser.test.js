import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { worker } from "@lightstart/app/web/worker";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import lock from "../src/controllers/lock.js";
import lockLook from "../src/controllers/lock-look.js";
import power from "../src/controllers/power.js";
import system from "../src/controllers/system.js";

/** @import { App } from "../../backend/contract.ts" */

/** @type {App} */
const plain = {
  id: "lock-plain",
  kind: "lockscreen",
  name: "Plain",
  description: "A lock with one button.",
  icon: { name: "", url: "", file: "", text: "", ink: false },
  color: "",
  categories: [],
  layouts: ["phone", "desktop"],
  entry: "/test/fixtures/lock-plain/index.html",
  window: null,
  adapter: null,
  uses: [],
  version: "1.0.0",
  home: null,
  lock: { theme: "", options: [], mark: "", preview: "" },
  source: "catalogue",
  tested: [],
};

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
const until = async (check, timeout = 5000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @returns {HTMLIFrameElement} */
const frame = () => {
  const found = document.querySelector(".lockscreen iframe");
  if (!(found instanceof HTMLIFrameElement)) throw new Error("no lock iframe");
  return found;
};

/** @param {string} digit */
const press = (digit) => {
  const key = document.querySelector('.lock-pin [data-digit="' + digit + '"]');
  if (!(key instanceof HTMLElement)) throw new Error("no digit " + digit);
  key.click();
};

describe("the lock's host on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    const sheet = document.createElement("link");
    sheet.rel = "stylesheet";
    sheet.href = "/src/styles.css";
    const styled = new Promise((resolve) => sheet.addEventListener("load", resolve, { once: true }));
    document.head.append(sheet);
    await styled;
    system.setModeChoice("phone");
    lock.unlock();
  });

  after(async () => {
    await page?.stop();
  });

  it("shows the plain package in a frame and unlocks with no PIN", async () => {
    lockLook.lockLooks.mutate(() => [plain]);
    await lockLook.setLook("lock-plain");
    await opened().settle();
    lock.lock();
    await until(() => document.querySelector(".lockscreen iframe") !== null);
    await until(() => lock.packageShown.value);
    const unlock = frame().contentDocument?.getElementById("unlock");
    assert.ok(unlock !== null && unlock !== undefined);
    unlock.click();
    await until(() => !lock.locked.value);
  });

  it("leaves the ground, a way to the PIN, ten seconds after a package that never draws, and no other lock", async () => {
    lockLook.lockLooks.mutate(() => [{ ...plain, id: "lock-missing", entry: "/test/fixtures/lock-missing/index.html" }]);
    await opened().settle();
    lock.lock();
    await opened().settle();
    assert.equal(document.querySelector(".lock-failed"), null);
    await until(() => document.querySelector(".lock-failed") !== null, 13000);
    assert.equal(lock.packageShown.value, false);
    lock.unlock();
  });

  it("shows no phone-only lock on a desktop, only the ground that leads to the PIN", async () => {
    system.setModeChoice("desktop");
    try {
      lockLook.lockLooks.mutate(() => [{ ...plain, id: "lock-phone-only", layouts: ["phone"] }]);
      await lockLook.setLook("lock-phone-only");
      await opened().settle();
      lock.lock();
      await until(() => document.querySelector(".lock-failed") !== null);
      assert.equal(document.querySelector(".lockscreen iframe"), null);
      lock.unlock();
    } finally {
      system.setModeChoice("phone");
    }
  });

  it("keeps a shown package when the power key locks again while locked", async () => {
    lockLook.lockLooks.mutate(() => [plain]);
    await lockLook.setLook("lock-plain");
    await opened().settle();
    lock.lock();
    await until(() => lock.packageShown.value);
    power.screenOn.value = false;
    lock.lock();
    power.screenOn.value = true;
    await new Promise((resolve) => setTimeout(resolve, 4000));
    assert.equal(document.querySelector(".lock-failed"), null);
    assert.ok(document.querySelector(".lockscreen iframe") !== null);
    lock.unlock();
  });

  it("has the next lock loaded before the screen goes off: made as this one opens, unseen, and the one that shows", async () => {
    lockLook.lockLooks.mutate(() => [plain]);
    await lockLook.setLook("lock-plain");
    lock.lock();
    await until(() => lock.packageShown.value);
    const first = frame();
    lock.unlock();
    await until(() => lock.packageShown.value && document.querySelector(".lockscreen iframe") !== null);
    const next = frame();
    const host = /** @type {HTMLElement} */ (document.querySelector("carlos-lock"));
    assert.notEqual(next, first, "a frame opens once");
    assert.equal(lock.locked.value, false);
    await until(() => host.classList.contains("away"));
    assert.equal(host.inert, true);
    assert.equal(getComputedStyle(host).visibility, "hidden");
    power.dim.value = "in";
    await until(() => host.classList.contains("ready"));
    assert.equal(getComputedStyle(host).opacity, "0", "it draws again under the fade, unseen");
    assert.equal(getComputedStyle(host).visibility, "visible");
    lock.lock();
    power.dim.value = "";
    await until(() => !host.classList.contains("ready") && !host.classList.contains("away"));
    assert.equal(host.inert, false);
    assert.equal(getComputedStyle(host).opacity, "1");
    assert.equal(frame(), next, "the lock that shows is the one that was waiting");
    assert.equal(lock.packageShown.value, true);
    lock.unlock();
  });

  it("makes the waiting lock again when its version changes, but never the one being looked at", async () => {
    await until(() => lock.packageShown.value);
    const old = frame();
    lockLook.lockLooks.mutate(() => [{ ...plain, version: "1.0.1" }]);
    await until(() => document.querySelector(".lockscreen iframe") !== null && frame() !== old && lock.packageShown.value);
    const waiting = frame();
    lock.lock();
    lockLook.lockLooks.mutate(() => [{ ...plain, version: "1.0.2" }]);
    await opened().settle();
    assert.equal(frame(), waiting);
    lock.unlock();
    await until(() => document.querySelector(".lockscreen iframe") !== null && frame() !== waiting && lock.packageShown.value);
  });

  it("makes a lock whose process ended again, and leaves the way to the PIN when it never drew", async () => {
    const old = frame();
    const gone = () => document.querySelector(".lockscreen carlos-frame")?.dispatchEvent(new CustomEvent("gone", { bubbles: true, composed: true, detail: { event: new Event("exit") } }));
    gone();
    await until(() => document.querySelector(".lockscreen iframe") !== null && frame() !== old && lock.packageShown.value);
    lockLook.lockLooks.mutate(() => [{ ...plain, id: "lock-missing", entry: "/test/fixtures/lock-missing/index.html" }]);
    await until(() => document.querySelector('.lockscreen iframe[src*="lock-missing"]') !== null);
    lock.lock();
    gone();
    await until(() => document.querySelector(".lock-failed") !== null, 2000);
    lock.unlock();
  });

  it("asks again for a package with no address to be served from as the screen comes on, and not for one that failed otherwise", async () => {
    lockLook.lockLooks.mutate(() => [plain]);
    await lockLook.setLook("lock-plain");
    await opened().settle();
    /** @param {boolean} unserved */
    const fail = async (unserved) => {
      lock.lock();
      await until(() => document.querySelector("carlos-lock carlos-component-frame") !== null);
      document.querySelector("carlos-lock carlos-component-frame")?.dispatchEvent(new CustomEvent("carlos-component-frame", { detail: { type: "failed", reason: "a test", unserved } }));
      await until(() => document.querySelector(".lock-failed") !== null, 2000);
      power.screenOn.value = false;
      await opened().settle();
      assert.ok(document.querySelector(".lock-failed") !== null, "nothing is asked with the screen off");
      power.screenOn.value = true;
    };
    await fail(true);
    await until(() => document.querySelector(".lock-failed") === null && lock.packageShown.value, 4000);
    assert.equal(lock.locked.value, true, "still locked, with the package back");
    lock.unlock();
    await opened().settle();
    await fail(false);
    await new Promise((resolve) => setTimeout(resolve, 500));
    assert.ok(document.querySelector(".lock-failed") !== null, "a package that failed otherwise is not made again");
    lock.unlock();
  });

  it("tells the package the PIN is put away when the screen goes off over it", async () => {
    lock.lock();
    lock.askPin();
    assert.equal(lock.pinEvent.value?.state, "shown");
    lock.lock();
    assert.equal(lock.pinEvent.value?.state, "cancelled", "else its face stays away behind a keypad that is gone");
    assert.equal(lock.pinShown.value, false);
    lock.unlock();
  });

  it("gives the package its time once the screen is on, not while it is off", async () => {
    lockLook.lockLooks.mutate(() => [{ ...plain, id: "lock-missing", entry: "/test/fixtures/lock-missing/index.html" }]);
    await opened().settle();
    power.screenOn.value = false;
    lock.lock();
    await opened().settle();
    await new Promise((resolve) => setTimeout(resolve, 4000));
    assert.equal(document.querySelector(".lock-failed"), null);
    power.screenOn.value = true;
    await new Promise((resolve) => setTimeout(resolve, 1000));
    assert.equal(document.querySelector(".lock-failed"), null);
    await until(() => document.querySelector(".lock-failed") !== null, 13000);
    lock.unlock();
  });

  it("locks at the start on a desktop too, not only a phone", () => {
    lock.unlock();
    system.setModeChoice("desktop");
    assert.equal(system.mode.value, "desktop");
    lock._lockedAtStart = false;
    lock.lockAtStart();
    assert.equal(lock.locked.value, true);
    lock.unlock();
    lock._lockedAtStart = true;
    system.setModeChoice("phone");
  });

  it("signs in on the desktop's lock itself: an arrow without a PIN, a field the keyboard types the PIN into with one", async () => {
    system.setModeChoice("desktop");
    const original = worker.request;
    let required = false;
    worker.request = (name, payload) => (name === "pinRequired" ? Promise.resolve(required) : original.call(worker, name, payload));
    /** @param {string} key */
    const type = (key) => document.querySelector("carlos-lock-pin")?.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
    try {
      lockLook.lockLooks.mutate(() => [plain]);
      await opened().settle();
      lock.lock();
      await until(() => lock.packageShown.value);
      await opened().find(".lock-signin-go.alone");
      /** @type {HTMLElement} */ (document.querySelector(".lock-signin-go.alone")).click();
      await until(() => !lock.locked.value, 3000);
      required = true;
      lock.lock();
      await opened().find(".lock-signin-field");
      for (const digit of "2468") type(digit);
      type("Enter");
      await until(() => !lock.locked.value, 3000);
    } finally {
      worker.request = original;
      system.setModeChoice("phone");
    }
  });

  it("shows the keypad, marks a wrong PIN and unlocks with the right one", async () => {
    const original = worker.request;
    worker.request = (name, payload) => (name === "pinRequired" ? Promise.resolve(true) : original.call(worker, name, payload));
    try {
      lockLook.lockLooks.mutate(() => [plain]);
      await opened().settle();
      lock.lock();
      await until(() => lock.packageShown.value);
      const unlock = frame().contentDocument?.getElementById("unlock");
      assert.ok(unlock !== null && unlock !== undefined);
      unlock.click();
      await until(() => lock.pinShown.value);
      await opened().find(".lock-pin");
      await opened().shows("Enter PIN");
      for (const digit of "1111") press(digit);
      await until(() => lock.pinError.value === "Wrong PIN", 2500);
      await until(() => !lock.pinWrong.value, 1000);
      for (const digit of "2468") press(digit);
      await until(() => !lock.locked.value, 3000);
    } finally {
      worker.request = original;
    }
  });
});
