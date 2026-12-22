import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import music from "../src/controllers/music.js";
import { installHost, restoreWidth, setWidth, until } from "./helpers.js";

describe("the music with no rows", () => {
  it("shows the empty crate only once the scan answered and offers the Music folder", async () => {
    setWidth(390);
    const host = installHost();
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.shows("No music yet");
      await until(() => document.querySelector(".bare") !== null);
      assert.equal(document.querySelector(".places"), null);
      await page.shows("Copy songs to the Music folder");
      const button = await page.find(".bare .bare-action lc-button");
      button.click();
      await until(() => host.callsOf("apps.open").length === 1);
      assert.deepEqual(host.callsOf("apps.open")[0]?.args, ["files", "/folder/Music"]);
      assert.equal(music.scanAnswered.value, true);
      assert.equal(music.rowsLoaded.value, true);
      assert.equal(music.reading.value, null);
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });
});
