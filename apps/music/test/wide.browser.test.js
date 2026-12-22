/**
 * @file Music in a wide window: the same crate and now playing laid out in more room, with a Back
 * button because a window has no system Back bar.
 */
import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import music from "../src/controllers/music.js";
import { seedFixture } from "./fixture.js";
import { installHost, nowOf, restoreWidth, setWidth, until } from "./helpers.js";

describe("Music in a wide window", () => {
  afterEach(() => restoreWidth());

  it("shows the crates and a now playing with the sleeve at the left and its words at the right", async () => {
    setWidth(1060, 760);
    const host = installHost();
    const page = await openPage(manifest, { path: "/" });
    try {
      await seedFixture();
      await Promise.all([music.albumRows.refresh(), music.trackRows.refresh()]);
      await until(() => document.querySelector(".crate .rec") !== null);
      assert.equal(document.documentElement.dataset.size, "expanded");
      assert.ok(document.querySelectorAll(".crate").length >= 10);

      music.setPlace("records");
      await until(() => document.querySelectorAll(".shelf.three .rec").length >= 40);
      assert.ok(document.querySelector(".pivots") !== null);

      const queue = Array.from({ length: 11 }, (_, index) => `lamina-t${index + 1}`);
      music.now.value = nowOf("lamina", "lamina-t6", queue, 5, { title: "Galope rasante" });
      music.setPlace("artists");
      await until(() => document.querySelector(".crate.first .artist-name")?.textContent === "Zé Ramalho");
      await page.navigate("/now");
      await until(() => document.querySelector("music-now .now-layout") !== null);
      const layout = await page.find("music-now .now-layout");
      const sleeve = await page.find("music-now .now-sleeve");
      const side = await page.find("music-now .now-side");
      assert.equal(sleeve.parentElement, layout);
      assert.equal(side.parentElement, layout);
      assert.ok(sleeve.compareDocumentPosition(side) & Node.DOCUMENT_POSITION_FOLLOWING);
      const back = await page.find("music-now .now-back");
      assert.equal(back.getAttribute("aria-label"), "Back");
      assert.ok((await page.find("music-now .song")).textContent?.includes("Galope rasante"));
      assert.ok((await page.find("music-now .controls .go")) !== null);
      assert.equal(document.querySelector("music-now .strip"), null);
    } finally {
      await page.stop();
      host.restore();
    }
  });
});
