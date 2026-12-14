import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import audio from "../src/controllers/audio.js";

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
const until = async (check, timeout = 10000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
};

describe("a take in a tab", () => {
  before(async () => {
    page = await openPage(manifest, { path: "/project/demo", seed: true });
    await until(() => audio.current.value?.slug === "demo");
    await until(() => audio.transcript.value.length > 0);
  });

  after(async () => {
    await page?.stop();
  });

  it("opens the demo with its waveform words", async () => {
    assert.equal(audio.current.value?.slug, "demo");
    assert.equal(audio.current.value?.duration, 3300);
    assert.ok(audio.transcript.value.some((word) => word.text === "demo"));
    await opened().shows("Demo take");
  });

  it("cuts two selected words and the duration drops", async () => {
    const before = audio.duration.value;
    audio.selectWord(1);
    audio.selectWord(2, true);
    await opened().settle();
    const made = await audio.deleteSelection();
    assert.equal(made, true);
    assert.ok(audio.duration.value < before);
    assert.ok(audio.current.value?.cuts.some((cut) => cut.start === 230 && cut.end === 600));
  });

  it("undoes the cut", async () => {
    assert.equal(await audio.undo(), true);
    assert.equal(audio.current.value?.cuts.length, 0);
  });

  it("exports a WAV and answers its path", async () => {
    const path = await audio.export();
    assert.match(path, /renders\/\d{4}-\d{2}-\d{2}-\d{6}\.wav$/);
    assert.equal(audio.exported.value, path);
    await opened().shows(path);
  });
});
