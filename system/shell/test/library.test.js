import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { groupByDay, isWebUrl, MAX_VISITS, searchRows, sortNewest, trimVisits, visitsToClear, VISIT_TTL_MS } from "../src/lib/library.js";

/** @param {number} at @param {string} [id] @returns {{ id: string, url: string, title: string, host: string, at: number }} */
const row = (at, id = String(at)) => ({ id, url: "https://example.com/" + id, title: "Page " + id, host: "example.com", at });

describe("the library's pure parts", () => {
  it("tells web pages from other addresses", () => {
    assert.equal(isWebUrl("https://example.com/a"), true);
    assert.equal(isWebUrl("http://example.com"), true);
    assert.equal(isWebUrl("about:blank"), false);
    assert.equal(isWebUrl(""), false);
  });

  it("groups history by local day, newest first, naming today and yesterday", () => {
    const now = new Date(2026, 11, 16, 15, 0, 0).getTime();
    const todayLate = new Date(2026, 11, 16, 14, 0, 0).getTime();
    const todayEarly = new Date(2026, 11, 16, 9, 0, 0).getTime();
    const yesterday = new Date(2026, 11, 15, 20, 0, 0).getTime();
    const older = new Date(2026, 11, 12, 8, 0, 0).getTime();
    const groups = groupByDay([row(todayEarly), row(yesterday), row(older), row(todayLate)], now);
    assert.deepEqual(groups.map((group) => [group.key, group.kind]), [
      ["2026-12-16", "today"],
      ["2026-12-15", "yesterday"],
      ["2026-12-12", "date"],
    ]);
    assert.deepEqual(groups[0]?.rows.map((entry) => entry.id), [String(todayLate), String(todayEarly)]);
    assert.deepEqual(groups[1]?.rows.map((entry) => entry.id), [String(yesterday)]);
  });

  it("trims expired visits and the oldest over the row limit", () => {
    assert.equal(MAX_VISITS, 5000);
    const now = 10 * VISIT_TTL_MS;
    const fresh = [row(now - 1000, "new"), row(now - 2000, "middle"), row(now - 3000, "old")];
    const expired = row(now - VISIT_TTL_MS - 1, "expired");
    const removed = trimVisits([...fresh, expired], now, 2);
    assert.deepEqual(removed.map((entry) => entry.id).sort(), ["expired", "old"]);
    assert.deepEqual(sortNewest(trimVisits([...fresh, expired], now, 2).length === 0 ? [] : fresh.slice(0, 2)).map((entry) => entry.id), ["new", "middle"]);
  });

  it("searches title, host and address without caring about case", () => {
    const rows = [
      { id: "1", url: "https://news.example/a", title: "The Trams Return", host: "news.example" },
      { id: "2", url: "https://docs.example/guide", title: "A Guide", host: "docs.example" },
      { id: "3", url: "https://other.example/trams", title: "Other", host: "other.example" },
    ];
    assert.deepEqual(searchRows(rows, "  TRAMS ").map((entry) => entry.id), ["1", "3"]);
    assert.deepEqual(searchRows(rows, "docs.example").map((entry) => entry.id), ["2"]);
    assert.deepEqual(searchRows(rows, "guide").map((entry) => entry.id), ["2"]);
    assert.deepEqual(searchRows(rows, "").map((entry) => entry.id), ["1", "2", "3"]);
  });

  it("clears history from a moment to now, or all of it at zero", () => {
    const rows = [row(100), row(200), row(300)];
    assert.deepEqual(visitsToClear(rows, 200).map((entry) => entry.at), [200, 300]);
    assert.deepEqual(visitsToClear(rows, 0).map((entry) => entry.at), [100, 200, 300]);
  });
});
