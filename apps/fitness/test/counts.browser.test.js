import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import exercise from "../src/models/exercise.js";
import fitness from "../src/controllers/fitness.js";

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

/** @param {string} text @returns {boolean} */
const says = (text) => (typeof document.body.textContent === "string" ? document.body.textContent.includes(text) : false);

describe("Counts in a tab", () => {
  before(async () => {
    page = await openPage(manifest, { path: "/", seed: false });
  });

  after(async () => {
    await page?.stop();
  });

  it("adds 20 push-ups twice, shows 40, and undoes once to 20", async () => {
    await opened().shows("Counts");
    await exercise.add({ name: "Push-ups", step: 20 });
    await fitness.exercises.refresh();
    await until(() => document.querySelector('button.fit-amount[data-amount="20"]') !== null);

    const amount = () => document.querySelector('button.fit-amount[data-amount="20"]');
    const click = () => {
      const button = amount();
      assert.ok(button instanceof HTMLElement, "the +20 button is there");
      button.click();
    };

    click();
    await until(() => says("20 today"));
    click();
    await until(() => says("40 today"));

    const undo = await opened().find(".fit-undo");
    undo.click();
    await until(() => says("20 today") && !says("40 today"));
  });
});
