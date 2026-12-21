import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { barsOf } from "../src/attach/bars.js";
import { luminance, textFor } from "../src/lib/bars.js";

/** @typedef {{ backgroundColor: string, getPropertyValue: (name: string) => string }} FakeStyle */

/**
 * @param {unknown} content
 * @param {Map<unknown, FakeStyle>} styles
 * @returns {{ front: "" | "app" | "site" | "clear", top: string, end: string }}
 */
const readBars = (content, styles) => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "getComputedStyle");
  /** @param {unknown} node @returns {FakeStyle} */
  const computed = (node) => styles.get(node) ?? { backgroundColor: "rgba(0, 0, 0, 0)", getPropertyValue: () => "" };
  Object.defineProperty(globalThis, "getComputedStyle", { configurable: true, value: computed });
  try {
    return barsOf(/** @type {HTMLElement | null} */ (/** @type {unknown} */ (content)));
  } finally {
    if (descriptor === undefined) Reflect.deleteProperty(globalThis, "getComputedStyle");
    else Object.defineProperty(globalThis, "getComputedStyle", descriptor);
  }
};

/**
 * @param {string} background
 * @param {Record<string, string>} [vars]
 * @returns {FakeStyle}
 */
const fakeStyle = (background, vars = {}) => ({
  backgroundColor: background,
  getPropertyValue: (name) => vars[name] ?? "",
});

describe("bars", () => {
  it("reads a colour as hex, short hex or rgb()", () => {
    assert.equal(luminance("#ffffff"), luminance("rgb(255, 255, 255)"));
    assert.equal(luminance("#fff"), luminance("#ffffff"));
    assert.equal(luminance("#000000"), 0);
    assert.equal(luminance("var(--canvas-background)"), 0);
  });

  it("writes dark text on a light colour and white on a dark one", () => {
    assert.equal(textFor("#f6f6ef"), "#14161c");
    assert.equal(textFor("#2457c5"), "#ffffff");
    assert.equal(textFor("#ff6600"), "#14161c");
    assert.equal(textFor("rgb(36, 41, 47)"), "#ffffff");
  });

  it("leaves the bars alone with no app in front", () => {
    assert.deepEqual(barsOf(null), { front: "", top: "", end: "" });
  });

  it("reads a shell app's ground and declared bars from its root", () => {
    const root = { firstElementChild: null };
    const view = { firstElementChild: root };
    const content = { dataset: {}, querySelector: () => null, closest: () => null, firstElementChild: view };
    /** @type {Map<unknown, FakeStyle>} */
    const styles = new Map();
    styles.set(view, fakeStyle("rgba(0, 0, 0, 0)"));
    styles.set(root, fakeStyle("rgb(12, 34, 56)", { "--carlos-app-end": "rgb(1, 2, 3)" }));
    assert.deepEqual(readBars(content, styles), { front: "app", top: "rgb(12, 34, 56)", end: "rgb(1, 2, 3)" });
  });

  it("treats a Light app in its frame as an app on its reported ground", () => {
    const frame = { dataset: { kind: "light" } };
    const content = { dataset: {}, querySelector: () => null, closest: () => frame, firstElementChild: null };
    /** @type {Map<unknown, FakeStyle>} */
    const styles = new Map();
    styles.set(content, fakeStyle("rgba(0, 0, 0, 0)", { "--carlos-app-top": "rgb(0, 171, 169)", "--carlos-app-end": "rgb(0, 171, 169)" }));
    assert.deepEqual(readBars(content, styles), { front: "app", top: "rgb(0, 171, 169)", end: "rgb(0, 171, 169)" });
  });

  it("keeps an installed site on its own colour", () => {
    const frame = { dataset: { kind: "site" } };
    const content = { dataset: {}, querySelector: () => null, closest: () => frame, firstElementChild: null };
    assert.deepEqual(readBars(content, new Map()), { front: "site", top: "", end: "" });
  });
});
