import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";

describe("Video's WebMCP registration", () => {
  it("registers the app's tools and unregisters them when the page stops", async () => {
    /** @type {Map<string, AbortSignal>} */
    const registered = new Map();
    /** @param {unknown} tool @param {{ signal: AbortSignal }} options */
    const registerTool = (tool, options) => {
      const name = tool !== null && typeof tool === "object" ? Reflect.get(tool, "name") : undefined;
      if (typeof name === "string") registered.set(name, options.signal);
    };
    Object.defineProperty(document, "modelContext", { configurable: true, value: { registerTool } });
    const page = await openPage(manifest, { path: "/" });
    try {
      assert.deepEqual([...registered.keys()].sort(), ["add_text", "cut_range", "cut_words", "delete_project", "describe_project", "duck_music", "find_moments", "list_changes", "list_projects", "make_project", "move_clip", "read_transcript", "redo", "reframe", "remove_fillers", "render", "render_status", "set_volume", "split_at", "tighten_pauses", "trim_clip", "undo", "undo_changes"]);
    } finally {
      await page.stop();
      Reflect.deleteProperty(document, "modelContext");
    }
    for (const signal of registered.values()) assert.equal(signal.aborted, true);
  });
});
