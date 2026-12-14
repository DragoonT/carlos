import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  carouselOf,
  coverCrop,
  coverIndex,
  cropRect,
  exportNames,
  moveSlide,
  newCarousel,
  pagesOf,
  projectOf,
  removeSlide,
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

describe("the studio/0.1 files", () => {
  it("keeps the reference, crop, alt and cover in the page's extensions", () => {
    const slides = [image("a", true)];
    slides[0].alt = "A wide street";
    slides[0].crop = { x: 0.25, y: 0, w: 0.5, h: 1 };
    const current = newCarousel("Spring", { slug: "spring", shape: "1:1", caption: "Hello", slides });
    const pages = pagesOf(current);
    const meta = /** @type {{ width: number, height: number }} */ (pages[0].meta);
    assert.equal(meta.width, 1080);
    assert.equal(meta.height, 1080);
    const extensions = /** @type {Record<string, unknown>} */ (pages[0].extensions);
    const own = /** @type {Record<string, unknown>} */ (extensions["carlos:carousel"]);
    assert.deepEqual(own["source"], { library: "a", url: "a.jpg", name: "a.jpg", kind: "image", ext: "jpg" });
    assert.deepEqual(own["crop"], { x: 0.25, y: 0, w: 0.5, h: 1 });
    assert.equal(own["alt"], "A wide street");
    assert.equal(own["cover"], true);
  });

  it("reads a carousel back with its shape and caption", () => {
    const current = newCarousel("Spring", { slug: "spring", shape: "1:1", caption: "Hello", slides: [image("a", true), image("b")] });
    const back = carouselOf("spring", projectOf(current), pagesOf(current));
    assert.equal(back.shape, "1:1");
    assert.equal(back.caption, "Hello");
    assert.deepEqual(back.slides.map((slide) => libraryOf(slide)), ["a", "b"]);
    assert.equal(back.slides[0].cover, true);
    assert.notEqual(back.slides[1].cover, true);
  });
});
