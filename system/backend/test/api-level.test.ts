/**
 * @file The backend keeps its own copy of the app API's served level and floor (system/backend/src/store.ts,
 * which refuses an app above it); the page's table (system/shell/src/lib/host-api.js) and the
 * catalogue's API data (docs/api/current.json) are the others. Levels 4 and 5 were added to the
 * page and the catalogue while the backend still served 3, so it refused Fitness and the Mustache
 * looks: the three copies must agree.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path: string): string => readFileSync(new URL("../../../" + path, import.meta.url), "utf8");
const constant = (text: string, name: string): number => {
  const match = new RegExp("(?:const|export const)?\\s*" + name + "\\s*=\\s*(\\d+)").exec(text);
  assert.ok(match, name + " is declared");
  return Number(match[1]);
};

test("the backend, the page and the catalogue serve the same API level and floor", () => {
  const store = read("system/backend/src/store.ts");
  const page = read("system/shell/src/lib/host-api.js");
  const catalogue = JSON.parse(read("docs/api/current.json")) as Record<string, number>;
  for (const name of ["API_LEVEL", "API_FLOOR"]) {
    assert.equal(constant(store, name), constant(page, name), name + ": store.ts and host-api.js");
    assert.equal(catalogue[name], constant(page, name), name + ": current.json and host-api.js");
  }
});
