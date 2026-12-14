import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import carousel from "../src/controllers/carousel.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/** @param {import("../src/lib/carousels.js").Slide} slide @returns {string} */
const libraryOf = (slide) => (/** @type {{ library?: string }} */ (slide.source)).library ?? "";

/**
 * @param {() => boolean} check
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (check, timeout = 8000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
};

describe("a carousel in a tab", () => {
  before(async () => {
    page = await openPage(manifest, { path: "/carousel/demo", seed: true });
    await until(() => carousel.current.value?.slug === "demo");
  });

  after(async () => {
    await page?.stop();
  });

  it("opens the demo with its three slides and the cover marked", async () => {
    const current = carousel.current.value;
    assert.equal(current?.slides.length, 3);
    assert.equal(current?.shape, "4:5");
    assert.equal(current?.slides[0].cover, true);
    await opened().find(".car-strip .car-thumb.on");
    await opened().shows("A walk through the city");
  });

  it("reorders two slides and changes the shape", async () => {
    const before = carousel.current.value?.slides.map((slide) => libraryOf(slide)) ?? [];
    assert.deepEqual(before, ["demo-city", "demo-nature", "demo-beach"]);
    await carousel.move(0, 1);
    assert.deepEqual(carousel.current.value?.slides.map((slide) => libraryOf(slide)), ["demo-nature", "demo-city", "demo-beach"]);
    await carousel.setShape("1:1");
    assert.equal(carousel.current.value?.shape, "1:1");
  });

  it("exports a numbered set of three files", async () => {
    const files = await carousel.export();
    assert.deepEqual(files, ["01.jpg", "02.jpg", "03.jpg"]);
    assert.deepEqual(carousel.exported.value, files);
    await opened().shows("01.jpg, 02.jpg, 03.jpg");
  });
});
