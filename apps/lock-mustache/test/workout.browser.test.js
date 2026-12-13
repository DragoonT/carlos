import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";

describe("the workout and the live line on the lock", () => {
  it("draws the running workout, pauses it and adds from the live line", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.shows("Run · 5.24 km");
      await page.shows("28:41");
      await page.shows("5:28 /km · 152 bpm · zone 3");
      await page.shows("Moved");
      await page.shows("6,240 steps · 40 push-ups");

      const pause = await page.find(".mu-workout-controls button");
      pause.click();
      await page.shows("Paused");

      const action = await page.find('.mu-live-action[aria-label="Fitness: +20"]');
      assert.equal(action.textContent?.trim(), "+20");
      action.click();
      await page.shows("60 push-ups");
    } finally {
      await page.stop();
    }
  });

  it("keeps the song a single line while a workout runs, and grows it back after", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.shows("Run · 5.24 km");
      await page.shows("Águas de Março");
      assert.equal(document.querySelector(".mu-music"), null, "the grown song block gives way");
      assert.equal(document.querySelector(".mu-progress"), null);

      const dev = /** @type {{ emit?: (name: string, value: unknown) => void } | undefined} */ (Reflect.get(globalThis, "__dev"));
      dev?.emit?.("lock.workout", null);
      await page.find(".mu-music");
      assert.equal(document.querySelector(".mu-progress") !== null, true, "the song grows back");
    } finally {
      await page.stop();
    }
  });
});
