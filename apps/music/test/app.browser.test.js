import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import music from "../src/controllers/music.js";
import { seedRecords, seedFixture } from "./fixture.js";
import { installHost, nowOf, pointer, restoreWidth, setWidth, until } from "./helpers.js";

const lamp = () => {
  const tracks = Array.from({ length: 11 }, (_, index) => `lamina-t${index + 1}`);
  return tracks;
};

/** @param {string[]} ids */
const waitRows = async (ids) => {
  await seedRecords(ids);
  await Promise.all([music.albumRows.refresh(), music.trackRows.refresh()]);
};

afterEach(() => {
  localStorage.clear();
});

describe("Music on a phone", () => {
  it("writes a record's name on the sleeve it draws when there is no cover", async () => {
    setWidth(390);
    const host = installHost({});
    const page = await openPage(manifest, { path: "/album/lamina" });
    try {
      await waitRows(["lamina"]);
      const drawn = () => Array.from(document.querySelectorAll("music-record music-sleeve svg text"));
      await until(() => drawn().length > 0);
      const lines = drawn();
      assert.equal(lines.map((line) => line.textContent).join(" "), "A Terceira Lâmina");
      for (const line of lines) assert.ok(line instanceof SVGTextElement, "the browser draws only text made as SVG");
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });

  for (const [way, selector] of [["the back arrow", "music-now .now-back"], ["the button", "music-now .acts2 lc-button"]])
    it(`opened at Now playing with nothing playing, leads to the collection by ${way}`, async () => {
      setWidth(390);
      const host = installHost({});
      const page = await openPage(manifest, { path: "/now" });
      try {
        await waitRows(["lamina"]);
        await until(() => document.querySelector(selector) !== null);
        /** @type {HTMLElement} */ (document.querySelector(selector)).click();
        await until(() => document.querySelector("music-collection .crate") !== null);
        assert.equal(document.querySelector("music-now"), null);
      } finally {
        await page.stop();
        host.restore();
        restoreWidth();
      }
    });

  it("draws the rows while music.scan never answers", async () => {
    setWidth(390);
    const host = installHost({ "music.scan": () => new Promise(() => {}) });
    const page = await openPage(manifest, { path: "/" });
    try {
      await until(() => host.callsOf("music.scan").length === 1);
      await waitRows(["lamina", "cavalo"]);
      await until(() => document.querySelector(".crate .rec") !== null);
      assert.equal(music.scanAnswered.value, false);
      assert.equal(document.querySelector(".bare"), null, "the empty crate waits for the scan");
      assert.equal(document.querySelectorAll(".crate").length, 2);
      await page.shows("Zé Ramalho");
      await page.shows("Alceu Valença");
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });

  it("answers a song press with opening at once, stays on the record, and shows the failed board on a refusal", async () => {
    setWidth(390);
    let rejectPlay = null;
    let plays = 0;
    const host = installHost({
      "media.play": () => {
        plays += 1;
        return new Promise((_resolve, reject) => { rejectPlay = reject; });
      },
    });
    const page = await openPage(manifest, { path: "/album/lamina" });
    try {
      await waitRows(["lamina"]);
      const row = await page.find('.song-row[data-track="lamina-t1"]');
      row.click();
      await until(() => music.playStatus.value.state === "opening");
      assert.equal(music.playStatus.value.trackId, "lamina-t1");
      assert.equal(document.querySelector("music-record") !== null, true, "the record page stays");
      await until(() => row.classList.contains("on"));
      assert.equal((await page.find(".strip .t")).textContent?.includes("Canção agalopada"), true);
      const playCall = host.callsOf("media.play")[0];
      assert.deepEqual(playCall?.args, [lamp(), 0]);

      (await page.find(".strip-main")).click();
      await until(() => document.querySelector("music-now") !== null);
      await page.find(".go.opening");
      await page.shows("Opening the song");
      assert.ok((await page.find(".song")).textContent?.includes("Canção agalopada"));

      assert.ok(typeof rejectPlay === "function");
      /** @type {(reason: unknown) => void} */ (rejectPlay)(new Error("the file is damaged"));
      await until(() => document.querySelector(".say")?.textContent?.includes("damaged") === true);
      await page.shows("This song's file is damaged and cannot be played.");
      const buttons = Array.from(document.querySelectorAll(".acts2 lc-button")).map((element) => element.textContent?.trim());
      assert.deepEqual(buttons, ["Play the next song", "Try again"]);
      (await page.find(".acts2 lc-button")).click();
      await until(() => host.callsOf("media.next").length === 1);
      assert.equal(plays, 1);
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });

  it("marks the playing row, shows it in the strip and opens now playing from the strip", async () => {
    setWidth(390);
    const host = installHost({
      "media.play": (args) => {
        const ids = Array.isArray(args[0]) ? args[0] : [];
        const index = Number(args[1]) || 0;
        const id = String(ids[index] ?? "");
        music.now.value = nowOf("lamina", id, ids.map(String), index, { title: id === "lamina-t7" ? "Kamikaze" : "Galope rasante" });
        return null;
      },
    });
    const page = await openPage(manifest, { path: "/album/lamina" });
    try {
      await waitRows(["lamina"]);
      const queue = lamp();
      music.now.value = nowOf("lamina", "lamina-t6", queue, 5, { title: "Galope rasante" });
      await until(() => document.querySelector('.song-row[data-track="lamina-t6"]')?.classList.contains("on") === true);
      const playing = await page.find('.song-row[data-track="lamina-t6"]');
      assert.equal(playing.getAttribute("aria-current"), "true");
      assert.ok((await page.find(".strip .t")).textContent?.includes("Galope rasante"));
      assert.equal(document.querySelector("music-record") !== null, true);

      (await page.find(".strip-main")).click();
      await until(() => document.querySelector("music-now") !== null);
      assert.ok((await page.find(".song")).textContent?.includes("Galope rasante"));
      assert.equal((await page.find(".from")).textContent, "Zé Ramalho, A Terceira Lâmina");
      assert.ok((await page.find(".next")).textContent?.includes("Kamikaze"));
      await page.find(".controls .go");
      assert.equal(document.querySelectorAll(".controls .ctl").length, 4);
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });

  it("shows the reading line while the library is read, and the empty crate only after", async () => {
    setWidth(390);
    const host = installHost();
    const page = await openPage(manifest, { path: "/" });
    try {
      await waitRows(["lamina"]);
      await until(() => document.querySelector(".crate") !== null);
      music.reading.value = { done: 412, total: 1246 };
      await page.shows("Reading your music, 412 of 1,246 songs");
      const fill = await page.find(".reading .line i");
      assert.match(fill.getAttribute("style") ?? "", /^width:\s*33\.06/);
      assert.ok(document.querySelector(".crate .rec") !== null);
      music.reading.value = null;
      await until(() => document.querySelector(".reading") === null);
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });

  it("jumps by the alphabet column, draws only the rows on screen and filters with the find field", async () => {
    setWidth(390);
    const host = installHost();
    const page = await openPage(manifest, { path: "/" });
    try {
      await seedFixture();
      await Promise.all([music.albumRows.refresh(), music.trackRows.refresh()]);
      await until(() => music.songs.value.length > 100);
      music.setPlace("songs");
      await until(() => document.querySelector("music-songs .music-scroll") !== null);
      await until(() => document.querySelectorAll(".song-row").length > 0);
      const total = music.visibleSongs.value.length;
      const drawn = document.querySelectorAll(".song-row").length;
      assert.ok(drawn < total / 4, `draws ${String(drawn)} of ${String(total)} rows`);

      const az = await page.find(".az");
      const letters = Array.from(az.querySelectorAll(":scope > *")).map((element) => element.textContent);
      const c = letters.indexOf("C");
      assert.ok(c >= 0);
      const rect = az.getBoundingClientRect();
      pointer(az, "pointerdown", rect.left + 10, rect.top + ((c + 0.5) / letters.length) * rect.height);
      await until(() => document.querySelector(".az b")?.textContent === "C");
      const body = await page.find("music-songs .music-scroll");
      await until(() => body.scrollTop > 0);
      await until(() => Array.from(document.querySelectorAll(".song-row")).some((row) => row.textContent?.includes("Canção agalopada")));
      assert.ok(document.querySelectorAll(".song-row").length < total / 4);

      const search = await page.find("music-songs lc-search");
      const input = search.querySelector("input");
      assert.ok(input instanceof HTMLInputElement);
      input.value = "tropic";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await until(() => music.query.value === "tropic");
      await page.shows("2 songs");
      await until(() => document.querySelectorAll(".song-row").length === 2);
      assert.equal(document.querySelector(".az"), null);
      const titles = Array.from(document.querySelectorAll(".song-row .what .clip:first-child")).map((node) => node.textContent);
      assert.deepEqual(titles, ["Morena Tropicana", "Tropicana"]);
      assert.ok(document.querySelectorAll(".song-row").length === 2);
      assert.equal(document.querySelectorAll(".under").length, 1);
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });

  it("raises the queue sheet, plays that place, and swipes a row out", async () => {
    setWidth(390);
    const host = installHost({
      "media.play": (args) => {
        const ids = Array.isArray(args[0]) ? args[0] : [];
        const index = Number(args[1]) || 0;
        const id = String(ids[index] ?? "");
        music.now.value = nowOf("lamina", id, ids.map(String), index, { title: id === "lamina-t7" ? "Kamikaze" : "Galope rasante" });
        return null;
      },
    });
    const page = await openPage(manifest, { path: "/now" });
    try {
      await waitRows(["lamina"]);
      const queue = lamp();
      music.now.value = nowOf("lamina", "lamina-t6", queue, 5, { title: "Galope rasante" });
      await until(() => document.querySelector("music-now .go") !== null);
      const skip = Array.from(document.querySelectorAll("music-now .controls button")).find((button) => button.getAttribute("aria-label") === "Next");
      assert.ok(skip instanceof HTMLElement);
      skip.click();
      await until(() => host.callsOf("media.next").length === 1);
      assert.equal(document.querySelector("music-queue carlos-sheet"), null, "Next skips; only the line raises the queue");
      (await page.find("music-now button.next")).click();
      const sheet = await page.find("music-queue carlos-sheet.queue[open]");
      await page.shows("Up next");
      const rows = Array.from(sheet.querySelectorAll(".song-row"));
      assert.equal(rows.length, 6);
      assert.equal(rows[0]?.getAttribute("aria-current"), "true");
      assert.ok(rows[0]?.textContent?.includes("Galope rasante"));
      const second = rows[1];
      assert.ok(second instanceof HTMLElement);
      second.click();
      await until(() => host.callsOf("media.play").length === 1);
      assert.deepEqual(host.callsOf("media.play")[0]?.args, [queue, 6]);
      await until(() => document.querySelector("music-queue carlos-sheet") === null);
      assert.equal(host.callsOf("media.queue").length, 0);

      music.openQueue();
      await page.find("music-queue carlos-sheet.queue[open]");
      const rowsAgain = Array.from(document.querySelectorAll("music-queue .song-row"));
      const last = rowsAgain[rowsAgain.length - 1];
      assert.ok(last instanceof HTMLElement);
      pointer(last, "pointerdown", 260, 20);
      pointer(last, "pointerup", 100, 20);
      await until(() => host.callsOf("media.queue").length === 1);
      const [ids, index] = host.callsOf("media.queue")[0]?.args ?? [];
      assert.equal(Array.isArray(ids) ? ids.length : 0, queue.length - 1);
      assert.equal(index, 6, "the song picked before is the current one");
      assert.equal(Array.isArray(ids) ? ids[6] : "", "lamina-t7");
    } finally {
      await page.stop();
      host.restore();
      restoreWidth();
    }
  });
});
