/**
 * @file Music's library search in a tab, where the dev stand-in answers `library.*` at level 6: the
 * field finds a sound in the library, and the result plays as the Music track it is.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import music from "../src/controllers/music.js";
import album from "../src/models/album.js";
import track from "../src/models/track.js";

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

/** @param {HTMLInputElement} input @param {string} value */
const typeInto = (input, value) => {
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
};

describe("Music's library search", () => {
  it("finds a sound and plays it as its track", async () => {
    const page = await openPage(manifest, { path: "/" });
    const original = music.call;
    /** @type {unknown[][]} */
    const plays = [];
    try {
      await page.find(".music-search");
      const albumRow = await album.add({ name: "Field", artist: "Ana", year: 2026, system: false });
      const trackRow = await track.add({ album: albumRow.id, title: "Field recording", artist: "Ana", track: 1, duration: 84 });
      await Promise.all([music.albumRows.refresh(), music.trackRows.refresh()]);
      music.call = async (method, args = []) => {
        if (method === "media.play") {
          plays.push(args);
          return null;
        }
        return original.call(music, method, args);
      };

      typeInto(/** @type {HTMLInputElement} */ (await page.find(".music-search")), "field");
      await until(() => music.searchResults.value !== null);
      assert.deepEqual(music.searchResults.value?.map((item) => item.name), ["field-recording.mp3"]);

      (await page.find('.music-result[data-hash="89abcdef0123456789abcdef"]')).click();
      await until(() => plays.length === 1);
      assert.deepEqual(plays[0], [[trackRow.id], 0]);
      await page.find(".music-now");
    } finally {
      music.call = original;
      await page.stop();
    }
  });
});
