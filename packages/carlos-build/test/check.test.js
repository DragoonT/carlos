import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { checkApp } from "../lib/check.js";

const data = {
  API_FLOOR: 1,
  API_LEVEL: 8,
  knownUses: new Set(["notifications", "terminal"]),
  privileged: new Set(["terminal"]),
  systemApps: new Set(["terminal"]),
  folders: new Set(["studio"]),
  needs: new Set(["camera", "modem", "touch", "keyboard"]),
};

const run = (folder) => {
  let out = "";
  const code = checkApp(folder, { data, stdout: { write: (text) => (out += text) }, stderr: { write: () => {} } });
  return { code, out };
};

test("a valid site folder reports its record, api and uses", () => {
  const root = mkdtempSync(join(tmpdir(), "carlos-check-"));
  try {
    writeFileSync(
      join(root, "app.json"),
      JSON.stringify({
        id: "hello",
        kind: "site",
        name: "Hello",
        description: "A site.",
        entry: "https://example.com/",
        uses: ["notifications"],
      }),
    );
    const { code, out } = run(root);
    assert.equal(code, 0);
    assert.equal(
      out,
      [
        "OK   record",
        "OK   api none (site)",
        "OK   uses (notifications)",
        "OK   needs (none)",
        "",
      ].join("\n"),
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a broken record fails and reports each problem", () => {
  const root = mkdtempSync(join(tmpdir(), "carlos-check-"));
  try {
    writeFileSync(
      join(root, "app.json"),
      JSON.stringify({
        id: "hello",
        kind: "site",
        name: "Hello",
        description: "A site.",
        entry: "https://example.com/",
        uses: ["terminal"],
      }),
    );
    const { code, out } = run(root);
    assert.equal(code, 1);
    assert.match(out, /FAIL record: hello: uses terminal/);
    assert.match(out, /FAIL uses \(uses terminal \(only a system app may\)\)/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
