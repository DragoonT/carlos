// node-only
/**
 * The brush's mask: white where a stroke passes, empty where it does not, at
 * the image's own size. The rasteriser is pure arithmetic, so this runs in
 * node with no canvas.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { maskRgba, rasterizeMask } from "../src/lib/mask.js";

/** @param {Uint8Array} data @param {number} width @param {number} x @param {number} y */
const at = (data, width, x, y) => data[y * width + x];

describe("the erase mask", () => {
  it("paints a stroke and leaves the rest empty", () => {
    const width = 32;
    const height = 16;
    const mask = rasterizeMask({ width, height, strokes: [[{ x: 4, y: 8 }, { x: 28, y: 8 }]], radius: 3 });
    assert.equal(mask.length, width * height);
    assert.equal(at(mask, width, 16, 8), 255, "the middle of the stroke is painted");
    assert.equal(at(mask, width, 4, 8), 255, "the start of the stroke is painted");
    assert.equal(at(mask, width, 28, 8), 255, "the end of the stroke is painted");
    assert.equal(at(mask, width, 16, 0), 0, "away from the stroke is empty");
    assert.equal(at(mask, width, 0, 15), 0, "the corner is empty");
  });

  it("paints a single tap and clips at the edges", () => {
    const width = 10;
    const height = 10;
    const mask = rasterizeMask({ width, height, strokes: [[{ x: 0, y: 0 }]], radius: 2 });
    assert.equal(at(mask, width, 0, 0), 255);
    assert.equal(at(mask, width, 1, 0), 255);
    assert.equal(at(mask, width, 5, 5), 0);
  });

  it("turns the mask into white pixels with alpha", () => {
    const width = 8;
    const height = 8;
    const rgba = maskRgba({ width, height, strokes: [[{ x: 4, y: 4 }]], radius: 2 });
    assert.equal(rgba.length, width * height * 4);
    const painted = (4 * width + 4) * 4;
    assert.deepEqual([rgba[painted], rgba[painted + 1], rgba[painted + 2], rgba[painted + 3]], [255, 255, 255, 255]);
    const empty = (0 * width + 0) * 4;
    assert.equal(rgba[empty + 3], 0);
  });
});
