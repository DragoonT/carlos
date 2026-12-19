import assert from "node:assert/strict";
import test from "node:test";
import { AREAS, actionOf, baseOf, buildArgs, copyEntry } from "../lib/carried.js";

test("apps are built, the other areas are copied", () => {
  assert.deepEqual([...AREAS], ["apps", "locks", "homes", "keyboards"]);
  assert.equal(actionOf("apps"), "build");
  for (const area of ["locks", "homes", "keyboards"]) assert.equal(actionOf(area), "copy");
});

test("a carried app is built flat into its public folder under its tab base", () => {
  assert.equal(baseOf("gallery"), "/apps/gallery");
  assert.deepEqual(buildArgs("gallery", "/repo/system/shell/public/apps/gallery"), [
    "exec",
    "light",
    "build",
    "--out",
    "/repo/system/shell/public/apps/gallery",
    "--flat",
    "--base",
    "/apps/gallery",
  ]);
});

test("a component is copied from its record's entry with the record beside it", () => {
  assert.deepEqual(copyEntry("/repo/apps", "lock-glance", "bundle/"), {
    folder: "/repo/apps/lock-glance/bundle/",
    record: "/repo/apps/lock-glance/app.json",
  });
});
