import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";
import { parseMarkdown } from "@carlos/studio/lib/markdown.js";
import { seedDemo } from "../src/lib/store.js";

describe("Deals' demo", () => {
  it("writes two deals at different stages and a media kit", async () => {
    const backend = new MemoryFilesBackend();
    await seedDemo(backend, "Deals");

    const deals = await backend.list("Deals/deals");
    assert.deepEqual(deals.map((entry) => entry.name).sort(), ["surf-school.md", "visit-rio.md"]);

    const rio = /** @type {any} */ (parseMarkdown(String(await backend.read("Deals/deals/visit-rio.md"))));
    const surf = /** @type {any} */ (parseMarkdown(String(await backend.read("Deals/deals/surf-school.md"))));
    assert.equal(rio.stage, "lead");
    assert.equal(surf.stage, "negotiating");
    assert.deepEqual(rio.next === undefined ? null : Object.keys(rio.next).sort(), ["date", "text"]);

    const kit = /** @type {any} */ (parseMarkdown(String(await backend.read("Deals/branding/media-kit.md"))));
    assert.equal(kit.type, "media-kit");
    assert.ok(Array.isArray(kit.rates) && kit.rates.length > 0, "the kit has rates");
  });
});
