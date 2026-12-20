import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { rowsToTabs, rowSnapshot, tabChanges, tabToRow } from "../src/lib/browser-tabs.js";

/** @param {Record<string, unknown>} values @returns {import("../src/controllers/browser.js").BrowserTab} */
const tab = (values) =>
  /** @type {import("../src/controllers/browser.js").BrowserTab} */ ({
    id: "tab-1",
    url: "https://example.com/",
    title: "Example",
    pageTitle: "Example Page",
    loading: true,
    blocked: 3,
    history: ["https://example.com/"],
    historyAt: 0,
    iconUrl: "https://example.com/icon.png",
    zoom: 1,
    token: "token-1",
    attachable: false,
    attached: true,
    partition: "persist:web",
    ...values,
  });

describe("tabToRow", () => {
  it("keeps the saved fields and leaves the runtime ones out", () => {
    const row = tabToRow(tab({}), { id: "row-1", order: 2, active: true, now: 1234 });
    assert.deepEqual(row, {
      id: "row-1",
      order: 2,
      active: true,
      url: "https://example.com/",
      title: "Example",
      pageTitle: "Example Page",
      iconUrl: "https://example.com/icon.png",
      zoom: 1,
      history: ["https://example.com/"],
      historyAt: 0,
      updatedAt: 1234,
    });
    assert.equal("token" in row, false);
    assert.equal("loading" in row, false);
    assert.equal("attached" in row, false);
    assert.equal("blocked" in row, false);
    assert.equal("partition" in row, false);
  });

  it("clamps the zoom and copies the history", () => {
    const history = ["https://a.example/", "https://b.example/"];
    const row = tabToRow(tab({ zoom: 9, history, historyAt: 1 }), { id: "row-2", order: 0, active: false, now: 10 });
    assert.equal(row.zoom, 5);
    assert.deepEqual(row.history, history);
    assert.notEqual(row.history, history);
  });
});

describe("rowsToTabs", () => {
  it("sorts by order, picks the active row and drops private and non-web rows", () => {
    const rows = [
      { id: "c", order: 2, active: false, url: "https://c.example/", title: "C", pageTitle: "", iconUrl: "", zoom: 1, history: [], historyAt: -1 },
      { id: "private", order: 0, active: true, url: "https://secret.example/", title: "Secret", private: true },
      { id: "ftp", order: 0, active: false, url: "ftp://files.example/", title: "FTP" },
      { id: "a", order: 0, active: false, url: "https://a.example/", title: "A", pageTitle: "A page", iconUrl: "https://a.example/icon.png", zoom: 2, history: ["https://a.example/", "https://a.example/next"], historyAt: 1 },
      { id: "b", order: 1, active: true, url: "about:blank", title: "B" },
    ];
    const restored = rowsToTabs(rows);
    assert.deepEqual(restored.tabs.map((row) => row.id), ["a", "b", "c"]);
    assert.equal(restored.activeId, "b");
    assert.deepEqual(restored.tabs.map((row) => row.active), [false, true, false]);
    assert.equal(restored.tabs[0].pageTitle, "A page");
    assert.equal(restored.tabs[0].zoom, 2);
    assert.equal(restored.tabs[0].historyAt, 1);
  });

  it("picks the first row when none is active and drops a row in a private partition", () => {
    const rows = [
      { id: "late", order: 5, active: false, url: "https://late.example/" },
      { id: "first", order: 1, active: false, url: "https://first.example/" },
      { id: "private", order: 0, active: true, url: "https://secret.example/", partition: "private-0" },
    ];
    const restored = rowsToTabs(rows);
    assert.deepEqual(restored.tabs.map((row) => row.id), ["first", "late"]);
    assert.equal(restored.activeId, "first");
    assert.equal(restored.tabs[0].active, true);
  });

  it("clamps historyAt to the history it has", () => {
    const restored = rowsToTabs([
      { id: "a", order: 0, url: "https://a.example/", history: ["https://a.example/"], historyAt: 9 },
      { id: "b", order: 1, url: "https://b.example/", history: [], historyAt: 3 },
    ]);
    assert.equal(restored.tabs[0].historyAt, 0);
    assert.equal(restored.tabs[1].historyAt, -1);
  });
});

describe("tabChanges", () => {
  /** @param {Record<string, unknown>} values */
  const row = (values) => ({
    id: "a",
    order: 0,
    active: true,
    url: "https://a.example/",
    title: "A",
    pageTitle: "",
    iconUrl: "",
    zoom: 1,
    history: [],
    historyAt: -1,
    updatedAt: 10,
    ...values,
  });

  it("finds nothing when only the write time differs", () => {
    const changes = tabChanges([row({ updatedAt: 10 })], [row({ updatedAt: 20 })]);
    assert.deepEqual(changes, { added: [], edited: [], removed: [] });
  });

  it("names added, edited and removed rows", () => {
    const before = [row({ id: "a" }), row({ id: "gone", url: "https://gone.example/" })];
    const after = [row({ id: "a", title: "Changed" }), row({ id: "new", url: "https://new.example/" })];
    const changes = tabChanges(before, after);
    assert.deepEqual(changes.added.map((entry) => entry.id), ["new"]);
    assert.deepEqual(changes.edited.map((entry) => entry.id), ["a"]);
    assert.deepEqual(changes.removed, ["gone"]);
  });

  it("marks a reorder as an edit of the order", () => {
    const before = [row({ id: "a", order: 0 }), row({ id: "b", order: 1, active: false })];
    const after = [row({ id: "a", order: 1 }), row({ id: "b", order: 0, active: false })];
    const changes = tabChanges(before, after);
    assert.deepEqual(changes.edited.map((entry) => entry.id), ["a", "b"]);
  });

  it("compares history by its contents", () => {
    const before = [row({ history: ["https://a.example/"], historyAt: 0 })];
    const same = tabChanges(before, [row({ history: ["https://a.example/"], historyAt: 0 })]);
    assert.deepEqual(same.edited, []);
    const different = tabChanges(before, [row({ history: ["https://a.example/", "https://b.example/"], historyAt: 1 })]);
    assert.deepEqual(different.edited.map((entry) => entry.id), ["a"]);
    assert.deepEqual(rowSnapshot(before[0]).history, ["https://a.example/"]);
  });
});
