import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import { connectVideo } from "../src/lib/seams.js";
import { activeDialog, dialogs } from "@carlos/studio/host/index.js";
import studioDoc from "@carlos/studio/controllers/doc.js";

/** @param {() => boolean} check @param {number} [timeout] */
const until = async (check, timeout = 6000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @param {string} selector @param {string} text */
const buttonWith = (selector, text) => {
  const buttons = Array.from(document.querySelectorAll(selector));
  return /** @type {HTMLElement | undefined} */ (buttons.find((button) => (button.textContent ?? "").includes(text)));
};

describe("the video editor in a tab", () => {
  it("opens the demo project, selects its layer, and draws the inspector", async () => {
    await connectVideo();
    const page = await openPage(manifest, { path: "/project/demo" });
    try {
      await page.find("studio-project-view .project-header");
      await page.find('studio-timeline-view .tl-clip[data-clip="photo"]');

      const clip = await page.find('studio-timeline-view .tl-clip[data-clip="photo"]');
      const box = clip.getBoundingClientRect();
      clip.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0, clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 }));
      document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, button: 0 }));
      await until(() => studioDoc.selectedClipIds.includes("photo"));

      const inspector = await page.find("studio-inspector .insp-topbar");
      assert.ok(inspector, "the inspector draws its top bar for the selected layer");
    } finally {
      await page.stop();
    }
  });

  it("resolves a confirm dialog drawn as a sheet", async () => {
    await connectVideo();
    const page = await openPage(manifest, { path: "/project/demo" });
    try {
      await page.find("#video-dialogs");
      const answer = dialogs.confirm("Remove the layer?", { confirmLabel: "Remove", danger: true });
      await until(() => activeDialog.value !== null);
      await page.find("#video-dialogs .video-dialog-actions");

      const confirm = buttonWith("#video-dialogs .video-dialog-actions lc-button", "Remove");
      assert.ok(confirm, "the sheet draws the confirm button");
      confirm.click();

      assert.equal(await answer, true);
      await until(() => activeDialog.value === null);
    } finally {
      await page.stop();
    }
  });
});
