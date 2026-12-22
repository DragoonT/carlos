import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { IndexedDBAdapterType } from "@lightstart/app/web/indexeddb.ts";
import manifest from "../.light/app.js";
import { connectPosts } from "../src/lib/seams.js";
import social from "../src/controllers/social.js";
import series from "../src/controllers/series.js";
import planning from "../src/controllers/planning.js";
import insights from "../src/controllers/insights.js";
import studio from "../src/controllers/studio.js";

const controllers = { social, series, planning, insights, studio };

/** @param {() => boolean} check @param {number} [timeout] */
const until = async (check, timeout = 8000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @param {string} selector */
const textOf = (selector) => document.querySelector(selector)?.textContent ?? "";

const open = (/** @type {string} */ path) => openPage(manifest, { path, adapters: [new IndexedDBAdapterType()] });

describe("Posts in a tab", () => {
  it("draws the calendar's week, opens a post and says Instagram is not connected", async () => {
    await connectPosts();
    assert.ok(controllers.social, "the social controller is loaded");
    const page = await open("/social/calendar");
    try {
      await page.find("social-calendar-view [data-week-card]");
      await until(() => textOf("[data-week-card]").includes("Posted"));
      assert.ok(textOf("[data-week-card]").includes("Scheduled"), "the week card counts scheduled posts");
      assert.ok(textOf("social-calendar-view .social-cal-week, social-calendar-view lc-calendar"), "the week grid is drawn");
    } finally {
      await page.stop();
    }

    const post = await open("/social/post/post_sunrise");
    try {
      await post.find("social-post-editor-view [data-section=media]");

      assert.ok(!textOf("social-post-editor-view").includes("not found"), "the seeded post opens");
      await post.find("social-post-publish-panel");
      await until(() => textOf("social-post-publish-panel").includes("Not connected"));
    } finally {
      await post.stop();
    }
  });

  it("adds an idea and lists it on the board", async () => {
    await connectPosts();
    const page = await open("/planning");
    try {
      await page.find("planning-ideas-view [data-capture]");
      const input = /** @type {HTMLElement & { value?: string }} */ (document.querySelector("[data-capture]"));
      input.value = "A reel about the first swim";
      input.dispatchEvent(new CustomEvent("input", { detail: { value: "A reel about the first swim" }, bubbles: true }));
      const add = /** @type {HTMLElement | null} */ (document.querySelector("[data-capture-add]"));
      assert.ok(add, "the capture button is drawn");
      add.click();
      await until(() => textOf("planning-ideas-view").includes("A reel about the first swim"));
    } finally {
      await page.stop();
    }
  });
});
