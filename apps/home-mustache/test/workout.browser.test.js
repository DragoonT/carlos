import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";

describe("the workout and the live line on the home", () => {
  it("draws the running workout last, pauses it and adds from the live line", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.shows("Run · 5.24 km");
      await page.shows("28:41");
      await page.shows("5:28 /km · 152 bpm · zone 3");
      await page.shows("Moved");
      await page.shows("6,240 steps · 40 push-ups");

      const action = await page.find('.mh-live-action[aria-label="Fitness: +20"]');
      assert.equal(action.textContent?.trim(), "+20");
      action.click();
      await page.shows("60 push-ups");

      const pause = await page.find(".mh-workout-controls button");
      pause.click();
      await page.shows("Paused");
    } finally {
      await page.stop();
    }
  });
});
