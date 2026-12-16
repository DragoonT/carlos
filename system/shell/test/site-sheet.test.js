import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { clearCode, estimateCode, formatSize, parseUsage } from "../src/lib/site-sheet.js";

describe("estimateCode", () => {
  it("asks the page for navigator.storage.estimate and answers JSON", () => {
    const code = estimateCode();
    assert.equal(typeof code, "string");
    assert.ok(code.includes("navigator.storage.estimate"));
    assert.ok(code.includes("JSON.stringify"));
    assert.ok(code.includes("usage"));
    assert.ok(code.includes("quota"));
  });
});

describe("clearCode", () => {
  it("mentions every store it clears", () => {
    const code = clearCode();
    assert.ok(code.includes("localStorage.clear"));
    assert.ok(code.includes("sessionStorage.clear"));
    assert.ok(code.includes("indexedDB.databases"));
    assert.ok(code.includes("indexedDB.deleteDatabase"));
    assert.ok(code.includes("caches.keys"));
    assert.ok(code.includes("caches.delete"));
    assert.ok(code.includes("serviceWorker.getRegistrations"));
    assert.ok(code.includes("unregister"));
    assert.ok(code.includes("document.cookie"));
    assert.ok(code.includes("expires=Thu, 01 Jan 1970"));
  });
});

describe("parseUsage", () => {
  it("reads the usage from the first answer or a JSON string", () => {
    assert.equal(parseUsage(['{"usage":2202009.6,"quota":100}']), 2202009.6);
    assert.equal(parseUsage({ usage: 512, quota: 1024 }), 512);
    assert.equal(parseUsage(null), 0);
    assert.equal(parseUsage(["not json"]), 0);
  });
});

describe("formatSize", () => {
  it("formats bytes under a kilobyte as whole bytes", () => {
    assert.equal(formatSize(0), "0 B");
    assert.equal(formatSize(512), "512 B");
  });

  it("formats larger sizes with one decimal and the unit", () => {
    assert.equal(formatSize(1024), "1.0 KB");
    assert.equal(formatSize(2.1 * 1024 * 1024), "2.1 MB");
    assert.equal(formatSize(3 * 1024 * 1024 * 1024), "3.0 GB");
  });

  it("treats unusable numbers as zero", () => {
    assert.equal(formatSize(Number.NaN), "0 B");
    assert.equal(formatSize(-10), "0 B");
  });
});
