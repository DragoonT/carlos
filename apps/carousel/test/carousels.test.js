import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  containRect,
  coverCrop,
  coverIndex,
  cropAspect,
  cropRect,
  exportNames,
  moveSlide,
  removeSlide,
  resizeCrop,
  setCover,
  slideOf,
} from "../src/lib/carousels.js";

/** @param {string} hash @param {boolean} [cover] */
const image = (hash, cover = false) => slideOf({ library: hash, url: hash + ".jpg", name: hash + ".jpg", kind: "image", ext: "jpg" }, cover);

const slides = () => [image("a", true), image("b"), image("c")];

/** @param {import("../src/lib/carousels.js").Slide} slide @returns {string} */
const libraryOf = (slide) => (/** @type {{ library?: string }} */ (slide.source)).library ?? "";

describe("reordering", () => {
  it("moves a slide and keeps the cover with it", () => {
    const next = moveSlide(slides(), 0, 2);
    assert.deepEqual(next.map((slide) => libraryOf(slide)), ["b", "c", "a"]);
    assert.equal(next[2].cover, true);
    assert.equal(coverIndex(next), 2);
  });

  it("leaves the slides when the move is a no-op", () => {
    const list = slides();
    assert.equal(moveSlide(list, 1, 1), list);
    assert.equal(moveSlide(list, -1, 2), list);
  });
});

describe("the crop frame", () => {
  it("fills 1:1 from a landscape photo, centred", () => {
    const crop = coverCrop(1600, 900, "1:1");
    assert.ok(Math.abs(crop.w - 0.5625) < 1e-9);
    assert.equal(crop.h, 1);
    assert.ok(Math.abs(crop.x - 0.21875) < 1e-9);
    assert.equal(crop.y, 0);
  });

  it("fills 4:5 from a landscape photo, centred", () => {
    const crop = coverCrop(1600, 900, "4:5");
    assert.ok(Math.abs(crop.w - 0.45) < 1e-9);
    assert.equal(crop.h, 1);
    assert.ok(Math.abs(crop.x - 0.275) < 1e-9);
  });

  it("fills 4:5 from a portrait photo with a top and bottom crop", () => {
    const crop = coverCrop(900, 1600, "4:5");
    assert.equal(crop.w, 1);
    assert.ok(Math.abs(crop.h - 0.703125) < 1e-9);
    assert.ok(Math.abs(crop.y - 0.1484375) < 1e-9);
  });

  it("turns a normalised crop into source pixels", () => {
    const rect = cropRect({ x: 0.1, y: 0.2, w: 0.5, h: 0.6 }, 1000, 500);
    assert.deepEqual(rect, { sx: 100, sy: 100, sw: 500, sh: 300 });
  });

  it("computes the lock for a landscape source and 4:5", () => {
    assert.ok(Math.abs(cropAspect("4:5", 1600, 900) - 0.45) < 1e-9);
    assert.ok(Math.abs(cropAspect("1:1", 1600, 900) - 0.5625) < 1e-9);
    assert.equal(cropAspect("1:1", 0, 0), 1);
  });

  it("resizes from a corner and keeps the shape", () => {
    const crop = { x: 0.25, y: 0.1, w: 0.5, h: 0.4 };
    const aspect = 1.25;
    const next = resizeCrop(crop, "se", { x: 0.95, y: 0.95 }, aspect);
    assert.ok(Math.abs(next.w / next.h - aspect) < 1e-9);
    assert.equal(next.x, 0.25);
    assert.equal(next.y, 0.1);
    assert.ok(next.x + next.w <= 1 + 1e-9);
    assert.ok(next.y + next.h <= 1 + 1e-9);
  });

  it("anchors the opposite corner while resizing from the north west", () => {
    const crop = { x: 0.2, y: 0.2, w: 0.5, h: 0.4 };
    const next = resizeCrop(crop, "nw", { x: 0.05, y: 0.05 }, 1);
    assert.ok(Math.abs(next.x + next.w - 0.7) < 1e-9);
    assert.ok(Math.abs(next.y + next.h - 0.6) < 1e-9);
    assert.ok(Math.abs(next.w - next.h) < 1e-9);
  });

  it("clamps a resize that runs past the source", () => {
    const next = resizeCrop({ x: 0.5, y: 0.5, w: 0.2, h: 0.2 }, "se", { x: 2, y: 2 }, 0.5);
    assert.ok(next.x + next.w <= 1 + 1e-9);
    assert.ok(next.y + next.h <= 1 + 1e-9);
    assert.ok(Math.abs(next.w / next.h - 0.5) < 1e-9);
  });

  it("centres a whole photo inside a stage", () => {
    assert.deepEqual(containRect(400, 400, 800, 400), { x: 0, y: 100, w: 400, h: 200 });
    assert.deepEqual(containRect(400, 400, 400, 800), { x: 100, y: 0, w: 200, h: 400 });
    assert.deepEqual(containRect(0, 400, 400, 800), { x: 0, y: 0, w: 0, h: 0 });
  });
});

describe("the cover", () => {
  it("makes exactly one slide the cover", () => {
    const list = slides();
    const next = setCover(list, list[2].id);
    assert.deepEqual(next.map((slide) => slide.cover === true), [false, false, true]);
  });

  it("falls back to the first slide when the id is not here", () => {
    const next = setCover(slides(), "gone");
    assert.equal(coverIndex(next), 0);
  });

  it("moves the cover to the first slide left when the cover is removed", () => {
    const list = slides();
    const next = removeSlide(list, list[0].id);
    assert.deepEqual(next.map((slide) => libraryOf(slide)), ["b", "c"]);
    assert.equal(next[0].cover, true);
    assert.notEqual(next[1].cover, true);
  });
});

describe("export names", () => {
  it("numbers images and designed cards as JPEGs", () => {
    const list = [image("a"), image("b"), slideOf({ project: "Pictures/Projects/card", name: "Card" })];
    assert.deepEqual(exportNames(list), ["01.jpg", "02.jpg", "03.jpg"]);
  });

  it("keeps a video's own file", () => {
    const list = [image("a"), slideOf({ library: "clip", url: "clip.mp4", name: "clip.mp4", kind: "video", ext: "mp4" })];
    assert.deepEqual(exportNames(list), ["01.jpg", "02.mp4"]);
  });

  it("pads past ten", () => {
    const list = Array.from({ length: 11 }, (_, index) => image("a" + String(index)));
    assert.equal(exportNames(list)[10], "11.jpg");
  });
});
