import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { generateThemeVariables } from "@lightstart/light/theme/tokens";
import { applySystemFonts, followSystemTheme, isSystemFonts, isSystemTheme, lightSystemThemeOf, systemFontsCss } from "../theme/follow.js";
import { systemThemeOf, themeOf } from "../theme/theme.js";

describe("following carlOS's system theme", () => {
  it("mirrors the resolved theme, the second colour's roles included", () => {
    const bold = themeOf("cobalt", { layers: "bold" });
    const value = systemThemeOf(bold);
    assert.equal(value.id, "cobalt");
    assert.equal(value.scheme, "dark");
    assert.equal(value.roles.layer, bold.roles.layer);
    assert.equal(value.roles.layerText, bold.roles.layerText);
    assert.equal(value.roles.layerPrimary, bold.roles.layerPrimary);
    assert.equal(value.apps.cobalt, bold.apps.cobalt);
  });

  it("becomes the same Light theme object the shell applies", () => {
    const value = systemThemeOf(themeOf("palette"));
    const vars = generateThemeVariables(lightSystemThemeOf(value));
    assert.equal(vars["--canvas-background"], "#0abfbc");
    assert.equal(vars["--color-primary"], themeOf("palette").roles.accent);
    assert.equal(vars["--color-layer"], themeOf("palette").roles.layer);
  });

  it("recognises a system theme and refuses anything else", () => {
    assert.equal(isSystemTheme(systemThemeOf(themeOf("night"))), true);
    assert.equal(isSystemTheme(null), false);
    assert.equal(isSystemTheme({ scheme: "sepia", roles: {} }), false);
    assert.equal(isSystemTheme({ scheme: "dark", roles: null }), false);
  });

  it("mirrors the chosen text and monospace typefaces, and leaves fonts out for an old shell", () => {
    const fonts = {
      text: { family: "Ubuntu Sans", faces: [{ file: "ubuntusans.ttf", weight: "100 800" }] },
      mono: { family: "DM Mono", faces: [{ file: "dmmono-regular.ttf", weight: "400" }, { file: "dmmono-medium.ttf", weight: "500" }] },
    };
    const value = systemThemeOf(themeOf("night"), fonts);
    assert.deepEqual(value.fonts, fonts);
    assert.notEqual(value.fonts.text, fonts.text);
    assert.equal(isSystemFonts(value.fonts), true);
    assert.equal("fonts" in systemThemeOf(themeOf("night")), false);
  });
});

/**
 * A small page stand-in with one root's inline styles and a head holding the style elements.
 */
const fakeDocument = () => {
  /** @type {Map<string, string>} */
  const vars = new Map();
  /** @type {Array<{ tag: string, id: string, textContent: string }>} */
  const styles = [];
  const head = {
    /** @param {{ tag: string, id: string, textContent: string }} element */
    appendChild: (element) => {
      styles.push(element);
      return element;
    },
  };
  return {
    documentElement: {
      style: {
        /** @param {string} name @param {string} value */
        setProperty: (name, value) => {
          vars.set(name, value);
        },
        /** @param {string} name */
        getPropertyValue: (name) => vars.get(name) ?? "",
      },
    },
    head,
    /** @param {string} id */
    getElementById: (id) => styles.find((element) => element.id === id) ?? null,
    /** @param {string} tag */
    createElement: (tag) => ({ tag, id: "", textContent: "" }),
    vars,
    styles,
  };
};

const fontsA = {
  text: { family: "Ubuntu Sans", faces: [{ file: "ubuntusans.ttf", weight: "100 800" }] },
  mono: { family: "Annotation Mono", faces: [{ file: "annotationmono.ttf", weight: "100 1000" }] },
};

const fontsB = {
  text: { family: "Sora", faces: [{ file: "sora.ttf", weight: "100 900" }] },
  mono: { family: "DM Mono", faces: [{ file: "dmmono-regular.ttf", weight: "400" }, { file: "dmmono-medium.ttf", weight: "500" }] },
};

