// Prerenders a canvas's boards that carry live tags: opens each `*.dc.html`, registers the tags
// (ui-entry.js, bundled below), applies the carlOS theme Light's components read, waits for the
// render, then writes the page back with no script, its styles and icons inline. A board with no
// `@carlos/ui` or `lc-*` tag is left byte for byte unchanged.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import { lightThemeOf, themeOf } from "../../packages/carlos-ui/theme/theme.js";
import { generateThemeVariables } from "../../../light/packages/light/theme/tokens.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const uiEntry = join(here, "ui-entry.js");
const defaultIconsDir = join(root, "system/shell/icons");

const tags = Object.keys(JSON.parse(readFileSync(join(root, "packages/carlos-ui/tags.json"), "utf8")));
const tagPattern = new RegExp(`<\\s*(?:${tags.join("|")}|lc-[a-z0-9-]+)(?=[\\s/>])`, "i");

const INLINE_ICON_CSS = `
lc-icon[data-inline-icon] { -webkit-mask-image: none; mask-image: none; background: none; }
lc-icon[data-inline-icon] > svg { display: block; width: 100%; height: 100%; }
`;

/** The custom properties `applyTheme` writes for a theme, through the same functions it uses. */
export const themeCssFor = (theme = "night") => {
  const variables = generateThemeVariables(lightThemeOf(themeOf(theme)));
  return `:root {\n${Object.entries(variables).map(([name, value]) => `  ${name}: ${value};`).join("\n")}\n}`;
};

/** Every SVG in the shell's icon folder, by the name an `lc-icon` uses. */
export const loadIcons = (dir = defaultIconsDir) => {
  const icons = new Map();
  if (!existsSync(dir)) return icons;
  for (const file of readdirSync(dir)) {
    if (file.endsWith(".svg")) icons.set(file.slice(0, -4), readFileSync(join(dir, file), "utf8"));
  }
  return icons;
};

const normalizeEsbuild = (module) => (typeof module.build === "function" ? module : module.default);

const loadEsbuild = async () => {
  try {
    return normalizeEsbuild(await import("esbuild"));
  } catch {
    const fallback = resolve(root, "../light/packages/build/node_modules/esbuild/lib/main.js");
    return normalizeEsbuild(await import(pathToFileURL(fallback).href));
  }
};

const loadPlaywright = async () => {
  const candidates = [
    new URL("../../../light/node_modules/playwright/index.mjs", import.meta.url).href,
    new URL("./node_modules/playwright/index.mjs", import.meta.url).href,
  ];
  for (const candidate of candidates) {
    try {
      return await import(candidate);
    } catch {
      // The next checkout.
    }
  }
  throw new Error("prerender: Playwright not found beside this repository");
};

let bundleCache = null;

/** The @carlos/ui tag table, as imports of each tag's module and stylesheet from tags.json. */
const carlosTagsPlugin = () => ({
  name: "carlos-tags",
  setup(build) {
    build.onResolve({ filter: /^carlos-tag-table$/ }, () => ({ path: "carlos-tag-table", namespace: "carlos-tags" }));
    build.onLoad({ filter: /.*/, namespace: "carlos-tags" }, () => {
      const table = JSON.parse(readFileSync(join(root, "packages/carlos-ui/tags.json"), "utf8"));
      const lines = [];
      const entries = [];
      Object.entries(table).forEach(([tag, entry], index) => {
        const at = `../../packages/carlos-ui/${entry.module}`;
        lines.push(`import tag${index} from ${JSON.stringify(at)};`);
        if (entry.style) lines.push(`import ${JSON.stringify(`../../packages/carlos-ui/${entry.style}`)};`);
        entries.push(`[${JSON.stringify(tag)}, tag${index}]`);
      });
      lines.push(`export const carlosTags = [${entries.join(", ")}];`);
      return { contents: lines.join("\n"), loader: "js", resolveDir: here };
    });
  },
});

