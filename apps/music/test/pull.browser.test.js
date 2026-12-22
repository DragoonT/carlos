import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import music from "../src/controllers/music.js";
import { installHost, restoreWidth, setWidth, until } from "./helpers.js";

/** @param {Element} target @param {string} type @param {number} y */
const touch = (target, type, y) => {
  const spot = new Touch({ identifier: 1, target, clientX: 0, clientY: y });
  const list = type === "touchend" || type === "touchcancel" ? [] : [spot];
  target.dispatchEvent(new TouchEvent(type, {
    touches: list, targetTouches: list, changedTouches: [spot],
    bubbles: true, composed: true, cancelable: true,
  }));
};

const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

describe("Music's pull to refresh", () => {
  afterEach(() => restoreWidth());

  it("refreshes on a pull from the top of the artists place, and not on songs", async () => {
    setWidth(390);
    const host = installHost();
    const page = await openPage(manifest, { path: "/" });
    try {
      const original = music.refresh;
      let calls = 0;
      music.refresh = async () => {
        calls += 1;
      };
      await page.shows("No music yet");
      const { seedRecords } = await import("./fixture.js");
      await seedRecords(["lamina"]);
      await Promise.all([music.albumRows.refresh(), music.trackRows.refresh()]);
      await page.shows("Zé Ramalho");
      const scroll = await page.find(".music-scroll");
      scroll.scrollTop = 0;
      touch(scroll, "touchstart", 0);
      touch(scroll, "touchmove", 220);
      await frame();
      touch(scroll, "touchend", 220);
      await until(() => calls === 1);
      assert.equal(calls, 1, "the pull refreshed once");

      music.setPlace("songs");
      await until(() => document.querySelector("music-songs .music-scroll") !== null);
      calls = 0;
      const songsScroll = await page.find("music-songs .music-scroll");
      songsScroll.scrollTop = 0;
      touch(songsScroll, "touchstart", 0);
      touch(songsScroll, "touchmove", 220);
      await frame();
      touch(songsScroll, "touchend", 220);
      await new Promise((resolve) => setTimeout(resolve, 80));
      assert.equal(calls, 0, "pulling the songs place refreshes nothing");
      music.refresh = original;
      assert.ok(host.callsOf("music.scan").length >= 1);
    } finally {
      await page.stop();
      host.restore();
    }
  });
});
