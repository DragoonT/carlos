/**
 * @file The bug that left every control icon blank: the build packs only icon names written as
 * literal attributes in templates. Every lc-icon the app writes is literal, and every one is in the
 * generated icons stylesheet (or the built bundle's CSS).
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

const root = new URL("..", import.meta.url).pathname;
const views = join(root, "src/views");

const sources = () =>
  readdirSync(views)
    .filter((name) => name.endsWith(".js"))
    .map((name) => ({ name, text: readFileSync(join(views, name), "utf8") }));

const iconStyles = () => {
  const light = join(root, ".light/icons.css");
  if (existsSync(light)) return readFileSync(light, "utf8");
  const bundle = join(root, "bundle");
  assert.ok(existsSync(bundle), "run `light build` first so .light/icons.css exists");
  return readdirSync(bundle)
    .filter((name) => name.endsWith(".css"))
    .map((name) => readFileSync(join(bundle, name), "utf8"))
    .join("\n");
};

describe("Music's icons", () => {
  it("writes every lc-icon name as a literal attribute", () => {
    for (const { name, text } of sources())
      assert.equal(/<lc-icon[^>]*\bname=\$\{/.test(text), false, `${name} builds an icon name at run time`);

  });

  it("packs every literal icon in the generated stylesheet", () => {
    const css = iconStyles();
    const names = new Set();
    for (const { text } of sources())
      for (const match of text.matchAll(/<lc-icon\b[^>]*\bname="([a-z0-9-]+)"/g)) if (match[1] !== undefined) names.add(match[1]);

    assert.ok(names.size > 0, "the app writes literal icons");
    for (const name of names) assert.ok(css.includes(`[name="${name}"]`), `icons.css has no "${name}" mask`);
  });
});
