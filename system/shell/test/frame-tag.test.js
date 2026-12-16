/**
 * @file The frame marker: a random tag kept on the frame element, and the script that writes it to
 * the frame's main document.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { TAG_CODE, tagOf } from "../src/lib/frame-tag.js";

test("a frame keeps one random tag that the backend accepts", () => {
  const frame = {};
  const tag = tagOf(frame);
  assert.match(tag, /^[A-Za-z0-9_-]{1,64}$/);
  assert.equal(tagOf(frame), tag);
  const other = {};
  assert.notEqual(tagOf(other), tag);
});

test("the marker code writes the tag on the main document", () => {
  const tag = tagOf({});
  assert.equal(TAG_CODE(tag), `document.documentElement.dataset.carlosFrame = ${JSON.stringify(tag)};`);
});
