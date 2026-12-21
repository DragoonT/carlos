import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BAR_GAP, HANDLE_CLEARANCE, barActions, barPlace, frameText } from "../src/lib/selection.js";

/** @returns {import("../src/lib/selection.js").SelectionInfo} */
const selected = (overrides = {}) => ({
  start: { x: 100, y: 200, h: 20 },
  end: { x: 160, y: 200, h: 20 },
  box: { x: 100, y: 200, w: 60, h: 20 },
  editable: false,
  collapsed: false,
  ...overrides,
});

const frame = { left: 0, top: 44, width: 390, height: 700 };
const viewport = { width: 390, height: 844 };
const bar = { width: 200, height: 48 };
const margins = { top: 52, right: 8, bottom: 8, left: 8 };

describe("barPlace", () => {
  it("centres the bar above the selection, in viewport coordinates", () => {
    const place = barPlace(selected(), frame, viewport, bar, margins);
    assert.deepEqual(place, { x: 30, y: 44 + 200 - BAR_GAP - 48, below: false });
  });

  it("clamps the bar inside the side margins", () => {
    const left = barPlace(selected({ box: { x: 0, y: 200, w: 20, h: 20 } }), frame, viewport, bar, margins);
    assert.equal(left?.x, margins.left);
    const right = barPlace(selected({ box: { x: 370, y: 200, w: 20, h: 20 } }), frame, viewport, bar, margins);
    assert.equal(right?.x, viewport.width - margins.right - bar.width);
  });

  it("goes below the selection when there is no room above or the top would be under the status bar", () => {
    const place = barPlace(selected({ box: { x: 100, y: 0, w: 60, h: 20 } }), frame, viewport, bar, margins);
    assert.deepEqual(place, { x: 30, y: 44 + 20 + HANDLE_CLEARANCE, below: true });
    const underBar = barPlace(selected({ box: { x: 100, y: 20, w: 60, h: 20 } }), frame, viewport, bar, margins);
    assert.equal(underBar?.below, true);
  });

  it("puts the bar in the middle of the screen for a selection with no room around it", () => {
    const all = selected({ box: { x: 0, y: -3000, w: 390, h: 9000 } });
    const place = barPlace(all, frame, viewport, bar, margins);
    assert.deepEqual(place, { x: 95, y: (margins.top + 744 - bar.height) / 2, below: false });
  });

  it("answers null when the selection is entirely outside the frame's visible rect", () => {
    const above = selected({ box: { x: 100, y: -500, w: 60, h: 20 } });
    assert.equal(barPlace(above, frame, viewport, bar, margins), null);
    const scrolled = selected({ box: { x: 100, y: 2000, w: 60, h: 20 } });
    assert.equal(barPlace(scrolled, frame, viewport, bar, margins), null);
    const offscreenFrame = { left: 500, top: 0, width: 390, height: 700 };
    assert.equal(barPlace(selected(), offscreenFrame, viewport, bar, margins), null);
  });
});

describe("barActions", () => {
  it("offers copy, select all, share and search on read-only text", () => {
    assert.deepEqual(barActions(selected()), ["copy", "selectAll", "share", "search"]);
  });

  it("offers cut, copy, paste, select all, share and search in an editable selection", () => {
    assert.deepEqual(barActions(selected({ editable: true })), ["cut", "copy", "paste", "selectAll", "share", "search"]);
  });

  it("offers paste and select all in a collapsed editable field", () => {
    assert.deepEqual(barActions(selected({ editable: true, collapsed: true })), ["paste", "selectAll"]);
  });
});

describe("frameText", () => {
  it("reads a direct string, a wrapped result and an array of results", () => {
    assert.equal(frameText("hello"), "hello");
    assert.equal(frameText({ result: "hello" }), "hello");
    assert.equal(frameText([{ result: "" }, { result: "hello" }]), "hello");
    assert.equal(frameText(false), "");
    assert.equal(frameText([{ result: null }, "world"]), "world");
  });
});
