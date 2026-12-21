import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import carlosAi from "../src/controllers/carlos-ai.js";
import settings from "../src/controllers/settings.js";
import windows from "../src/controllers/windows.js";
import { forgetPairing, pairedComputers, savePairingRecord } from "../src/lib/carlos-keys.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;
const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/** @param {() => boolean} done @param {number} [timeout] @returns {Promise<void>} */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

describe("Settings › AI lists every paired computer", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    await forgetPairing();
    await savePairingRecord({
      id: "c-studio",
      url: "http://192.168.1.10:8765",
      hostKey: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE=",
      hostName: "Studio",
      phoneId: "phone-1",
      pairedAt: "2026-12-20T10:00:00.000Z",
    });
    await savePairingRecord({
      id: "c-mac",
      url: "http://192.168.1.11:8765",
      hostKey: "AgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgI=",
      hostName: "Mac",
      phoneId: "phone-1",
      pairedAt: "2026-12-20T11:00:00.000Z",
    });
    windows.open("settings");
    await opened().find("carlos-app-settings");
    settings.setPage("ai");
    await opened().find("carlos-settings-ai");
  });

  after(async () => {
    windows.close("settings");
    await forgetPairing();
    await page?.stop();
    page = null;
  });

  it("shows both computers, a Pair another computer row, and forgets only the chosen one", async () => {
    await until(() => carlosAi.computers.value.length === 2);
    const root = await opened().find("carlos-settings-ai");
    await opened().settle();
    assert.match(root.textContent ?? "", /Studio/);
    assert.match(root.textContent ?? "", /Mac/);
    assert.match(root.textContent ?? "", /Pair another computer/);

    const row = [...root.querySelectorAll("lc-setting-row")].find((entry) => entry.textContent?.includes("Studio"));
    assert.ok(row);
    const forget = [...row.querySelectorAll("button")].find((entry) => entry.textContent?.includes("Forget"));
    assert.ok(forget instanceof HTMLButtonElement);
    forget.click();
    await until(() => carlosAi.computers.value.length === 1);
    await opened().settle();
    const text = root.textContent ?? "";
    assert.doesNotMatch(text, /Studio/);
    assert.match(text, /Mac/);
    const list = await pairedComputers();
    assert.deepEqual(list.map((pair) => pair.id), ["c-mac"]);
  });

  it("offers the finished-turn notification setting", async () => {
    const root = await opened().find("carlos-settings-ai");
    await opened().settle();
    assert.match(root.textContent ?? "", /Finished turns/);
    const sw = root.querySelector('lc-switch[aria-label="Finished turns"]');
    assert.ok(sw);
    const input = sw.querySelector("input");
    assert.ok(input instanceof HTMLInputElement);
    assert.equal(carlosAi.notifyFinished.value, false);
    input.click();
    await until(() => carlosAi.notifyFinished.value === true);
    assert.equal(globalThis.localStorage?.getItem("carlos.notifyFinished"), "on");
    carlosAi.setNotifyFinished(false);
  });
});
