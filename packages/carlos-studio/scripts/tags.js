/**
 * Write Studio's `tags.json`: every view tag the Studio, unit and Social view
 * modules declare, with the module, its sibling stylesheet, the tag it
 * extends, the `lc-*`/`studio-*`/`social-*` tags it draws, and an empty
 * `loads` list.
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const PACKAGE = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = join(PACKAGE, "tags.json");
const COMPONENT = /export default defineComponent\s*\(/;
const TAG = /\btag:\s*["']([^"']+)["']/;
const VIEW_DEFINE = /View\.define\(\s*["']([^"']+)["']/;
const EXTENDS = /\bextends:\s*["']([^"']+)["']/;
const WRITTEN = /<\s*((?:lc|studio|social)-[a-z0-9-]+)/g;
const RELATIVE_IMPORT = /(?:import|export)\s+(?:[^"']*?\s+from\s+)?["'](\.[^"']+)["']/g;

/** @param {string} source */
const stripComments = (source) =>
  source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

/**
 * The view module's source plus every relative module it imports, so tags a
 * render helper writes are part of the view's uses.
 * @param {string} file @param {Set<string>} [seen] @returns {string}
 */
const sourceWithImports = (file, seen = new Set()) => {
  if (seen.has(file) || !existsSync(file)) return "";
  seen.add(file);
  const source = stripComments(readFileSync(file, "utf8"));
  let combined = source;
  for (const match of source.matchAll(RELATIVE_IMPORT)) {
    const specifier = match[1];
    if (!specifier.endsWith(".js")) continue;
    combined += `\n${sourceWithImports(join(dirname(file), specifier), seen)}`;
  }
  return combined;
};

/** @param {string} dir @returns {string[]} */
const jsFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === "node_modules" || entry.name === "dist") return [];
    const file = join(dir, entry.name);
    if (entry.isDirectory()) return jsFiles(file);
    return entry.name.endsWith(".js") && !entry.name.endsWith(".test.js") ? [file] : [];
  });

/** @param {string} dir @returns {string[]} */
const directJsFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".js") && !entry.name.endsWith(".test.js"))
    .map((entry) => join(dir, entry.name));

/**
 * The view files under a package root: everything under `views/`, every
 * `views/` folder under `units/`, and the Social views.
 * @param {string} root
 * @returns {string[]}
 */
export const viewFiles = (root) => {
  const found = new Set();
  const views = join(root, "views");
  if (existsSync(views)) for (const file of jsFiles(views)) found.add(file);
  /** @param {string} dir */
  const walkUnit = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const child = join(dir, entry.name);
      if (entry.name === "views") for (const file of directJsFiles(child)) found.add(file);
      else walkUnit(child);
    }
  };
  const unit = join(root, "units");
  if (existsSync(unit)) walkUnit(unit);
  const social = join(root, "social", "views");
  if (existsSync(social)) for (const file of directJsFiles(social)) found.add(file);
  return [...found].sort();
};

/**
 * The tags a package's view modules declare.
 * @param {string} [root]
 * @returns {Record<string, { module: string, style: string | null, extends: string | null, uses: string[], loads: string[] }>}
 */
export const buildTags = (root = PACKAGE) => {
  /** @type {Record<string, { module: string, style: string | null, extends: string | null, uses: string[], loads: string[] }>} */
  const tags = {};
  for (const file of viewFiles(root)) {
    const text = readFileSync(file, "utf8");
    const source = stripComments(text);
    const at = source.search(COMPONENT);
    let tag;
    let block;
    if (at >= 0) {
      block = source.slice(at);
      tag = block.match(TAG)?.[1];
    } else {
      const match = VIEW_DEFINE.exec(source);
      tag = match?.[1];
      block = match === null ? "" : source.slice(match.index);
    }
    if (tag === undefined) continue;
    const uses = new Set();
    for (const match of sourceWithImports(file).matchAll(WRITTEN)) uses.add(match[1]);
    uses.delete(tag);
    const style = file.replace(/\.js$/, ".css");
    tags[tag] = {
      module: relative(root, file).split(sep).join("/"),
      style: existsSync(style) ? relative(root, style).split(sep).join("/") : null,
      extends: block.match(EXTENDS)?.[1] ?? null,
      uses: [...uses].sort(),
      loads: [],
    };
  }
  return Object.fromEntries(Object.entries(tags).sort(([a], [b]) => a.localeCompare(b)));
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(OUTPUT, `${JSON.stringify(buildTags(), null, 2)}\n`);
}
