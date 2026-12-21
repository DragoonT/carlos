/**
 * @file Making a Light app follow carlOS's system theme: the resolved theme carlOS mirrors as
 * `system.theme` becomes a Light theme object (`lightThemeOf`) and is applied to the app's page
 * with Light's `applyTheme` and `applyScheme`, at once and on every change, so the app draws like
 * the shell around it. Outside carlOS nothing follows, and the app keeps its build-time theme.
 */

import { mirror } from "@lightstart/rpc";
import { effect, signal } from "@lightstart/light/signals";
import { applyTheme } from "@lightstart/light/theme";
import { applyScheme } from "@lightstart/light/theme/color-scheme.js";
import { lightThemeOf } from "./theme.js";
import { monoFontStack, textFontStack } from "./fonts.js";

/** @import { SystemFont, SystemFonts, SystemTheme } from "./theme.js" */

/** What following the theme needs of carlOS's client: the port it mirrors the value on. @typedef {{ port: import("@lightstart/rpc").Port }} Carlos */

/**
 * Whether a value is the system theme carlOS mirrors: a scheme and its roles.
 * @param {unknown} value
 * @returns {value is SystemTheme}
 */
export const isSystemTheme = (value) => {
  if (typeof value !== "object" || value === null) return false;
  const record = /** @type {Record<string, unknown>} */ (value);
  return (
    (record.scheme === "dark" || record.scheme === "light") &&
    typeof record.roles === "object" &&
    record.roles !== null
  );
};

/**
 * The system theme as a Light theme object, the one `applyTheme` takes.
 * @param {SystemTheme} theme
 * @returns {Record<string, unknown>}
 */
export const lightSystemThemeOf = (theme) => lightThemeOf(theme);

/**
 * Whether a value is the typefaces a system theme carries: a text and a monospace family with
 * their font faces.
 * @param {unknown} value
 * @returns {value is SystemFonts}
 */
export const isSystemFonts = (value) => {
  if (typeof value !== "object" || value === null) return false;
  const record = /** @type {Record<string, unknown>} */ (value);
  /** @param {unknown} font */
  const one = (font) => {
    if (typeof font !== "object" || font === null) return false;
    const entry = /** @type {Record<string, unknown>} */ (font);
    return typeof entry.family === "string" && Array.isArray(entry.faces) && entry.faces.every((face) => typeof face === "object" && face !== null && typeof Reflect.get(face, "file") === "string" && typeof Reflect.get(face, "weight") === "string");
  };
  return one(record.text) && one(record.mono);
};

/**
 * The @font-face rules for a system theme's typefaces, loading each file from the shell's fonts
 * folder on the app's origin.
 * @param {SystemFonts} fonts
 * @returns {string}
 */
export const systemFontsCss = (fonts) => {
  /** @param {string} file */
  const format = (file) => (file.endsWith(".woff2") ? "woff2" : file.endsWith(".otf") ? "opentype" : "truetype");
  /** @param {SystemFont} font */
  const faces = (font) => font.faces.map((face) => [
    "@font-face {",
    `  font-family: "${font.family}";`,
    "  font-style: normal;",
    `  font-weight: ${face.weight};`,
    "  font-display: block;",
    `  src: url("/.carlos/fonts/${face.file}") format("${format(face.file)}");`,
    "}",
  ].join("\n")).join("\n");
  return faces(fonts.text) + "\n" + faces(fonts.mono);
};

/**
 * Apply a system theme's typefaces to the page: one `<style>` element with their @font-face rules
 * and the `--font-family-base` and `--font-mono` stacks. A theme without fonts leaves both alone.
 * @param {unknown} value
 * @param {Document} [doc]
 * @returns {void}
 */
export const applySystemFonts = (value, doc = globalThis.document) => {
  if (!isSystemTheme(value) || !isSystemFonts(value.fonts)) return;
  if (doc === undefined) return;
  const fonts = value.fonts;
  const root = doc.documentElement;
  if (root !== undefined) {
    root.style.setProperty("--font-family-base", textFontStack(fonts.text.family));
    root.style.setProperty("--font-mono", monoFontStack(fonts.mono.family));
  }
  const head = doc.head;
  if (head === undefined || head === null) return;
  let style = doc.getElementById("carlos-fonts");
  if (style === null) {
    style = doc.createElement("style");
    style.id = "carlos-fonts";
    head.appendChild(style);
  }
  style.textContent = systemFontsCss(fonts);
};

/**
 * Follow carlOS's `system.theme` from the start and on every change, applying it to the app's page
 * as the shell applies its own: Light's theme and colour scheme, the page's scheme and colours,
 * and its text and monospace typefaces. Call it once `whenCarlos` has answered. Answers the
 * function that stops following.
 * @param {Carlos} carlos
 * @returns {() => void}
 */
export const followSystemTheme = (carlos) => {
  const theme = signal(/** @type {unknown} */ (null));

  const apply = () => {
    const value = theme.value;
    if (!isSystemTheme(value)) return;
    applyTheme(lightSystemThemeOf(value));
    applyScheme(value.scheme);
    const root = globalThis.document?.documentElement;
    if (root !== undefined) {
      root.dataset.scheme = value.scheme;
      root.dataset.colors = value.id;
    }
    applySystemFonts(value);
  };

  const changes = effect(apply);

  // The app applies its build-time theme when it starts, which can come after the first value
  // arrives and after `load` when the entry awaited the host client or stores; put the system
  // theme back once the app root replaces its placeholder in the body.
  let stopMount = () => {};
  const doc = globalThis.document;
  const Observer = globalThis.MutationObserver;
  if (doc !== undefined && typeof Observer === "function") {
    let stopped = false;
    /** @type {MutationObserver | null} */
    let observer = null;
    let onReady = null;
    stopMount = () => {
      stopped = true;
      observer?.disconnect();
      observer = null;
      if (onReady !== null) {
        doc.removeEventListener?.("DOMContentLoaded", onReady);
        onReady = null;
      }
    };
    const watch = () => {
      if (stopped) return;
      const body = doc.body;
      if (body === null || body === undefined) return;
      observer = new Observer((records) => {
        if (stopped) return;
        const added = records.some((record) =>
          Array.from(record.addedNodes ?? []).some((node) => typeof node === "object" && node !== null && node.nodeType === 1),
        );
        if (!added) return;
        apply();
        stopMount();
      });
      observer.observe(body, { childList: true });
    };
    if (doc.body !== null && doc.body !== undefined) watch();
    else if (typeof doc.addEventListener === "function") {
      onReady = () => {
        onReady = null;
        watch();
      };
      doc.addEventListener("DOMContentLoaded", onReady, { once: true });
    }
  }

  // Kept for a page whose build-time theme lands without a body mutation (a prerendered root is
  // adopted in place): `load` is after the module's first synchronous work even when not after start.
  let loads = false;
  if (doc !== undefined && doc.readyState !== "complete") {
    loads = true;
    globalThis.addEventListener("load", apply, { once: true });
  }

  const mirrored = mirror(carlos.port, "system.theme", theme, { owner: false });
  return () => {
    changes.dispose();
    stopMount();
    if (loads) globalThis.removeEventListener("load", apply);
    mirrored.dispose();
  };
};
