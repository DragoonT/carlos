/**
 * @file Carlos's conversation apart from its own turns: its own system prompt, no tools, errors,
 * abort and close.
 */
import assert from "node:assert/strict";
import { t } from "@lightstart/i18n";
import test from "node:test";
import { Carlos } from "../src/controllers/carlos.js";

/** @import { Model, PairedHostModelOptions } from "@carlos/ai" */

const config = { url: "http://127.0.0.1:8765", token: "test-token", agent: /** @type {"claude"} */ ("claude") };

const pairing = {
  id: "c-test",
  url: "http://192.168.15.57:8765",
  hostKey: "aG9zdA==",
  hostName: "Studio",
  phoneId: "phone-1",
  pairedAt: "2026-12-10T12:00:00.000Z",
};

test("asks with its own system prompt and no tools", async () => {
  /** @type {Record<string, unknown>[]} */
  const configs = [];
  let gotText = "";
  let gotTools = -1;
  const carlos = new Carlos({
    config,
    pairing: async () => null,
    makeModel: (given) => {
      configs.push(given);
      return {
        answeredBy: "fake",
        async *turn(text, tools) {
          gotText = text;
          gotTools = Array.isArray(tools) ? tools.length : -1;
          yield { type: "text", text: "Hel" };
          yield { type: "text", text: "lo" };
          yield { type: "done" };
        },
      };
    },
  });
  const conversation = await carlos.converse("Translate.");
  assert.equal(configs[0]?.system, "Translate.");
  assert.equal(await conversation.ask("oi"), "Hello");
  assert.equal(gotText, "oi");
  assert.equal(gotTools, 0);
});

test("rejects with the model's error", async () => {
  const carlos = new Carlos({
    config,
    pairing: async () => null,
    makeModel: () => ({
      answeredBy: "fake",
      async *turn() {
        yield { type: "error", message: "The AI host could not be reached: x" };
      },
    }),
  });
  const conversation = await carlos.converse("x");
  await assert.rejects(conversation.ask("oi"), (error) => error instanceof Error && error.message === "The AI host could not be reached: x");
});

test("says so when nothing is set up", async () => {
  const carlos = new Carlos({
    config: { ...config, token: "" },
    pairing: async () => null,
  });
  await assert.rejects(carlos.converse("x"), (error) => error instanceof Error && error.message === t("carlos.notSetUp"));
  assert.equal(await carlos.canAnswer(), false);
});

test("can answer with a host token or a pairing", async () => {
  const withToken = new Carlos({ config, pairing: async () => null });
  assert.equal(await withToken.canAnswer(), true);

  /** @type {PairedHostModelOptions[]} */
  const built = [];
  const withPairing = new Carlos({
    config: { ...config, token: "" },
    pairing: async () => pairing,
    phoneKey: async () => /** @type {import("@carlos/pair").KeyPair} */ ({ publicKey: {}, privateKey: {} }),
    makePairedModel: (given) => {
      built.push(given);
      return /** @type {Model} */ ({
        answeredBy: "paired",
        async *turn() {
          yield { type: "done" };
        },
      });
    },
  });
  assert.equal(await withPairing.canAnswer(), true);
});

test("closes the model", async () => {
  let closed = 0;
  const carlos = new Carlos({
    config,
    pairing: async () => null,
    makeModel: () => ({
      answeredBy: "fake",
      async *turn() {
        yield { type: "done" };
      },
      async close() {
        closed += 1;
      },
    }),
  });
  const conversation = await carlos.converse("x");
  await conversation.close();
  assert.equal(closed, 1);
});

test("rejects when aborted", async () => {
  const carlos = new Carlos({
    config,
    pairing: async () => null,
    makeModel: () => ({
      answeredBy: "fake",
      async *turn(_text, _tools, _runTool, context) {
        if (context?.signal?.aborted === true) return;
        yield { type: "text", text: "late" };
        yield { type: "done" };
      },
    }),
  });
  const conversation = await carlos.converse("x");
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(conversation.ask("oi", { signal: controller.signal }), (error) => error instanceof Error && error.name === "AbortError");
});

test("leaves Carlos's own model alone", async () => {
  /** @type {Record<string, unknown>[]} */
  const configs = [];
  const carlos = new Carlos({
    config,
    pairing: async () => null,
    makeModel: (given) => {
      configs.push(given);
      return {
        answeredBy: "fake",
        async *turn() {
          yield { type: "done" };
        },
      };
    },
  });
  await carlos.converse("x");
  await carlos._buildModel(config, null);
  assert.equal(configs[0]?.system, "x");
  assert.equal(Object.hasOwn(configs[1] ?? {}, "system"), false);
});
