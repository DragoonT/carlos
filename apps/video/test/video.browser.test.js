import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";
import { connectVideo } from "../src/lib/seams.js";
import { activeDialog, dialogs } from "@carlos/studio/host/index.js";
import studioDoc from "@carlos/studio/controllers/studio-doc.js";

/** @typedef {{ __compactReady?: boolean, __compactError?: string, __compact?: { page: { settle: () => Promise<void>, stop: () => Promise<void> }, studioDoc: { canUndo: boolean, canRedo: boolean } } }} CompactFrameWindow */

/** @param {number} width */
const setWidth = (width) => Object.defineProperty(globalThis, "innerWidth", { configurable: true, value: width });
const restoreWidth = () => Reflect.deleteProperty(globalThis, "innerWidth");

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

  it("fits the transport at 390 px with the rest behind More", async () => {
    await connectVideo();
    setWidth(390);
    const page = await openPage(manifest, { path: "/project/demo" });
    try {
      globalThis.dispatchEvent(new Event("resize"));
      await until(() => !!document.querySelector("[data-phone-transport]"), 4000);
      const row = await page.find(".transport.is-phone");
      row.style.width = "390px";
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
      assert.ok(row.scrollWidth <= row.clientWidth, `the transport overflows: ${String(row.scrollWidth)} > ${String(row.clientWidth)}`);

      const more = await page.find("[data-transport-more]");
      more.click();
      const menu = await page.find("#pv-transport-more");
      assert.equal(menu.hasAttribute("data-open"), true, "More opens a menu sheet");
    } finally {
      restoreWidth();
      await page.stop();
    }
  });

  it("lays the editor out at 390 px with pivots, commands and no overflow", async () => {
    const importmap = document.querySelector('script[type="importmap"]')?.textContent ?? '{"imports":{}}';
    const frame = document.createElement("iframe");
    frame.style.cssText = "width:390px;height:844px;border:0;display:block;";
    const loaded = new Promise((resolve) => { frame.addEventListener("load", resolve, { once: true }); });
    frame.src = `${location.origin}/test/fixtures/compact-frame.html`;
    document.body.append(frame);
    await loaded;
    const frameDoc = /** @type {Document} */ (frame.contentDocument);
    frameDoc.open();
    frameDoc.write(`<!DOCTYPE html><html lang="en"><head>
      <base href="${location.origin}/">
      <script type="importmap">${importmap.replace(/<\/script/gi, "<\\/script")}</script>
      <link id="app-css" rel="stylesheet" href="/src/styles.css">
    </head><body><script type="module">
      import { openPage } from "@lightstart/app/web/test";
      import manifest from "/.light/app.js";
      import { connectVideo } from "/src/lib/seams.js";
      import studioDoc from "@carlos/studio/controllers/studio-doc.js";

/** @typedef {{ __compactReady?: boolean, __compactError?: string, __compact?: { page: { settle: () => Promise<void>, stop: () => Promise<void> }, studioDoc: { canUndo: boolean, canRedo: boolean } } }} CompactFrameWindow */
      const wait = async (check, ms = 12000) => {
        const end = Date.now() + ms;
        for (;;) {
          const value = check();
          if (value) return value;
          if (Date.now() >= end) throw new Error("timed out in frame");
          await new Promise((resolve) => setTimeout(resolve, 20));
        }
      };
      try {
        const link = document.getElementById("app-css");
        if (!link.sheet) await new Promise((resolve) => {
          link.addEventListener("load", resolve, { once: true });
          link.addEventListener("error", resolve, { once: true });
        });
        await connectVideo();
        const page = await openPage(manifest, { path: "/project/demo" });
        await wait(() => document.querySelector(".project-view-root.is-compact"));
        await wait(() => document.querySelector(".compact-stage canvas"));
        window.__compact = { page, studioDoc };
        window.__compactReady = true;
      } catch (error) {
        window.__compactError = String(error && error.stack || error);
      }
    <\/script></body></html>`);
    frameDoc.close();
    /**
     * @param {string} selector
     * @param {number} [timeout]
     * @returns {Promise<HTMLElement>}
     */
    const waitInFrame = async (selector, timeout = 6000) => {
      await until(() => !!frame.contentDocument?.querySelector(selector), timeout);
      return /** @type {HTMLElement} */ (/** @type {Document} */ (frame.contentDocument).querySelector(selector));
    };
    try {
      await until(() => {
        const win = /** @type {Window & CompactFrameWindow} */ (frame.contentWindow);
        return !!(win && (win.__compactReady || win.__compactError));
      }, 15000);
      const win = /** @type {Window & CompactFrameWindow} */ (frame.contentWindow);
      if (!win || win.__compactError || !win.__compact) assert.fail(String(win?.__compactError || "the frame did not load"));
      const doc = /** @type {Document} */ (frame.contentDocument);
      const html = doc.documentElement;
      assert.equal(html.clientWidth, 390);

      const transport = await waitInFrame(".transport.is-phone");
      assert.ok(transport.querySelector(".play-button"), "the transport has play");
      assert.ok((transport.querySelector(".timecode")?.textContent ?? "").includes("/"), "the transport shows the time");
      const undo = /** @type {HTMLButtonElement} */ (transport.querySelector("[data-transport-undo]"));
      const redo = /** @type {HTMLButtonElement} */ (transport.querySelector("[data-transport-redo]"));
      assert.ok(undo && redo, "the transport has undo and redo");
      const docController = /** @type {{ canUndo: boolean, canRedo: boolean }} */ (win.__compact.studioDoc);
      assert.equal(undo.disabled, !docController.canUndo);
      assert.equal(redo.disabled, !docController.canRedo);

      await waitInFrame("studio-captions-panel");
      assert.ok(html.scrollWidth <= 390, `words overflows: ${String(html.scrollWidth)} > 390`);
      assert.equal(doc.querySelector("carlos-command-bar.compact-command-bar"), null);

      (await waitInFrame('[data-compact-pivot="timeline"]')).click();
      await waitInFrame("studio-timeline-view");
      await win.__compact.page.settle();
      assert.ok(html.scrollWidth <= 390, `timeline overflows: ${String(html.scrollWidth)} > 390`);

      (await waitInFrame('[data-compact-pivot="layers"]')).click();
      await waitInFrame("studio-layer-panel");
      await waitInFrame("studio-inspector");
      (await waitInFrame("[data-add-media]")).click();
      await waitInFrame("carlos-sheet [part~=carlos-sheet-panel]");
      await waitInFrame("studio-insert-browser");
      assert.ok(html.scrollWidth <= 390, `the add media sheet overflows: ${String(html.scrollWidth)} > 390`);
      const scrim = /** @type {HTMLElement} */ (doc.querySelector('carlos-sheet [part~="carlos-sheet-scrim"]'));
      scrim.click();
      await until(() => !doc.querySelector("carlos-sheet [part~=carlos-sheet-panel]"));
      assert.ok(html.scrollWidth <= 390, `layers overflows: ${String(html.scrollWidth)} > 390`);

      const layerRow = /** @type {HTMLElement} */ (doc.querySelector(".compact-layer-panel .lp-row"));
      layerRow.click();
      const bar = await waitInFrame("carlos-command-bar.compact-command-bar");
      const labels = Array.from(bar.querySelectorAll('[part~="carlos-command-bar-item"]'))
        .map((button) => button.getAttribute("aria-label"))
        .sort();
      assert.deepEqual(labels, ["Delete", "Move", "Split", "Trim"]);
      await win.__compact.page.settle();
      assert.ok(html.scrollWidth <= 390, `layers with selection overflows: ${String(html.scrollWidth)} > 390`);

      (await waitInFrame('[data-compact-pivot="words"]')).click();
      await waitInFrame("studio-captions-panel");
      await win.__compact.page.settle();
      assert.ok(html.scrollWidth <= 390, `words again overflows: ${String(html.scrollWidth)} > 390`);
    } finally {
      const win = /** @type {Window & CompactFrameWindow} */ (frame.contentWindow);
      try { await win?.__compact?.page?.stop(); } catch {}
      frame.remove();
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
