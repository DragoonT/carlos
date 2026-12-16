import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import browser from "../src/controllers/browser.js";
import system from "../src/controllers/system.js";
import tools from "../src/controllers/tools.js";
import windows from "../src/controllers/windows.js";

/** @import { WebMcpTool } from "../../backend/contract.ts" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/** @param {() => boolean} done @param {number} [timeout] @returns {Promise<void>} */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @type {WebMcpTool} */
const check = {
  frame: "s1/f1",
  tag: "largo-tag",
  owner: { kind: "site", id: "", origin: "https://largo.rio" },
  name: "check_availability",
  title: "Check availability",
  description: "Which times have a free table, for a date and a party size.",
  inputSchema: {
    type: "object",
    properties: {
      date: { type: "string", description: "The day to look at" },
      people: { type: "integer" },
    },
    required: ["date"],
  },
  outputSchema: null,
  annotations: { readOnly: true, consequential: false, untrustedContent: false },
};

/** @type {WebMcpTool} */
const book = {
  ...check,
  name: "book_table",
  title: "Book a table",
  description: "Reserve a table and send the confirmation by SMS.",
  inputSchema: { type: "object", properties: { time: { type: "string" } }, required: ["time"] },
  annotations: { readOnly: false, consequential: true, untrustedContent: false },
};

describe("the tools pane, on the demo backend", () => {
  /** @type {unknown} */
  let sentInput = null;
  const originalRun = tools.run.bind(tools);

  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    system.width.value = 390;
    windows.open("browser");
    await opened().find("carlos-app-browser");
    const tab = browser.createTab("https://largo.rio/");
    await opened().settle();
    tools.register("tab", tab.id, "largo-tag");
    tools.all.value = [check, book];
  });

  after(async () => {
    tools.run = originalRun;
    tools.closePane();
    await page?.stop();
    page = null;
  });

  it("lists the site's tools, opens a form, runs it and shows a row", async () => {
    tools.openPane();
    await opened().find("carlos-tools-pane .tpane");
    await opened().shows("A website, not carlOS · 2 tools");
    await opened().shows("Check availability");
    await opened().shows("Changes something · asks you first");

    const row = [...document.querySelectorAll("carlos-tools-pane .tool")].find((entry) => entry.textContent?.includes("Check availability"));
    if (!(row instanceof HTMLElement)) throw new Error("Check availability is not in the list");
    row.click();
    await opened().find("carlos-tools-pane .ff lc-input input");
    await opened().shows("Required");
    await opened().shows("Runs on largo.rio.");

    const field = /** @type {HTMLInputElement} */ (await opened().find("carlos-tools-pane .ff lc-input input"));
    field.value = "Tomorrow";
    field.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    await until(() => tools.values.value["date"] === "Tomorrow");

    tools.run = async (_tool, input) => {
      sentInput = input;
      return { status: "completed", output: JSON.stringify({ time: "20:00", table: "Terrace" }), error: "" };
    };
    const solid = /** @type {HTMLElement} */ (await opened().find("carlos-tools-pane .pfoot .solid"));
    solid.click();
    await until(() => tools.answer.value !== null);
    await opened().settle();
    assert.deepEqual(sentInput, { date: "Tomorrow" });

    const answerRow = await opened().find("carlos-tools-pane .rrow");
    assert.match(answerRow.textContent ?? "", /Time/);
    assert.match(answerRow.textContent ?? "", /20:00/);
    await opened().shows("20:00");
  });
});