/** Bundle ui-entry.js into one script and one stylesheet, in a temporary folder. */
export const loadBundle = async ({ force = false } = {}) => {
  if (bundleCache !== null && !force) return bundleCache;
  const esbuild = await loadEsbuild();
  const outdir = mkdtempSync(join(tmpdir(), "carlos-prerender-"));
  const result = await esbuild.build({
    absWorkingDir: root,
    entryPoints: [uiEntry],
    outdir,
    bundle: true,
    format: "iife",
    platform: "browser",
    target: "es2022",
    write: false,
    logLevel: "silent",
    nodePaths: [join(root, "system/shell/node_modules"), join(root, "../light/node_modules"), join(root, "node_modules")],
    plugins: [carlosTagsPlugin()],
  });
  let js = "";
  let css = "";
  for (const file of result.outputFiles ?? []) {
    if (file.path.endsWith(".css")) css += file.text;
    else if (file.path.endsWith(".js")) js += file.text;
  }
  // The shell's generated icon masks (from system/shell/icons) dress the names lc-icon draws as a
  // mask rather than the SVG the prerender inlines.
  const masks = join(root, "system/shell/.light/icons.css");
  if (existsSync(masks)) css += "\n" + readFileSync(masks, "utf8");
  bundleCache = { js, css };
  return bundleCache;
};

/**
 * Load the board, inject the bundle and theme, wait for every tag to define and render, then
 * inline the icons the shell has. `page` has already been navigated to the board.
 */
export const preparePage = async (page, { theme = "night", bundle, icons } = {}) => {
  const built = bundle ?? (await loadBundle());
  const iconMap = icons ?? loadIcons();
  await page.addStyleTag({ content: `${built.css}\n${themeCssFor(theme)}\n${INLINE_ICON_CSS}` });
  await page.addScriptTag({ content: built.js });
  // A prop that is an object or an array cannot be written as an attribute. A board gives it as
  // JSON in `data-props`; set the property on the (now defined) element, then drop the attribute.
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("[data-props]")) {
      let value;
      try {
        value = JSON.parse(el.getAttribute("data-props") ?? "null");
      } catch {
        continue;
      }
      if (value === null || typeof value !== "object") continue;
      for (const [name, prop] of Object.entries(value)) {
        try {
          el[name] = prop;
        } catch {
          // The element has no such property: leave it alone.
        }
      }
      el.removeAttribute("data-props");
    }
  });
  await page.evaluate(async () => {
    const present = [...new Set([...document.querySelectorAll("*")].map((el) => el.localName).filter((name) => name.includes("-")))];
    // A tag the bundle does not register must not hold the build forever; the bundle registers
    // synchronously, so a defined tag's promise is already resolved here.
    const settled = (name) => Promise.race([
      customElements.whenDefined(name).catch(() => undefined),
      new Promise((done) => setTimeout(done, 1000)),
    ]);
    await Promise.all(present.map(settled));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
  await page.evaluate((entries) => {
    for (const el of document.querySelectorAll("lc-icon[name]")) {
      const svg = entries[el.getAttribute("name") ?? ""];
      if (!svg) continue;
      el.innerHTML = svg;
      el.setAttribute("data-inline-icon", "");
    }
  }, Object.fromEntries(iconMap));
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
};

/** Serialize the rendered page: no script, adopted and linked styles kept as one style. */
export const serializePage = async (page) =>
  page.evaluate(() => {
    for (const script of document.querySelectorAll("script")) script.remove();
    // A property the component set (a switch's checked, a slider's value) is not an attribute;
    // the static page has no script to set it again, so write it down.
    for (const input of document.querySelectorAll("input")) {
      if (input.type === "checkbox" || input.type === "radio") input.toggleAttribute("checked", input.checked);
      else if (input.type !== "file") input.setAttribute("value", input.value);
    }
    for (const option of document.querySelectorAll("option")) option.toggleAttribute("selected", option.selected);
    for (const textarea of document.querySelectorAll("textarea")) textarea.textContent = textarea.value;
    const styles = [];
    for (const sheet of document.adoptedStyleSheets ?? []) {
      try {
        styles.push([...sheet.cssRules].map((rule) => rule.cssText).join("\n"));
      } catch {
        // A sheet from elsewhere: not ours to inline.
      }
    }
    for (const link of [...document.querySelectorAll('link[rel~="stylesheet"]')]) {
      try {
        const sheet = link.sheet;
        if (sheet === null) continue;
        styles.push([...sheet.cssRules].map((rule) => rule.cssText).join("\n"));
        link.remove();
      } catch {
        // A cross-origin sheet: leave it.
      }
    }
    if (styles.length > 0) {
      const style = document.createElement("style");
      style.setAttribute("data-prerendered", "");
      style.textContent = styles.join("\n");
      document.head.appendChild(style);
    }
    return "<!doctype html>\n" + document.documentElement.outerHTML;
  });

/** Navigate to one board file, render it, and return its static HTML. */
export const prerenderBoard = async (page, file, options = {}) => {
  await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
  const size = await page.evaluate(() => ({ w: Number(document.body?.dataset.w), h: Number(document.body?.dataset.h) }));
  if (size.w && size.h) await page.setViewportSize({ width: size.w, height: size.h });
  await preparePage(page, options);
  return serializePage(page);
};

const sha256 = (text) => createHash("sha256").update(text).digest("hex");

const designRoot = join(root, "design");

const defaultConcurrency = () => Math.min(4, Math.max(1, Math.floor(availableParallelism() / 2)));

const concurrencyLimit = (value) => {
  if (value === undefined || value === null) return defaultConcurrency();
  const count = Math.floor(Number(value));
  return Number.isFinite(count) && count >= 1 ? count : defaultConcurrency();
};

const cacheDirectoryFor = (dir, option) => {
  if (option === null || option === false) return null;
  if (option !== undefined) return resolve(option);
  const resolved = resolve(dir);
  const rel = relative(designRoot, resolved);
  if (rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel)) return null;
  return join(root, "node_modules/.cache/carlos-prerender", rel);
};