describe("applying a system theme's typefaces", () => {
  it("adds one style with the @font-face rules from the shell's fonts folder and sets both stacks", () => {
    const doc = fakeDocument();
    const value = systemThemeOf(themeOf("night"), fontsA);
    applySystemFonts(value, /** @type {Document} */ (/** @type {unknown} */ (doc)));
    assert.equal(doc.styles.length, 1);
    assert.equal(doc.styles[0].id, "carlos-fonts");
    assert.match(doc.styles[0].textContent, /font-family: "Ubuntu Sans"/);
    assert.match(doc.styles[0].textContent, /src: url\("\/\.carlos\/fonts\/ubuntusans\.ttf"\) format\("truetype"\)/);
    assert.match(doc.styles[0].textContent, /font-family: "Annotation Mono"/);
    assert.match(doc.styles[0].textContent, /font-weight: 100 1000/);
    assert.equal(doc.vars.get("--font-family-base"), '"Ubuntu Sans", "Segoe UI", "Noto Sans", "DejaVu Sans", sans-serif');
    assert.equal(doc.vars.get("--font-mono"), '"Annotation Mono", "DejaVu Sans Mono", "Noto Sans Mono", monospace');
  });

  it("replaces the same style and stacks when the choices change", () => {
    const doc = fakeDocument();
    applySystemFonts(systemThemeOf(themeOf("night"), fontsA), /** @type {Document} */ (/** @type {unknown} */ (doc)));
    applySystemFonts(systemThemeOf(themeOf("day"), fontsB), /** @type {Document} */ (/** @type {unknown} */ (doc)));
    assert.equal(doc.styles.length, 1);
    assert.doesNotMatch(doc.styles[0].textContent, /Ubuntu Sans/);
    assert.match(doc.styles[0].textContent, /font-family: "Sora"/);
    assert.match(doc.styles[0].textContent, /src: url\("\/\.carlos\/fonts\/dmmono-medium\.ttf"\)/);
    assert.equal(doc.vars.get("--font-family-base"), '"Sora", "Segoe UI", "Noto Sans", "DejaVu Sans", sans-serif');
    assert.equal(doc.vars.get("--font-mono"), '"DM Mono", "DejaVu Sans Mono", "Noto Sans Mono", monospace');
  });

  it("names woff2 faces as woff2 rather than truetype", () => {
    const css = systemFontsCss({
      text: { family: "Selawik", faces: [{ file: "selawk.ttf", weight: "400" }] },
      mono: { family: "Cascadia Code", faces: [{ file: "cascadiacode.woff2", weight: "200 700" }] },
    });
    assert.match(css, /src: url\("\/\.carlos\/fonts\/cascadiacode\.woff2"\) format\("woff2"\)/);
    assert.match(css, /src: url\("\/\.carlos\/fonts\/selawk\.ttf"\) format\("truetype"\)/);
  });

  it("leaves the style and stacks alone when a theme carries no fonts", () => {
    const doc = fakeDocument();
    applySystemFonts(systemThemeOf(themeOf("night"), fontsA), /** @type {Document} */ (/** @type {unknown} */ (doc)));
    const before = doc.styles[0].textContent;
    applySystemFonts(systemThemeOf(themeOf("day")), /** @type {Document} */ (/** @type {unknown} */ (doc)));
    assert.equal(doc.styles.length, 1);
    assert.equal(doc.styles[0].textContent, before);
    assert.equal(doc.vars.get("--font-family-base"), '"Ubuntu Sans", "Segoe UI", "Noto Sans", "DejaVu Sans", sans-serif');
    const fresh = fakeDocument();
    applySystemFonts(systemThemeOf(themeOf("day")), /** @type {Document} */ (/** @type {unknown} */ (fresh)));
    assert.equal(fresh.styles.length, 0);
    assert.equal(fresh.vars.size, 0);
    assert.equal(systemFontsCss(fontsA).split("@font-face").length, 3);
  });
});


describe("following a system theme on a page", () => {
  it("re-applies after the app's build-time theme when its root mounts", () => {
    const listeners = new Set();
    const port = {
      postMessage() {},
      /** @param {string} type @param {(event: { data: unknown }) => void} fn */
      addEventListener(type, fn) {
        if (type === "message") listeners.add(fn);
      },
      /** @param {string} type @param {(event: { data: unknown }) => void} fn */
      removeEventListener(type, fn) {
        if (type === "message") listeners.delete(fn);
      },
    };
    /** @param {unknown} frame */
    const deliver = (frame) => {
      for (const fn of [...listeners]) fn({ data: frame });
    };
    /** @type {{ target: unknown, options: Record<string, unknown> } | null} */
    let observed = null;
    /** @type {((records: Array<{ addedNodes: unknown[] }>) => void) | null} */
    let callback = null;
    let disconnected = false;
    class FakeObserver {
      /** @param {(records: Array<{ addedNodes: unknown[] }>) => void} cb */
      constructor(cb) {
        callback = cb;
      }
      /** @param {unknown} target @param {Record<string, unknown>} options */
      observe(target, options) {
        observed = { target, options };
      }
      disconnect() {
        disconnected = true;
      }
    }
    const root = {
      dataset: /** @type {Record<string, string>} */ ({}),
      classList: {
        dark: false,
        /** @param {string} name @param {boolean} on */
        toggle(name, on) {
          if (name === "dark") this.dark = on === true;
        },
      },
      style: {
        colorScheme: "",
        setProperty() {},
        removeProperty() {},
        /** @returns {string} */
        getPropertyValue() {
          return "";
        },
      },
    };
    const doc = { readyState: "complete", documentElement: root, body: {}, head: null };
    const savedDoc = Reflect.get(globalThis, "document");
    const savedObserver = Reflect.get(globalThis, "MutationObserver");
    Reflect.set(globalThis, "document", doc);
    Reflect.set(globalThis, "MutationObserver", FakeObserver);
    try {
      const stop = followSystemTheme(/** @type {any} */ ({ port }));
      assert.ok(observed, "watches the body for the app root");
      assert.equal(observed.options.childList, true);
      deliver({ kind: "mirror", signal: "system.theme", value: systemThemeOf(themeOf("palette")) });
      assert.equal(root.dataset.scheme, "light");
      assert.equal(root.dataset.colors, "palette");
      assert.equal(root.classList.dark, false);
      // The app's own start applies its build-time Night theme and scheme, then mounts its root.
      root.dataset.scheme = "dark";
      root.dataset.colors = "night";
      root.classList.dark = true;
      root.style.colorScheme = "dark";
      callback?.([{ addedNodes: [{ nodeType: 1 }] }]);
      assert.equal(root.dataset.scheme, "light");
      assert.equal(root.dataset.colors, "palette");
      assert.equal(root.classList.dark, false);
      assert.equal(root.style.colorScheme, "light");
      assert.equal(disconnected, true);
      stop();
    } finally {
      if (savedDoc === undefined) Reflect.deleteProperty(globalThis, "document");
      else Reflect.set(globalThis, "document", savedDoc);
      if (savedObserver === undefined) Reflect.deleteProperty(globalThis, "MutationObserver");
      else Reflect.set(globalThis, "MutationObserver", savedObserver);
    }
  });
});
