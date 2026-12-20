import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { screenshotName, screenshotPlace } from "../src/lib/screenshot.js";

describe("a screenshot's path and notice", () => {
  it("names the file relative to Pictures, from its path under the home", () => {
    assert.equal(screenshotName("Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png"), "Screenshots/Screenshot 2026-12-14 10.44.02.png");
    assert.equal(screenshotName("Pictures/Screenshot 2026-12-14 10.44.02.png"), "Screenshot 2026-12-14 10.44.02.png");
  });

  it("writes the folders and the file name for the notice", () => {
    assert.equal(screenshotPlace("Screenshots/Screenshot 2026-12-14 10.44.02.png"), "Pictures › Screenshots · Screenshot 2026-12-14 10.44.02.png");
    assert.equal(screenshotPlace("Screenshot 2026-12-14 10.44.02.png"), "Pictures · Screenshot 2026-12-14 10.44.02.png");
    assert.equal(screenshotPlace(""), "In Pictures");
  });
});
