import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { mirror, serve } from "@lightstart/rpc";
import { signal } from "@lightstart/light/signals";
import terminal from "../src/controllers/terminal.js";

/** @type {string[]} */
const writes = [];
const channel = new MessageChannel();
const served = channel.port1;
const pagePort = channel.port2;
const handlers = {
  "app.info": () => ({ id: "terminal", name: "Terminal", version: "test", capabilities: [], served: 2 }),
  "terminal.status": () => ({ available: true, mode: "vm" }),
  "terminal.open": () => "session-test",
  "terminal.attach": () => false,
  "terminal.write": (/** @type {unknown} */ payload) => {
    const args = Array.isArray(payload) ? payload : [];
    const data = args[1];
    if (typeof data === "string") writes.push(data);
    return null;
  },
  "terminal.resize": () => null,
  "terminal.close": () => null,
};
serve(served, handlers);
mirror(served, "system.theme", signal(/** @type {unknown} */ (null)), { owner: true });
Reflect.set(globalThis, "carlos", { present: true, port: pagePort });
const base = document.createElement("base");
base.href = "/";
document.head.append(base);
const manifest = (await import("../.light/app.js")).default;

/** @param {() => boolean} check @param {number} [timeout] */
const until = async (check, timeout = 6000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

describe("Terminal keys from the on-screen keyboard", () => {
  it("sends Escape, Tab, ArrowUp, Ctrl+C, Alt+x and F5 to the pty once each", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      const found = await page.find(".xterm-helper-textarea");
      assert.ok(found instanceof HTMLTextAreaElement, "xterm has a helper textarea");
      const textarea = found;
      await until(() => terminal.session === "session-test");
      assert.equal(textarea.getAttribute("data-keyboard"), "terminal");
      /** @type {Array<{ key: string, code: string, keyCode: number, ctrlKey?: boolean, altKey?: boolean }>} */
      const keys = [
        { key: "Escape", code: "Escape", keyCode: 27 },
        { key: "Tab", code: "Tab", keyCode: 9 },
        { key: "ArrowUp", code: "ArrowUp", keyCode: 38 },
        { key: "c", code: "KeyC", keyCode: 67, ctrlKey: true },
        { key: "x", code: "KeyX", keyCode: 88, altKey: true },
        { key: "F5", code: "F5", keyCode: 116 },
      ];
      for (const spec of keys) {
        const init = {
          key: spec.key,
          code: spec.code,
          keyCode: spec.keyCode,
          which: spec.keyCode,
          ctrlKey: spec.ctrlKey === true,
          altKey: spec.altKey === true,
          bubbles: true,
          cancelable: true,
          composed: true,
        };
        textarea.dispatchEvent(new KeyboardEvent("keydown", init));
        textarea.dispatchEvent(new KeyboardEvent("keyup", init));
      }
      await until(() => writes.length >= keys.length);
      assert.deepEqual(writes, ["\x1b", "\t", "\x1b[A", "\x03", "\x1bx", "\x1b[15~"]);

      writes.length = 0;
      textarea.dispatchEvent(new InputEvent("input", { data: "a", inputType: "insertText", bubbles: true, composed: true }));
      assert.equal(textarea.value, "");
      await until(() => writes.length >= 1);
      await new Promise((resolve) => setTimeout(resolve, 20));
      assert.deepEqual(writes, ["a"], "a typed character reaches the pty once");
    } finally {
      await page.stop();
      base.remove();
    }
  });
});
