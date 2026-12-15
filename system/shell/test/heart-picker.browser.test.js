import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import fitness, { pickHeartSheet } from "../src/controllers/fitness.js";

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

describe("the Bluetooth heart-rate picker, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
  });

  after(async () => {
    await page?.stop();
  });

  it("shows the sensors a scan finds and pairs the chosen one", async () => {
    const picked = pickHeartSheet("fit-demo", "Fitness");
    await opened().find("carlos-heart-picker");
    await opened().shows("Fitness wants a heart rate sensor");
    await until(() => fitness.heartScanning.value === false && fitness.heartDevices.value.length === 2);
    await opened().shows("Polar H10");
    await opened().shows("Amazfit Bip");
    await opened().shows("Nearby");
    assert.equal(fitness.heartSelected.value, "C8:1F:2A:3B:4C:5D");

    const pair = document.querySelector(".heart-picker-pair");
    assert.ok(pair instanceof HTMLElement);
    pair.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    assert.deepEqual(await picked, { device: { id: "C8:1F:2A:3B:4C:5D", name: "Polar H10" } });
    await until(() => fitness.heartRequest.value === null);
  });

  it("answers null when the person dismisses it", async () => {
    const picked = pickHeartSheet("fit-demo", "Fitness");
    await opened().find("carlos-heart-picker");
    fitness.cancelHeart();
    assert.deepEqual(await picked, { device: null });
  });
});
