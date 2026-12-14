import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import { connectImage, currentBackend } from "../src/lib/seams.js";
import { exportImageToRenders, installExportNotice } from "../src/lib/export.js";
import studioDoc from "@carlos/studio/controllers/doc.js";

/** @param {() => boolean} check @param {number} [timeout] */
const until = async (check, timeout = 8000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

describe("the image editor in a tab", () => {
  it("opens the demo image, edits its text in the inspector, and the canvas follows", async () => {
    await connectImage();
    const page = await openPage(manifest, { path: "/project/demo" });
    try {
      await page.find("studio-project-view .project-header");
      await page.find("studio-layer-panel");

      studioDoc.selectClip("headline", "set");
      await until(() => !!studioDoc.selectedClipIds?.includes("headline"));

      const textarea = await page.find("studio-inspector textarea.field-textarea");
      assert.ok(textarea, "the inspector draws the text field for the text layer");

      const canvas = /** @type {HTMLCanvasElement} */ (await page.find("studio-project-view canvas"));
      await until(() => canvas.width > 0 && canvas.height > 0);
      await new Promise((resolve) => setTimeout(resolve, 80));
      const before = canvas.toDataURL();

      const input = /** @type {HTMLTextAreaElement} */ (textarea);
      input.value = "A louder idea.";
      input.dispatchEvent(new Event("input", { bubbles: true }));

      await until(() => !!studioDoc.activeTimeline?.layers.some((layer) => layer.id === "headline" && layer.text === "A louder idea."));
      await until(() => canvas.toDataURL() !== before);
      assert.notEqual(canvas.toDataURL(), before, "the canvas redraws the new text");
    } finally {
      await page.stop();
    }
  });

  it("exports to a file path in the memory backend", async () => {
    await connectImage();
    const page = await openPage(manifest, { path: "/project/demo" });
    try {
      await page.find("studio-project-view .project-header");
      await until(() => studioDoc.activeSlug === "demo" && !!studioDoc.activeTimeline && studioDoc.assetsReady);
      await page.find("studio-project-view canvas");
      installExportNotice();

      const where = await exportImageToRenders({ format: "png", scale: 1 });
      assert.ok(where, "the export answers a path");
      assert.match(where, /^Pictures\/Projects\/media\/demo\/renders\/[^/]+\/output\.png$/);

      const backend = currentBackend();
      assert.ok(backend, "the editor has a files backend");
      assert.equal(await backend.exists(/** @type {string} */ (where)), true, "the render is written to the backend");
    } finally {
      await page.stop();
    }
  });
});
