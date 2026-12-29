import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const session = readFileSync(fileURLToPath(new URL("./session.sh", import.meta.url)), "utf8");
const script = /<<'FIT'\n([\s\S]*?)\nFIT\n/.exec(session)?.[1] ?? "";

interface Output {
  name: string;
  active: boolean;
  focused?: boolean;
  width?: number;
}

/** An output as sway 1.12 writes it, the keys the script reads among others of the same names deeper. */
const outputOf = (output: Output) => ({
  id: 3,
  focused: output.focused === true,
  rect: { x: 0, y: 0, width: output.active ? 540 : 0, height: output.active ? 1200 : 0 },
  name: output.name,
  active: output.active,
  power: output.active,
  modes: [{ width: 640, height: 480, refresh: 60000 }],
  current_mode: output.active ? { width: output.width ?? 1080, height: 2400, refresh: 60000 } : undefined,
});

/** What carlos-fit asks of sway, given its outputs and the panel the session knew of. */
const asked = (outputs: Output[], known = ""): string[] => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-fit-"));
  try {
    writeFileSync(join(dir, "outputs"), JSON.stringify(outputs.map(outputOf), null, 2) + "\n");
    writeFileSync(join(dir, "carlos-fit"), script);
    writeFileSync(
      join(dir, "swaymsg"),
      `#!/bin/sh\ncase "$*" in *get_outputs*) cat "${dir}/outputs" ;; *subscribe*) exit 0 ;; *) printf '%s\\n' "$*" >> "${dir}/asked" ;; esac\n`,
    );
    chmodSync(join(dir, "swaymsg"), 0o755);
    execFileSync("sh", [join(dir, "carlos-fit"), ...(known.length > 0 ? [known] : [])], { env: { ...process.env, PATH: dir + ":" + String(process.env["PATH"]) } });
    const file = join(dir, "asked");
    return existsSync(file) ? readFileSync(file, "utf8").split("\n").filter((line) => line.length > 0 && !line.includes("floating enable")) : [];
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
};

describe("the shell's display", () => {
  it("moves to a panel that came up after the session looked, with its scale and touch, and turns the boot framebuffer's output off", () => {
    assert.deepEqual(asked([{ name: "Unknown-1", active: true, focused: true }, { name: "DSI-1", active: true }]), [
      "output DSI-1 scale 2.000",
      "input type:touch map_to_output DSI-1",
      "output Unknown-1 disable",
      "focus output DSI-1",
      '[app_id="^chrome-"] focus',
    ]);
  });

  it("only turns the other output off when the session already knew the panel", () => {
    assert.deepEqual(asked([{ name: "DSI-1", active: true }, { name: "Unknown-1", active: true, focused: true }], "DSI-1"), [
      "output Unknown-1 disable",
      "focus output DSI-1",
      '[app_id="^chrome-"] focus',
    ]);
  });

  it("takes a panel that replaced the boot framebuffer's output", () => {
    assert.deepEqual(asked([{ name: "DSI-2", active: true, focused: true, width: 720 }]), ["output DSI-2 scale 1.333", "input type:touch map_to_output DSI-2"]);
  });

  it("asks nothing of a phone whose panel it knew, one with only Unknown-1, or one whose second output is already off", () => {
    assert.deepEqual(asked([{ name: "DSI-1", active: true, focused: true }], "DSI-1"), []);
    assert.deepEqual(asked([{ name: "Unknown-1", active: true, focused: true }]), []);
    assert.deepEqual(asked([{ name: "DSI-1", active: true, focused: true }, { name: "Unknown-1", active: false }], "DSI-1"), []);
  });

  it("leaves external screens alone, and a laptop's own scale and touch", () => {
    assert.deepEqual(asked([{ name: "DSI-1", active: true, focused: true }, { name: "HDMI-A-1", active: true }], "DSI-1"), []);
    assert.deepEqual(asked([{ name: "eDP-1", active: true, focused: true }, { name: "DP-1", active: true }]), []);
  });
});
