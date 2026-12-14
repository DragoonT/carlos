import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";

describe("Carousel's WebMCP registration", () => {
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
      assert.deepEqual([...registered.keys()].sort(), ["add_slides", "describe_carousel", "export", "list_carousels", "make_carousel"]);
    } finally {
      await page.stop();
      Reflect.deleteProperty(document, "modelContext");
    }
    for (const signal of registered.values()) assert.equal(signal.aborted, true);
  });
});
