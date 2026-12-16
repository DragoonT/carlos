/**
 * @file Carlos's tools for a turn: his own first, then the frames' WebMCP tools as the backend lists
 * them, carlOS's own apps trusted, and his own alone when the backend cannot be asked.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { TOOLS } from "@carlos/ai";
import { turnTools } from "../src/lib/carlos-frame-tools.js";

/** @import { WebMcpTool } from "../../backend/contract.ts" */

/** @param {Partial<WebMcpTool>} fields @returns {WebMcpTool} */
const listed = (fields) => ({
  frame: "s1/f1",
  tag: null,
  owner: { kind: "app", id: "people", origin: "http://people.apps.localhost:8471" },
  name: "add_contact",
  title: "add_contact",
  description: "Add a contact",
  inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
  outputSchema: null,
  annotations: { readOnly: false, consequential: false, untrustedContent: false },
  ...fields,
});

test("Carlos's own tools come first, then the frames', the apps the person installed trusted", async () => {
  /** @type {{ frame: string, name: string, input: string }[]} */
  const calls = [];
  const tools = await turnTools({
    call: {
      webmcpTools: async () => [
        listed({}),
        listed({ owner: { kind: "site", id: "", origin: "https://shop.example" }, name: "checkout", frame: "s2/f1" }),
        listed({ owner: { kind: "app", id: "stranger", origin: "http://stranger.apps.localhost:8471" }, name: "wipe", frame: "s3/f1" }),
      ],
      webmcpCall: async (frame, name, input) => {
        calls.push({ frame, name, input });
        return { status: "completed", output: "\"ok\"", error: "" };
      },
    },
    isInstalledApp: (id) => id === "people",
  })();
  assert.deepEqual(tools.slice(0, TOOLS.length).map((tool) => tool.name), TOOLS.map((tool) => tool.name));
  const people = tools.find((tool) => tool.name === "people__add_contact");
  const shop = tools.find((tool) => tool.name === "shop_example__checkout");
  assert.equal(people?.risk, "none", "an installed app is trusted");
  assert.equal(shop?.risk, "confirm", "a site asks before anything but a read-only tool");
  assert.equal(tools.find((tool) => tool.name === "stranger__wipe")?.risk, "confirm", "so does an app frame that is not installed");
  assert.equal(people?.personal, true);
  const outcome = await people?.run(/** @type {never} */ ({}), { name: "Ana" });
  assert.equal(outcome?.isError, undefined);
  assert.deepEqual(calls, [{ frame: "s1/f1", name: "add_contact", input: "{\"name\":\"Ana\"}" }]);
});

test("Carlos keeps his own tools when the backend cannot be asked", async () => {
  const tools = await turnTools({
    call: {
      webmcpTools: async () => {
        throw new Error("no backend");
      },
      webmcpCall: async () => ({ status: "gone", output: "", error: "" }),
    },
    isInstalledApp: () => false,
  })();
  assert.deepEqual(tools.map((tool) => tool.name), TOOLS.map((tool) => tool.name));
});

test("the front frame's tools come first and the others stay", async () => {
  const tools = await turnTools({
    call: {
      webmcpTools: async () => [
        listed({ tag: "back", name: "one", frame: "s1/f1", owner: { kind: "site", id: "", origin: "https://one.example" } }),
        listed({ tag: "front", name: "two", frame: "s2/f1", owner: { kind: "site", id: "", origin: "https://two.example" } }),
        listed({ tag: null, name: "three", frame: "s3/f1", owner: { kind: "site", id: "", origin: "https://three.example" } }),
      ],
      webmcpCall: async () => ({ status: "completed", output: "\"ok\"", error: "" }),
    },
    isInstalledApp: () => false,
    frontTag: () => "front",
  })();
  const frameNames = tools.slice(TOOLS.length).map((tool) => tool.name);
  assert.deepEqual(frameNames, ["two_example__two", "one_example__one", "three_example__three"]);
});

test("a site's choice for Carlos: never leaves its tools out, ask makes them ask, apps are not affected", async () => {
  /** @type {import("@carlos/ai").WebMcpOwner} */
  const shop = { kind: "site", id: "", origin: "https://shop.example" };
  /** @type {import("../src/lib/carlos-frame-tools.js").FrameToolCalls} */
  const call = {
    webmcpTools: async () => [
      listed({ owner: shop, name: "price", frame: "s2/f1", annotations: { readOnly: true, consequential: false, untrustedContent: false } }),
      listed({ owner: { kind: "site", id: "", origin: "https://news.example" }, name: "headlines", frame: "s3/f1", annotations: { readOnly: true, consequential: false, untrustedContent: false } }),
      listed({}),
    ],
    webmcpCall: async () => ({ status: /** @type {const} */ ("completed"), output: "\"ok\"", error: "" }),
  };
  const tools = await turnTools({
    call,
    isInstalledApp: (id) => id === "people",
    siteChoice: (origin) => (origin === "https://shop.example" ? "ask" : origin === "https://news.example" ? "never" : "read"),
  })();
  assert.equal(tools.find((tool) => tool.name === "shop_example__price")?.risk, "confirm");
  assert.equal(tools.some((tool) => tool.name.startsWith("news_example")), false);
  assert.equal(tools.find((tool) => tool.name === "people__add_contact")?.risk, "none");
});


test("a private tab's tools are left out of Carlos's list", async () => {
  const tools = await turnTools({
    call: {
      webmcpTools: async () => [
        listed({ tag: "private-tag", name: "secret", frame: "s1/f1", owner: { kind: "site", id: "", origin: "https://secret.example" } }),
        listed({ tag: "public-tag", name: "open", frame: "s2/f1", owner: { kind: "site", id: "", origin: "https://open.example" } }),
      ],
      webmcpCall: async () => ({ status: "completed", output: "\"ok\"", error: "" }),
    },
    isInstalledApp: () => false,
    privateTags: () => new Set(["private-tag"]),
  })();
  const frameNames = tools.slice(TOOLS.length).map((tool) => tool.name);
  assert.deepEqual(frameNames, ["open_example__open"]);
});
