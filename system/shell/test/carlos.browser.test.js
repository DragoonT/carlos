import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import carlos from "../src/controllers/carlos.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/** @returns {Awaited<ReturnType<typeof openPage>>} */
const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

describe("Carlos's face on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
  });

  after(async () => {
    await page?.stop();
    page = null;
  });

  it("asks with a typed request and shows the answer's headline", async () => {
    carlos.use({
      model: {
        answeredBy: "Test",
        async *turn() {
          yield { type: "text", text: "Brightness is 40 percent." };
          yield { type: "done" };
        },
      },
      env: {
        async act() {
          return null;
        },
        async contacts() {
          return [];
        },
        async apps() {
          return [];
        },
        async openApp() {},
        async readings() {
          return {};
        },
      },
      config: { url: "http://127.0.0.1:8765", token: "test", agent: "claude" },
      textDefault: true,
    });
    carlos.startListening();
    await carlos.stopListening();
    const input = /** @type {HTMLInputElement} */ (await opened().find("carlos-face input.face-input"));
    input.value = "set the brightness to 40 percent";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await opened().shows("Brightness is 40 percent.", { timeout: 5000 });
    const headline = await opened().find("carlos-face .face-hi");
    assert.equal(headline.textContent?.trim(), "Brightness is 40 percent.");
  });

  it("names a frame tool and who offers it, and offers Allow instead of Send", async () => {
    /** @type {import("@carlos/ai").Environment} */
    const env = {
      async act() {
        return null;
      },
      async contacts() {
        return [];
      },
      async apps() {
        return [];
      },
      async openApp() {},
      async readings() {
        return {};
      },
    };
    const speech = { sayAnswer: () => undefined, stop: () => undefined };
    const until = async (/** @type {() => boolean} */ done) => {
      const end = Date.now() + 3000;
      while (!done()) {
        if (Date.now() >= end) throw new Error("the controller did not get there in time");
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    };
    /** @param {import("@carlos/ai").Tool} tool @param {unknown} input @param {string} headline @param {string} from @param {string} button */
    const check = async (tool, input, headline, from, button) => {
      carlos.use({
        model: {
          answeredBy: "Test",
          async *turn(_text, _tools, runTool) {
            await runTool(tool.name, input);
            yield { type: "done" };
          },
        },
        tools: async () => [tool],
        env,
        speech,
        locked: () => false,
        config: { url: "http://127.0.0.1:8765", token: "test", agent: "claude" },
      });
      const turn = carlos.ask("do it");
      await until(() => carlos.phase.value === "confirm");
      await opened().shows(headline, { timeout: 5000 });
      const shown = await opened().find("carlos-face .face-hi");
      assert.equal(shown.textContent?.trim(), headline);
      const lines = await opened().find("carlos-face .face-lines");
      if (from.length > 0) assert.match(lines.textContent ?? "", new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      else assert.doesNotMatch(lines.textContent ?? "", /From /);
      const commit = await opened().find("carlos-face .face-act.commit");
      assert.equal(commit.textContent?.trim(), button);
      carlos.confirm(false);
      await turn;
    };
    /** @param {string} name @param {string} title @param {import("@carlos/ai").ToolSource} source @returns {import("@carlos/ai").Tool} */
    const frameTool = (name, title, source) => ({
      name,
      description: title,
      inputSchema: { type: "object", properties: {} },
      risk: "confirm",
      personal: true,
      source,
      async run() {
        return { text: "done" };
      },
    });
    await check(frameTool("phone__place_call", "Place a call", { kind: "app", id: "phone", origin: "http://phone.apps.localhost:8471/", trusted: true, title: "Place a call" }), {}, "Place a call?", "From Phone", "Allow");
    await check(frameTool("bank__pay", "Pay a bill", { kind: "app", id: "bank", origin: "http://bank.apps.localhost/", trusted: false, title: "Pay a bill" }), {}, "Pay a bill?", "From bank.apps.localhost, not carlOS", "Allow");
    await check(frameTool("example_com__book_table", "Book a table", { kind: "site", id: "", origin: "https://example.com/", trusted: false, title: "Book a table" }), {}, "Book a table?", "From example.com, not carlOS", "Allow");
    await check({ name: "send_message", description: "Send a message", inputSchema: { type: "object", properties: { name: { type: "string" }, text: { type: "string" } } }, risk: "confirm", personal: true, async run() { return { text: "sent" }; } }, { name: "Ana Souza", text: "I'm running late" }, "Text Ana Souza?", "", "Send");
  });
});
