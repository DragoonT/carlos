import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import photos from "../src/controllers/photos.js";

describe("the photos in a tab", () => {
  it("shows the empty state and draws no cells when the library has no pictures or videos", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.find(".photos-search");
      photos.libraryItems.value = [];
      photos.searchResults.value = null;
      await page.shows("No photos yet");
      assert.equal(document.querySelector(".photos-cell"), null);
      assert.equal(document.querySelector(".photos-viewer"), null);
    } finally {
      await page.stop();
    }
  });
});
