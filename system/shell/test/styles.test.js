import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const src = join(dirname(fileURLToPath(import.meta.url)), "..", "src");

describe("the page's stylesheet", () => {
  // A broken line here (an @import pasted twice when another was taken out) drops every sheet after
  // it without an error anywhere: the keyboard was laid out below the screen until a test typed on it.
  it("is one @import per line, each of a sheet that exists", () => {
    // Comments say why a sheet is there; only what is left of them must be @imports.
    const text = readFileSync(join(src, "styles.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const lines = text.split("\n").filter((line) => line.trim().length > 0);
    for (const line of lines) {
      // The cascade's layer order (the shell's resets under Light's components) may come first.
      if (/^@layer [a-z-]+(, [a-z-]+)*;$/.test(line.trim())) continue;
      const match = /^@import "([^"]+)";$/.exec(line.trim());
      assert.ok(match !== null, "not an @import: " + line);
      const path = match[1] ?? "";
      if (path.startsWith("../.light/")) continue;
      assert.ok(existsSync(join(src, path)), "no such sheet: " + path);
    }
  });
});