// A linked stylesheet or external script can change the DOM, so its board is never cached.
const loadsExternal = (html) => {
  for (const match of html.matchAll(/<\s*(script|link)\b[^>]*>/gi)) {
    const tag = match[0];
    if (match[1].toLowerCase() === "script") {
      if (/(?:^|\s)src\s*=/i.test(tag)) return true;
    } else {
      const rel = /(?:^|\s)rel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(tag);
      if (rel && /\bstylesheet\b/i.test(rel[1] ?? rel[2] ?? rel[3] ?? "")) return true;
    }
  }
  return false;
};

const readCached = (cacheDir, key) => {
  try {
    return gunzipSync(readFileSync(join(cacheDir, `${key}.html.gz`))).toString("utf8");
  } catch {
    return null;
  }
};

let tempSequence = 0;

// Cache writes are best effort: a read-only checkout must still build.
const writeCached = (cacheDir, key, html) => {
  const target = join(cacheDir, `${key}.html.gz`);
  const temp = join(cacheDir, `${key}.${process.pid}.${++tempSequence}.tmp`);
  try {
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(temp, gzipSync(html));
    renameSync(temp, target);
  } catch {
    try {
      unlinkSync(temp);
    } catch {
      // Nothing was written, or the folder is not ours to touch.
    }
  }
};

const pruneCache = (cacheDir, used) => {
  let names;
  try {
    names = readdirSync(cacheDir);
  } catch {
    return;
  }
  for (const name of names) {
    if (!/^[0-9a-f]{64}\.html\.gz$/.test(name) || used.has(name.slice(0, 64))) continue;
    try {
      unlinkSync(join(cacheDir, name));
    } catch {
      // A stale entry we cannot remove is not a build failure.
    }
  }
};

/**
 * Prerender every tagged `*.dc.html` in `dir` in place. `theme` is an id or `(file) => id`.
 * Returns the files it wrote; none when no board carries a tag.
 */
