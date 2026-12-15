import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import settings from "../src/controllers/settings.js";
import speech from "../src/controllers/speech-model.js";
import windows from "../src/controllers/windows.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/**
 * @param {string} label
 * @returns {HTMLElement}
 */
const buttonNamed = (label) => {
  const found = [...document.querySelectorAll("carlos-settings-speech lc-button")].find(
    (entry) => entry.textContent?.trim() === label,
  );
  if (!(found instanceof HTMLElement)) throw new Error("no button " + label);
  return found;
};

describe("Settings' Speech on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    windows.open("settings");
    await opened().find("carlos-app-settings");
    settings.setPage("speech");
    await opened().find("carlos-settings-speech");
  });

  after(async () => {
    await page?.stop();
  });

  it("shows the model missing, downloads it, and removes it again", async () => {
    await until(() => speech.state.value !== null && speech.state.value.model.present === false);
    await opened().shows("Not downloaded");
    assert.ok(buttonNamed("Download"));

    buttonNamed("Download").click();
    await until(() => speech.state.value?.downloading !== null);
    assert.ok(speech.state.value?.downloading !== null);
    await opened().shows("Cancel");

    await until(() => speech.state.value?.model.present === true, 6000);
    await opened().shows("Downloaded");
    assert.ok(buttonNamed("Remove"));

    buttonNamed("Remove").click();
    await until(() => speech.state.value?.model.present === false);
    await opened().shows("Not downloaded");
    assert.ok(buttonNamed("Download"));
  });
});
