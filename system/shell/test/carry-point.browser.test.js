import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { pointAt } from "../src/attach/point.js";

/** @import { FrameElement } from "../src/attach/frame-handle.js" */

const APP = "http://notes.apps.localhost:7070/";
const PAGE = '<!doctype html><title>Notes</title><style>html,body{margin:0}</style>'
  + '<div data-carlos-type="note" data-carlos-id="n1" data-carlos-label="Groceries" style="width:360px;height:200px"><p style="margin:0;font-size:20px">Milk and bread</p></div>';

/** @type {HTMLElement[]} */
const added = [];

/**
 * A controlled frame over a document of its own, 720 px wide for the document's 360, whose page says
 * it is at `href`.
 * @param {string} href
 * @returns {Promise<{ frame: FrameElement, codes: string[], renew: () => Promise<void> }>}
 */
const controlled = async (href) => {
  const inner = document.createElement("iframe");
  inner.style.cssText = "position:fixed;left:0;top:0;width:360px;height:400px;visibility:visible;z-index:1;border:0";
  const load = () => new Promise((resolve) => {
    inner.addEventListener("load", () => resolve(undefined), { once: true });
    inner.srcdoc = PAGE;
  });
  const first = load();
  document.body.append(inner);
  await first;
  const app = document.createElement("carlos-app-site");
  app.setAttribute("data-app", "app:notes");
  const frame = /** @type {FrameElement & HTMLElement} */ (/** @type {unknown} */ (document.createElement("controlledframe")));
  frame.setAttribute("src", APP);
  frame.style.cssText = "position:fixed;left:0;top:0;width:720px;height:800px;z-index:2;display:block";
  /** @type {string[]} */
  const codes = [];
  frame.executeScript = async ({ code }) => {
    codes.push(code);
    const world = /** @type {Window & { eval: (code: string) => unknown }} */ (/** @type {unknown} */ (inner.contentWindow));
    const value = world.eval(code);
    if (typeof value !== "string" || !value.startsWith("{")) return [value];
    const answer = JSON.parse(value);
    answer.chain[answer.chain.length - 1].url = href;
    return [JSON.stringify(answer)];
  };
  app.append(frame);
  document.body.append(app);
  added.push(inner, app);
  return { frame, codes, renew: async () => { await load(); } };
};

describe("what is under the aim in a controlled frame", () => {
  afterEach(() => {
    for (const element of added.splice(0)) element.remove();
  });

  it("reads a carlOS app's own declarations, in the shell's pixels", async () => {
    await controlled(APP);
    const { thing } = await pointAt({ x: 60, y: 20 });
    const note = thing?.answer.chain.find((level) => level.type === "note");
    assert.ok(note !== undefined, "the app's note is in the chain");
    assert.equal(note.id, "n1");
    assert.equal(thing?.own, true);
    assert.deepEqual(thing?.owner, { kind: "app", id: "notes", name: "notes" });
    assert.deepEqual(note.box, { x: 0, y: 0, w: 720, h: 400 }, "the frame is drawn at twice its page's size");
  });

  it("does not believe a website an app's frame went to", async () => {
    await controlled("https://example.com/");
    const { thing } = await pointAt({ x: 60, y: 20 });
    assert.ok(thing !== null);
    assert.equal(thing.own, false);
    assert.deepEqual(thing.owner, { kind: "site", id: "https://example.com", name: "example.com" });
    assert.equal(thing.answer.chain.some((level) => level.declared || level.type === "note"), false);
  });

  it("gives the reader to a frame once, and again after its page changes", async () => {
    const { codes, renew } = await controlled(APP);
    await pointAt({ x: 60, y: 20 }, { text: false });
    const first = codes.length;
    await pointAt({ x: 62, y: 20 }, { text: false });
    assert.equal(codes.length, first + 1, "one call for the next aim");
    await renew();
    const { thing } = await pointAt({ x: 64, y: 20 }, { text: false });
    assert.ok(thing?.answer.chain.some((level) => level.type === "note"));
    assert.equal(codes.length, first + 4, "gone, kept again, asked again");
  });
});
