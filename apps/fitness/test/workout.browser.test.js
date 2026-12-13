import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import workout from "../src/controllers/workout.js";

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
const until = async (check, timeout = 6000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
};

describe("a run in a tab", () => {
  before(async () => {
    page = await openPage(manifest, { path: "/start", seed: true });
  });

  after(async () => {
    await page?.stop();
  });

  it("starts, gets samples, pauses, holds to end, and shows the splits", async () => {
    await opened().shows("Run");
    const start = await opened().find(".fit-start-button");
    start.click();
    await until(() => workout.session.value !== null);
    await until(() => (workout.session.value?.samples.length ?? 0) >= 2);

    const pause = await opened().find(".fit-run-actions .fit-primary");
    pause.click();
    await until(() => workout.session.value?.paused === true);

    const hold = await opened().find(".fit-hold");
    hold.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 1200));
    hold.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));

    await until(() => workout.finished.value !== null);
    assert.ok((workout.finished.value?.splits.length ?? 0) >= 1, "the summary has a split");
    await opened().shows("Splits per km");
    await opened().shows("Time in zones");
    assert.equal(workout.session.value, null);
  });
});
