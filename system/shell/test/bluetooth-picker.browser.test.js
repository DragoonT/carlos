import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import bluetooth from "../src/controllers/bluetooth.js";

/** The Weight Scale service the demo's Kitchen Scale advertises. */
const WEIGHT_SCALE = "0000181d-0000-1000-8000-00805f9b34fb";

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

describe("the Bluetooth picker, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
  });

  after(async () => {
    await page?.stop();
  });

  it("shows the app asking and the scale its service filter finds, and picks the one tapped", async () => {
    const picked = bluetooth.pickForApp("fitness", "Fitness", { services: [WEIGHT_SCALE], all: false });
    await opened().find("carlos-bluetooth-picker");
    await opened().shows("Fitness wants to use a Bluetooth device");
    await until(() => !bluetooth.appScanning.value && bluetooth.appFound.value.length === 1);
    await opened().shows("Kitchen Scale");
    await opened().shows("Nearby");
    assert.equal(document.querySelector('carlos-bluetooth-picker [data-bluetooth="C8:1F:2A:3B:4C:5D"]'), null);

    const row = document.querySelector('carlos-bluetooth-picker [data-bluetooth="C4:7A:19:3B:52:0E"]');
    assert.ok(row instanceof HTMLElement);
    row.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    assert.deepEqual(await picked, { id: "C4:7A:19:3B:52:0E", name: "Kitchen Scale" });
    await until(() => bluetooth.appPick.value === null);
  });

  it("answers null when the person cancels, and shows an unnamed beacon when all is asked for", async () => {
    const picked = bluetooth.pickForApp("fitness", "Fitness", { services: [], all: true });
    await opened().find("carlos-bluetooth-picker");
    await until(() => !bluetooth.appScanning.value && bluetooth.appFound.value.length === 3);
    await opened().shows("Unnamed device");

    const cancel = document.querySelector(".bluetooth-picker-cancel");
    assert.ok(cancel instanceof HTMLElement);
    cancel.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    assert.deepEqual(await picked, null);
    await until(() => bluetooth.appPick.value === null);
  });
});