export const prerenderBoards = async (dir, { theme = "night", icons, iconsDir, bundle, concurrency, cacheDir, log = true } = {}) => {
  const files = readdirSync(dir).filter((file) => file.endsWith(".dc.html"));
  const boards = [];
  for (const file of files) {
    const html = readFileSync(join(dir, file), "utf8");
    if (tagPattern.test(html)) boards.push({ file, html });
  }
  if (boards.length === 0) {
    const cache = cacheDirectoryFor(dir, cacheDir);
    if (cache !== null) pruneCache(cache, new Set());
    return [];
  }
  const tagged = boards.map(({ file }) => file);
  const built = bundle ?? (await loadBundle());
  const iconMap = icons ?? loadIcons(iconsDir);
  const { chromium } = await loadPlaywright();
  const cache = cacheDirectoryFor(dir, cacheDir);
  const moduleSource = readFileSync(fileURLToPath(import.meta.url), "utf8");
  const iconsJson = JSON.stringify(Object.fromEntries([...iconMap].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))));
  const sharedDigests = new Map();
  const cacheKeyFor = (id, html) => {
    let shared = sharedDigests.get(id);
    if (shared === undefined) {
      shared = sha256(JSON.stringify([
        moduleSource,
        chromium.executablePath(),
        built.js,
        built.css,
        themeCssFor(id),
        iconsJson,
      ]));
      sharedDigests.set(id, shared);
    }
    return sha256(JSON.stringify([shared, html]));
  };

  const jobs = [];
  const usedKeys = new Set();
  for (const { file, html } of boards) {
    const id = typeof theme === "function" ? theme(file) : theme;
    const key = cache !== null && !loadsExternal(html) ? cacheKeyFor(id, html) : null;
    if (key !== null) {
      const cached = readCached(cache, key);
      if (cached !== null) {
        writeFileSync(join(dir, file), cached);
        usedKeys.add(key);
        continue;
      }
    }
    jobs.push({ file, theme: id, key });
  }

  if (jobs.length === 0) {
    if (log) process.stdout.write(`${boards.length} boards unchanged\n`);
    if (cache !== null) pruneCache(cache, usedKeys);
    return tagged;
  }

  if (log) {
    const unchanged = boards.length - jobs.length;
    process.stdout.write(`prerendering ${jobs.length} of ${boards.length} boards${unchanged > 0 ? ` (${unchanged} unchanged)` : ""}\n`);
  }

  const isTty = Boolean(process.stdout.isTTY);
  let browser = null;
  let failed = null;
  let done = 0;
  let next = 0;
  let lastPrinted = Date.now();
  let progressShown = false;
  const report = (file) => {
    if (!log) return;
    if (isTty) {
      process.stdout.write(`\r\x1b[K  ${done}/${jobs.length} ${file}`);
      progressShown = true;
    } else if (Date.now() - lastPrinted >= 5000) {
      process.stdout.write(`  ${done}/${jobs.length}\n`);
      lastPrinted = Date.now();
    }
  };
  try {
    browser = await chromium.launch();
    const pageCount = Math.min(concurrencyLimit(concurrency), jobs.length);
    const pages = [];
    for (let i = 0; i < pageCount; i++) {
      pages.push(await browser.newPage({ viewport: { width: 1920, height: 1200 }, deviceScaleFactor: 1 }));
    }
    await Promise.all(pages.map(async (page) => {
      while (failed === null) {
        const index = next++;
        if (index >= jobs.length) return;
        const job = jobs[index];
        try {
          const html = await prerenderBoard(page, join(dir, job.file), { theme: job.theme, bundle: built, icons: iconMap });
          writeFileSync(join(dir, job.file), html);
          done++;
          if (job.key !== null) {
            writeCached(cache, job.key, html);
            usedKeys.add(job.key);
          }
          report(job.file);
        } catch (error) {
          if (failed === null) failed = { file: job.file, error };
          return;
        }
      }
    }));
    if (failed !== null) {
      throw new Error(`prerender: ${failed.file}: ${failed.error?.message ?? failed.error}`, { cause: failed.error });
    }
    if (cache !== null) pruneCache(cache, usedKeys);
    return tagged;
  } finally {
    if (log && isTty && progressShown) process.stdout.write("\r\x1b[K");
    if (browser !== null) await browser.close().catch(() => {});
  }
};
