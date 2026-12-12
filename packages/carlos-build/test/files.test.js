import assert from "node:assert/strict";
import test from "node:test";
import { LIMITS, filesJson, isFilePath } from "../lib/files.js";

test("files.json lists every output but itself, sorted, with size and sha256", () => {
  const outputs = new Map([
    ["index.html", "<!doctype html>\n"],
    ["files.json", "ignored"],
    ["a/b.js", new Uint8Array([1, 2, 3])],
  ]);
  const { json, files } = filesJson("1.2.3", outputs);
  assert.deepEqual(
    files.map((file) => file.path),
    ["a/b.js", "index.html"],
  );
  assert.equal(files[0].size, 3);
  assert.equal(files[0].sha256, "039058c6f2c0cb492c533b0a4d14ef77cc0f78abccced5287d84a1a2011cfb81");
  assert.equal(files[1].size, 16);
  assert.equal(
    json,
    JSON.stringify(
      {
        version: "1.2.3",
        files: [
          { path: "a/b.js", size: 3, sha256: "039058c6f2c0cb492c533b0a4d14ef77cc0f78abccced5287d84a1a2011cfb81" },
          {
            path: "index.html",
            size: 16,
            sha256: "335fca8574f060eea24ebcdae6b78f32414f5de03da1084fd0e73d710768e3a9",
          },
        ],
      },
      null,
      2,
    ) + "\n",
  );
  assert.ok(json.endsWith("}\n"));
  assert.equal(json.includes("files.json"), false);
});

test("paths the catalogue refuses fail the build", () => {
  for (const path of ["", "/abs.js", "../up.js", "a/../b.js", "a//b.js", "a\\b.js", "x".repeat(LIMITS.path + 1)]) {
    assert.equal(isFilePath(path), false, path);
    assert.throws(() => filesJson("1", new Map([[path, "x"]])), /catalogue accepts/);
  }
});

test("a file over the size limit fails the build", () => {
  const big = new Uint8Array(LIMITS.file + 1);
  assert.throws(() => filesJson("1", new Map([["big.bin", big]])), /larger than/);
});

test("too many files fail the build", () => {
  const outputs = new Map();
  for (let index = 0; index <= LIMITS.files; index += 1) outputs.set(`f-${index}.js`, "x");
  assert.throws(() => filesJson("1", outputs), /more than/);
});

test("a total over the limit fails the build", () => {
  const outputs = new Map();
  const chunk = new Uint8Array(4 * 1024 * 1024);
  for (let index = 0; index < 8; index += 1) outputs.set(`f-${index}.bin`, chunk);
  assert.throws(() => filesJson("1", outputs), /bytes, more than/);
});
