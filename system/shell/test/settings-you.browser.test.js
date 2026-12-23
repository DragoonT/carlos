import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import person from "../src/controllers/person.js";
import settings from "../src/controllers/settings.js";
import windows from "../src/controllers/windows.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/** @param {() => boolean} done @param {string} what @returns {Promise<void>} */
const until = async (done, what) => {
  const end = Date.now() + 4000;
  while (!done()) {
    if (Date.now() >= end) throw new Error("not in time: " + what);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @param {string} selector @returns {Promise<HTMLElement>} */
const part = async (selector) => {
  const found = await opened().find("carlos-settings-you " + selector);
  if (!(found instanceof HTMLElement)) throw new Error("no " + selector);
  return found;
};

describe("Settings' You", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    await person.save("User", null);
    windows.open("settings");
    await opened().find("carlos-app-settings");
    settings.setPage("you");
    await opened().find("carlos-settings-you");
  });

  after(async () => {
    await page?.stop();
  });

  it("saves a new name, and only a changed one", async () => {
    const field = await part("lc-input");
    const save = await part("lc-button");
    assert.ok(save.hasAttribute("disabled"), "nothing to save yet");
    field.dispatchEvent(new CustomEvent("input", { detail: { value: "  Alan " }, bubbles: true }));
    await until(() => !save.hasAttribute("disabled"), "Save is ready");
    save.click();
    await until(() => person.name.value === "Alan", "the name is saved");
    await person.load();
    assert.equal(person.name.value, "Alan", "the backend kept it");
    await until(() => save.hasAttribute("disabled"), "nothing left to save");
    const row = document.querySelector('carlos-app-settings lc-list-row[label="You"]');
    assert.equal(row?.getAttribute("hint"), "Alan", "the list says the name");
  });

  it("takes a photo as the picture and goes back to the background, keeping the name", async () => {
    (await part('lc-setting-row[label="Choose a photo"]')).click();
    (await part(".settings-you-photo")).click();
    await until(() => person.picture.value !== null, "the picture is saved");
    await until(() => document.querySelector("carlos-settings-you .settings-you-photo") === null, "the photos close");
    assert.ok(document.querySelector("carlos-settings-you .settings-you-picture") !== null, "the picture is shown");
    (await part('lc-setting-row[label="Use my background"]')).click();
    await until(() => person.picture.value === null, "the picture is gone");
    assert.equal(person.name.value, "Alan");
  });
});
