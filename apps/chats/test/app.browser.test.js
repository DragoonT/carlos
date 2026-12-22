import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import manifest from "../.light/app.js";

describe("the chats in a tab", () => {
  it("lists the chats, opens one, and sends what is written", async () => {
    const page = await openPage(manifest, { path: "/" });
    try {
      await page.shows("Beach trip");
      const row = [...document.querySelectorAll("lc-conversation-row")].find((one) => one.textContent?.includes("Ana Souza"));
      row?.querySelector("button")?.click();
      await page.shows("Already in my bag");
      const field = document.querySelector("lc-composer textarea");
      assert.ok(field instanceof HTMLTextAreaElement);
      field.value = "On my way";
      field.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((next) => setTimeout(next, 50));
      const send = document.querySelector("lc-composer [part~=lc-composer-send]");
      assert.ok(send instanceof HTMLButtonElement);
      send.click();
      await page.shows("On my way");
      assert.equal(field.value, "", "the composer is empty again");
    } finally {
      await page.stop();
    }
  });

  it("shows a chat's picture, and fetches and plays a voice message when it is pressed", async () => {
    const page = await openPage(manifest, { path: "/" });
    const until = async (/** @type {() => unknown} */ check) => {
      for (let i = 0; i < 300 && !check(); i += 1) await new Promise((next) => setTimeout(next, 20));
      assert.ok(check(), String(check));
    };
    try {
      await page.shows("Beach trip");
      const trip = () => [...document.querySelectorAll("lc-conversation-row")].find((one) => one.textContent?.includes("Beach trip"));
      await until(() => trip()?.querySelector("img")?.src.startsWith("data:image/"));
      trip()?.querySelector("button")?.click();
      await until(() => document.querySelector("lc-audio"));
      assert.equal(document.querySelectorAll("lc-audio").length, 1);
      const button = () => /** @type {HTMLButtonElement} */ (document.querySelector("lc-audio [part~=lc-audio-button]"));
      assert.equal(document.querySelector("lc-audio [part~=lc-audio-time]")?.textContent, "0:02");
      button().click();
      await until(() => button().dataset.state === "on");
      await until(() => button().dataset.state === "off");
    } finally {
      await page.stop();
    }
  });
});
