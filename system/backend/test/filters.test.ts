import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pageScriptsSource, readFiltersPiece } from "../src/app.ts";

describe("filter list pieces", () => {
  it("reads a filter list in pieces that end at a line's end", () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-filters-"));
    try {
      const path = join(root, "filters.txt");
      writeFileSync(path, "youtube.com##.video-ads\nyoutube.com##+js(json-prune, adPlacements)\n");
      assert.equal(readFiltersPiece(path, 0), "youtube.com##.video-ads\nyoutube.com##+js(json-prune, adPlacements)\n");
      assert.equal(readFiltersPiece(path, 9999), "");
      assert.equal(readFiltersPiece(join(root, "missing"), 0), "");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("wraps page scriptlets so only the named hosts run them", () => {
    const source = pageScriptsSource([{ domains: ["youtube.com"], code: "window.__ran = 1;" }]);
    const run = (host: string) => {
      const window: Record<string, unknown> = {};
      new Function("location", "window", source)({ hostname: host }, window);
      return window["__ran"];
    };
    assert.equal(run("www.youtube.com"), 1);
    assert.equal(run("example.com"), undefined);
    assert.equal(pageScriptsSource([]), "");
  });
});
