import assert from "node:assert/strict";
import test from "node:test";
import { filterLinks, linkGroups, linkHost, shortHost, splitTags, tagCounts } from "../src/lib/links.js";

/** @typedef {import("../src/lib/links.js").HostLink} HostLink */

/**
 * @param {Partial<HostLink>} patch
 * @returns {HostLink}
 */
const link = (patch) => ({
  id: "l1",
  url: "https://example.com/a",
  title: "A link",
  description: "",
  image: "",
  siteName: "",
  hasCover: false,
  fetchedMs: 0,
  notes: [],
  tags: [],
  list: "",
  state: "unread",
  source: "",
  createdMs: 0,
  updatedMs: 0,
  ...patch,
});

test("links group by named list then No list, unread before read, archived hidden unless shown", () => {
  const rows = [
    link({ id: "a", list: "Work", state: "read" }),
    link({ id: "b", list: "Work", state: "unread" }),
    link({ id: "c", list: "Home", state: "unread" }),
    link({ id: "d", list: "", state: "unread" }),
    link({ id: "e", list: "Home", state: "archived" }),
  ];
  const groups = linkGroups(rows);
  assert.deepEqual(groups.map((group) => group.name), ["Home", "Work", "No list"]);
  assert.deepEqual(groups[0]?.links.map((row) => row.id), ["c"]);
  assert.deepEqual(groups[1]?.links.map((row) => row.id), ["b", "a"]);
  assert.deepEqual(groups[2]?.links.map((row) => row.id), ["d"]);

  const shown = linkGroups(rows, true);
  assert.deepEqual(shown[0]?.links.map((row) => row.id), ["c", "e"]);
});

test("a list with only archived links is left out unless archived are shown", () => {
  const rows = [link({ id: "a", list: "Old", state: "archived" })];
  assert.deepEqual(linkGroups(rows), []);
  assert.deepEqual(linkGroups(rows, true).map((group) => group.name), ["Old"]);
});

test("every tag is counted across the links shown", () => {
  const rows = [
    link({ id: "a", tags: ["work", "read"] }),
    link({ id: "b", tags: ["work"] }),
    link({ id: "c", tags: ["old"], state: "archived" }),
  ];
  assert.deepEqual(tagCounts(rows), [
    { tag: "read", count: 1 },
    { tag: "work", count: 2 },
  ]);
  assert.deepEqual(tagCounts(rows, true), [
    { tag: "old", count: 1 },
    { tag: "read", count: 1 },
    { tag: "work", count: 2 },
  ]);
});

test("filters match a tag and text in the url, title, description and notes", () => {
  const rows = [
    link({ id: "a", url: "https://example.com/alpha", title: "Alpha", tags: ["work"], notes: [{ id: "n1", text: "Call the bank", createdMs: 0, updatedMs: 0 }] }),
    link({ id: "b", title: "Beta", description: "A garden guide", tags: ["home"] }),
    link({ id: "c", title: "Archived alpha", tags: ["work"], state: "archived" }),
  ];
  assert.deepEqual(filterLinks(rows, { tag: "work" }).map((row) => row.id), ["a"]);
  assert.deepEqual(filterLinks(rows, { query: "alpha" }).map((row) => row.id), ["a"]);
  assert.deepEqual(filterLinks(rows, { query: "garden" }).map((row) => row.id), ["b"]);
  assert.deepEqual(filterLinks(rows, { query: "bank" }).map((row) => row.id), ["a"]);
  assert.deepEqual(filterLinks(rows, { query: "alpha", showArchived: true }).map((row) => row.id), ["a", "c"]);
});

test("a link's host drops www and falls back to the site name", () => {
  assert.equal(shortHost("https://www.example.com/path?q=1"), "example.com");
  assert.equal(shortHost("http://news.site.org/a"), "news.site.org");
  assert.equal(linkHost(link({ url: "https://www.example.com/a", siteName: "Example" })), "Example");
  assert.equal(linkHost(link({ url: "https://www.example.com/a", siteName: "" })), "example.com");
});

test("tags split on commas and spaces with duplicates folded", () => {
  assert.deepEqual(splitTags("work, reading  later, work"), ["work", "reading", "later"]);
  assert.deepEqual(splitTags("   "), []);
});
