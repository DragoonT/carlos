import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { heldLink, linkRows, MAX_LINK_LENGTH } from "../src/lib/held-link.js";

describe("heldLink", () => {
  it("reads the url and the trimmed, cut title from this token's line", () => {
    const line = "tok-1" + JSON.stringify({ hold: "https://example.com/story?a=1", text: "  The   story  " });
    assert.deepEqual(heldLink("tok-1", line), { url: "https://example.com/story?a=1", title: "The   story" });
    const long = "tok-1" + JSON.stringify({ hold: "http://example.com/", text: "x".repeat(300) });
    assert.equal(heldLink("tok-1", long)?.title.length, 200);
    assert.deepEqual(heldLink("tok-1", "tok-1" + JSON.stringify({ hold: "https://example.com/", text: 0 })), { url: "https://example.com/", title: "" });
  });

  it("answers null for another or empty token, bad json, a bad object or a non-http address", () => {
    assert.equal(heldLink("tok-1", "tok-2" + JSON.stringify({ hold: "https://example.com/" })), null);
    assert.equal(heldLink("", JSON.stringify({ hold: "https://example.com/" })), null);
    assert.equal(heldLink("tok-1", "tok-1not json"), null);
    assert.equal(heldLink("tok-1", "tok-1[]"), null);
    assert.equal(heldLink("tok-1", "tok-1null"), null);
    assert.equal(heldLink("tok-1", "tok-1" + JSON.stringify({ hold: 42 })), null);
    assert.equal(heldLink("tok-1", "tok-1" + JSON.stringify({ hold: "javascript:alert(1)" })), null);
    assert.equal(heldLink("tok-1", "tok-1" + JSON.stringify({ hold: "tel:123" })), null);
    assert.equal(heldLink("tok-1", "tok-1" + JSON.stringify({ hold: "not a url" })), null);
    assert.equal(heldLink("tok-1", "tok-1" + JSON.stringify({ hold: "https://example.com/" + "x".repeat(MAX_LINK_LENGTH) })), null);
  });
});

describe("linkRows", () => {
  it("lists the normal and private tab rows in order", () => {
    assert.deepEqual(linkRows({ isPrivate: false }), ["new-tab", "background", "private", "read-later", "copy", "share"]);
    assert.deepEqual(linkRows({ isPrivate: true }), ["new-tab", "background", "copy", "share"]);
    assert.deepEqual(linkRows(), ["new-tab", "background", "private", "read-later", "copy", "share"]);
  });
});
