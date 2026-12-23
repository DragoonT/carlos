import assert from "node:assert/strict";
import { TOOLS } from "@carlos/ai";
import test from "node:test";
import { contactMatches, createEnvironment, phoneDigits, waitForAppTools } from "../src/lib/carlos-env.js";
import { Carlos } from "../src/controllers/carlos.js";
import carry from "../src/controllers/carry.js";
import { t } from "@lightstart/i18n";

/** @import { Environment, Model, Tool, ToolOutcome } from "@carlos/ai" */

/**
 * @param {() => boolean} done
 * @returns {Promise<void>}
 */
const until = async (done) => {
  const end = Date.now() + 3000;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the controller did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
};

/**
 * A fake environment over a small device, remembering what ran.
 * @returns {{ env: Environment, calls: { name: string, payload: unknown }[], state: { brightness: number } }}
 */
const fakeEnv = () => {
  const state = { brightness: 60 };
  /** @type {{ name: string, payload: unknown }[]} */
  const calls = [];
  /** @type {Environment} */
  const env = {
    async act(name, payload) {
      calls.push({ name, payload });
      if (name === "device.setBrightness") {
        const level = typeof payload === "object" && payload !== null ? Number(Reflect.get(payload, "level")) : 0;
        state.brightness = level;
        return null;
      }
      if (name === "messages.send") return { ok: true, error: "" };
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
      return {
        brightness: { present: true, level: state.brightness },
        volume: { present: true, level: 40, muted: false },
        wifi: { present: true, on: true, connected: true, network: "Home-5G" },
        mobileData: { present: true, on: true, problem: "", carrier: { name: "", code: "" }, apn: { mode: "auto", name: "", username: "", hasPassword: false, ipType: "" } },
        airplane: { present: true, on: false },
        privacy: { blocking: true, hosts: 0 },
        battery: { present: true, level: 82, charging: "no" },
      };
    },
  };
  return { env, calls, state };
};

/**
 * A scripted model that runs each call through the loop.
 * @param {{ name: string, input: unknown }[]} calls
 * @returns {Model}
 */
const scripted = (calls) => ({
  answeredBy: "Test",
  async *turn(_text, _tools, runTool) {
    for (const call of calls) {
      /** @type {ToolOutcome} */
      const outcome = await runTool(call.name, call.input);
      yield { type: "text", text: outcome.text };
    }
    yield { type: "done" };
  },
});

/** @param {Environment} env @param {Model} model @returns {ConstructorParameters<typeof Carlos>[0]} */
const config = (env, model) => ({
  model,
  env,
  tools: async () => TOOLS,
  config: { url: "http://127.0.0.1:8765", token: "test-token", agent: "claude" },
  language: () => "en",
});

test("a number keeps its digits and its leading plus", () => {
  assert.equal(phoneDigits("+55 (11) 5555-0101"), "+551155550101");
  assert.equal(phoneDigits("11 5555 0101"), "1155550101");
  assert.equal(phoneDigits(""), "");
});

test("contacts match by name or number, with their number in digits", () => {
  const rows = [
    { name: "Ana Souza", numbers: [{ number: "+55 11 5555-0101" }] },
    { name: "Bruno Lima", numbers: [{ number: "+55 11 5555-0102" }] },
    { name: "No Number", numbers: [] },
    { name: "Mariana Carvalho", numbers: [{ number: "+55 11 5555-0113" }] },
  ];
  assert.deepEqual(contactMatches(rows, "ana"), [{ name: "Ana Souza", number: "+551155550101" }]);
  assert.deepEqual(contactMatches(rows, "5555-0102"), [{ name: "Bruno Lima", number: "+551155550102" }]);
  assert.deepEqual(contactMatches(rows, "Nobody"), []);
  assert.equal(contactMatches(rows, "").length, 3);
  assert.deepEqual(contactMatches(rows, "mari"), [{ name: "Mariana Carvalho", number: "+551155550113" }], "a name matches from the start of a word");
});

test("the environment asks the shell's pieces", async () => {
  /** @type {string[]} */
  const opened = [];
  const env = createEnvironment({
    act: async () => 42,
    contacts: () => [{ name: "Ana", numbers: [{ number: "123" }] }],
    apps: () => [{ id: "messages", name: "Messages" }],
    openApp: (id) => {
      opened.push(id);
    },
    readings: () => ({ brightness: { level: 40 } }),
  });
  assert.equal(await env.act("anything", null), 42);
  assert.deepEqual(await env.contacts("ana"), [{ name: "Ana", number: "123" }]);
  assert.deepEqual(await env.apps(), [{ id: "messages", name: "Messages" }]);
  await env.openApp("messages");
  assert.deepEqual(opened, ["messages"]);
  assert.deepEqual(await env.readings(), { brightness: { level: 40 } });
});

test("the environment passes an app's actions and waits for its open tools", async () => {
  const actions = [{ name: "find_person", description: "Find a person" }];
  /** @type {string[]} */
  const opened = [];
  let calls = 0;
  const env = createEnvironment({
    act: async () => null,
    contacts: () => [],
    apps: () => [{ id: "people", name: "People", actions }],
    openApp: (id) => {
      opened.push(id);
    },
    webmcpTools: async () => {
      calls += 1;
      return calls < 2
        ? [{ name: "other", owner: { kind: "site", id: "", origin: "https://shop.example" } }]
        : [
            { name: "other", owner: { kind: "site", id: "", origin: "https://shop.example" } },
            { name: "find_person", owner: { kind: "app", id: "people", origin: "http://people.apps.localhost:8471" } },
          ];
    },
    readings: () => ({}),
  });
  assert.deepEqual(await env.apps(), [{ id: "people", name: "People", actions }]);
  await env.openApp("people");
  assert.deepEqual(opened, ["people"]);
  assert.deepEqual(await env.appTools?.("people"), ["find_person"]);
});

test("app tool polling asks again, stops at its deadline and counts a throw as none", async () => {
  let time = 0;
  /** @type {number[]} */
  const waits = [];
  const wait = async (/** @type {number} */ ms) => {
    waits.push(ms);
    time += ms;
  };
  const now = () => time;
  let calls = 0;
  const names = await waitForAppTools(
    async () => {
      calls += 1;
      return calls === 3
        ? [{ name: "find_person", owner: { kind: "app", id: "people" } }]
        : [{ name: "add_person", owner: { kind: "app", id: "phone" } }];
    },
    "people",
    { intervalMs: 150, timeoutMs: 5000, now, wait },
  );
  assert.deepEqual(names, ["find_person"]);
  assert.equal(calls, 3);
  assert.deepEqual(waits, [150, 150]);

  let deadlineTime = 0;
  /** @type {number[]} */
  const deadlineWaits = [];
  const empty = await waitForAppTools(
    async () => {
      throw new Error("no backend");
    },
    "people",
    {
      intervalMs: 150,
      timeoutMs: 5000,
      now: () => deadlineTime,
      wait: async (/** @type {number} */ ms) => {
        deadlineWaits.push(ms);
        deadlineTime += ms;
      },
    },
  );
  assert.deepEqual(empty, []);
  assert.equal(deadlineTime, 5000);
  assert.equal(deadlineWaits.length, 34);
  assert.equal(deadlineWaits.at(-1), 50);
});

test("a turn records the steps, the answer, who answered and the undo", async () => {
  const { env } = fakeEnv();
  const carlos = new Carlos(config(env, scripted([{ name: "set_brightness", input: { level: 40 } }])));
  await carlos.ask("set the brightness to 40 percent");
  assert.equal(carlos.phase.value, "done");
  assert.equal(carlos.heard.value, "set the brightness to 40 percent");
  assert.equal(carlos.steps.value.length, 1);
  assert.equal(carlos.steps.value[0].status, "done");
  assert.deepEqual(carlos.undo.value, { tool: "set_brightness", input: { level: 60 } });
  assert.equal(carlos.answeredBy.value, "Test");
  assert.match(carlos.answer.value, /40/);
});

test("a confirmation runs only after Send, and a decline runs nothing", async () => {
  const accepted = fakeEnv();
  const carlos = new Carlos(config(accepted.env, scripted([{ name: "send_message", input: { to: "+551155550101", text: "I'm running late" } }])));
  const running = carlos.ask("text Ana I'm running late");
  await until(() => carlos.phase.value === "confirm");
  assert.equal(carlos.pending.value?.tool, "send_message");
  assert.equal(accepted.calls.filter((call) => call.name === "messages.send").length, 0);
  carlos.confirm(true);
  await running;
  assert.equal(carlos.phase.value, "done");
  assert.ok(carlos.steps.value.some((step) => step.tool === "send_message" && step.status === "done"));
  assert.equal(accepted.calls.filter((call) => call.name === "messages.send").length, 1);

  const declined = fakeEnv();
  const other = new Carlos(config(declined.env, scripted([{ name: "send_message", input: { to: "+551155550101", text: "I'm running late" } }])));
  const pending = other.ask("text Ana I'm running late");
  await until(() => other.phase.value === "confirm");
  other.confirm(false);
  await pending;
  assert.equal(other.phase.value, "done");
  assert.ok(other.steps.value.some((step) => step.tool === "send_message" && step.status === "declined"));
  assert.equal(declined.calls.filter((call) => call.name === "messages.send").length, 0);
});

test("a frame tool's confirmation keeps its source and says who offers it", async () => {
  const { env } = fakeEnv();
  const source = {
    kind: /** @type {const} */ ("site"),
    id: "",
    origin: "https://example.com/",
    trusted: false,
    title: "Book a table",
  };
  /** @type {Tool} */
  const tool = {
    name: "example_com__book_table",
    description: "Book a table",
    inputSchema: { type: "object", properties: {} },
    risk: "confirm",
    personal: true,
    source,
    async run() {
      return { text: "booked" };
    },
  };
  /** @type {string[]} */
  const said = [];
  const carlos = new Carlos({
    ...config(env, scripted([{ name: tool.name, input: {} }])),
    tools: async () => [tool],
    speech: {
      sayAnswer: (text) => {
        said.push(text);
      },
      stop() {},
    },
  });
  const turn = carlos.ask("book a table");
  await until(() => carlos.phase.value === "confirm");
  assert.deepEqual(carlos.pending.value?.source, source);
  assert.deepEqual(said, ["Book a table? From example.com, not carlOS"]);
  carlos.confirm(false);
  await turn;
});

test("undo puts the last change back", async () => {
  const { env, calls } = fakeEnv();
  const carlos = new Carlos(config(env, scripted([{ name: "set_brightness", input: { level: 40 } }])));
  await carlos.ask("dim the screen");
  assert.equal(carlos.undo.value?.tool, "set_brightness");
  await carlos.undoLast();
  assert.equal(carlos.phase.value, "done");
  assert.equal(carlos.undo.value, null);
  assert.ok(calls.some((call) => call.name === "device.setBrightness" && Reflect.get(/** @type {object} */ (call.payload), "level") === 60));
});

test("a hold listens, and letting go without a voice offers the field", async () => {
  const { env } = fakeEnv();
  const carlos = new Carlos(config(env, scripted([])));
  carlos.startListening();
  assert.equal(carlos.phase.value, "listening");
  carlos.cancel();
  assert.equal(carlos.phase.value, "cancelled");

  const typed = new Carlos({ ...config(env, scripted([])), textDefault: true });
  typed.startListening();
  await typed.stopListening();
  assert.equal(typed.phase.value, "idle");
  assert.equal(typed.typed.value, true);
});

test("no token says the computer is not set up", async () => {
  const { env } = fakeEnv();
  const carlos = new Carlos({ model: scripted([]), env, config: { url: "http://127.0.0.1:8765", token: "", agent: "claude" }, language: () => "en" });
  await carlos.ask("what is the battery");
  assert.equal(carlos.phase.value, "error");
  assert.ok(carlos.error.value.length > 0);
});

test("a host that cannot be reached leaves the face on the error, not on Done", async () => {
  const { env } = fakeEnv();
  /** @type {Model} */
  const unreachable = {
    answeredBy: "Test",
    async *turn() {
      yield { type: "error", message: "The AI host could not be reached." };
    },
  };
  const carlos = new Carlos(config(env, unreachable));
  await carlos.ask("set the brightness to 40 percent");
  assert.equal(carlos.phase.value, "error");
  assert.equal(carlos.unreachable.value, true);
  assert.equal(carlos.error.value, t("carlos.unreachable"));
});

test("a message waiting for Send names the contact the phone found", async () => {
  const { env } = fakeEnv();
  const named = { ...env, contacts: async () => [{ name: "Ana Souza", number: "+551155550101" }] };
  const carlos = new Carlos(config(named, scripted([{ name: "send_message", input: { to: "+551155550101", text: "I'm running late" } }])));
  const turn = carlos.ask("text Ana I'm running late");
  for (let i = 0; i < 50 && carlos.pending.value === null; i += 1) await new Promise((resolve) => setTimeout(resolve, 10));
  assert.equal(carlos.phase.value, "confirm");
  const input = carlos.pending.value?.input;
  assert.equal(typeof input === "object" && input !== null && "name" in input ? input.name : null, "Ana Souza");
  carlos.confirm(false);
  await turn;
});

test("the answer's streamed pieces are joined as they came", async () => {
  const { env } = fakeEnv();
  /** @type {Model} */
  const pieces = {
    answeredBy: "Test",
    async *turn() {
      yield { type: "text", text: "I tex" };
      yield { type: "text", text: "ted Ana." };
      yield { type: "done" };
    },
  };
  const carlos = new Carlos(config(env, pieces));
  await carlos.ask("text Ana");
  assert.equal(carlos.answer.value, "I texted Ana.");
});

/**
 * @param {{ name: string, input: unknown }[][]} turns
 * @returns {{ model: Model, texts: string[] }}
 */
const planned = (turns) => {
  /** @type {string[]} */
  const texts = [];
  /** @type {Model} */
  const model = {
    answeredBy: "Test",
    async *turn(text, _tools, runTool) {
      texts.push(text);
      const calls = turns.shift() ?? [];
      for (const call of calls) {
        const outcome = await runTool(call.name, call.input);
        yield { type: "text", text: outcome.text };
      }
      yield { type: "done" };
    },
  };
  return { model, texts };
};

/** @param {unknown} value @param {string} key @returns {number} */
const numberIn = (value, key) => {
  if (typeof value !== "object" || value === null) return 0;
  const entry = Reflect.get(value, key);
  return typeof entry === "number" ? entry : 0;
};

test("Stop aborts the turn at once, runs no tool after it, and offers the same words again", async () => {
  const { env } = fakeEnv();
  /** @type {number[]} */
  const ran = [];
  let release = () => {};
  const gate = new Promise((resolve) => {
    release = () => resolve(undefined);
  });
  /** @type {Tool} */
  const spy = {
    name: "spy",
    description: "A test tool.",
    inputSchema: { type: "object", properties: { n: { type: "number" } } },
    risk: "none",
    personal: false,
    async run(_env, input) {
      const n = numberIn(input, "n");
      ran.push(n);
      if (n === 1) await gate;
      return { text: `spy ${n}` };
    },
  };
  /** @type {string[]} */
  const texts = [];
  /** @type {Model} */
  const model = {
    answeredBy: "Test",
    async *turn(text, _tools, runTool) {
      texts.push(text);
      if (texts.length > 1) return;
      await runTool("spy", { n: 1 });
      await gate;
      await runTool("spy", { n: 2 });
      yield { type: "text", text: "finished" };
      yield { type: "done" };
    },
  };
  const carlos = new Carlos({ ...config(env, model), tools: async () => [spy] });
  const turn = carlos.ask("do two things");
  await until(() => ran.length === 1);
  carlos.cancel();
  release();
  await turn;
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(carlos.phase.value, "stopped");
  assert.deepEqual(ran, [1], "no tool ran after Stop");
  assert.equal(carlos.heard.value, "do two things");
  assert.equal(carlos.records.value.length, 0);
  assert.ok(carlos.steps.value.some((step) => step.tool === "spy" && (step.status === "running" || step.status === "stopped")));
  await carlos.startAgain();
  assert.equal(texts[1], "do two things");
});

test("Pause waits for the step under way, takes a note, and Continue runs with it", async () => {
  const { env } = fakeEnv();
  let start = () => {};
  let release = () => {};
  const started = new Promise((resolve) => {
    start = () => resolve(undefined);
  });
  const gate = new Promise((resolve) => {
    release = () => resolve(undefined);
  });
  /** @type {string[]} */
  const seen = [];
  /** @type {Tool} */
  const spy = {
    name: "spy",
    description: "A test tool.",
    inputSchema: { type: "object", properties: { n: { type: "number" } } },
    risk: "none",
    personal: false,
    async run(_env, input) {
      const n = numberIn(input, "n");
      if (n === 1) {
        start();
        await gate;
      }
      return { text: `spy ${n}` };
    },
  };
  /** @type {Model} */
  const model = {
    answeredBy: "Test",
    async *turn(_text, _tools, runTool) {
      seen.push((await runTool("spy", { n: 1 })).text);
      seen.push((await runTool("spy", { n: 2 })).text);
      yield { type: "text", text: "all done" };
      yield { type: "done" };
    },
  };
  const carlos = new Carlos({ ...config(env, model), tools: async () => [spy] });
  const turn = carlos.ask("do it");
  await started;
  carlos.pause();
  release();
  await until(() => carlos.paused.value);
  assert.equal(carlos.phase.value, "working");
  carlos.tell("only the terrace");
  await turn;
  assert.equal(carlos.phase.value, "done");
  assert.match(seen[1], /only the terrace/);
  assert.equal(carlos.note.value, "only the terrace");
  carlos.dismiss();
});

test("Take over pauses, and Continue sends the model the note about what the person changed", async () => {
  const { env } = fakeEnv();
  let start = () => {};
  let release = () => {};
  const started = new Promise((resolve) => {
    start = () => resolve(undefined);
  });
  const gate = new Promise((resolve) => {
    release = () => resolve(undefined);
  });
  /** @type {string[]} */
  const seen = [];
  /** @type {Tool} */
  const spy = {
    name: "spy",
    description: "A test tool.",
    inputSchema: { type: "object", properties: { n: { type: "number" } } },
    risk: "none",
    personal: false,
    async run(_env, input) {
      const n = numberIn(input, "n");
      if (n === 1) {
        start();
        await gate;
      }
      return { text: `spy ${n}` };
    },
  };
  /** @type {Model} */
  const model = {
    answeredBy: "Test",
    async *turn(_text, _tools, runTool) {
      seen.push((await runTool("spy", { n: 1 })).text);
      seen.push((await runTool("spy", { n: 2 })).text);
      yield { type: "done" };
    },
  };
  const carlos = new Carlos({ ...config(env, model), tools: async () => [spy] });
  carlos.where.value = "largo.rio";
  const turn = carlos.ask("book a table");
  await started;
  carlos.takeOver();
  release();
  await until(() => carlos.paused.value);
  assert.equal(carlos.over.value, true);
  carlos.continueTurn();
  await turn;
  assert.equal(carlos.over.value, false);
  assert.match(seen[1], /The person changed things in largo\.rio while you waited; look again before going on\./);
});

test("Done keeps every step, and Undo all undoes them newest first and names those it cannot", async () => {
  const { env, calls } = fakeEnv();
  const carlos = new Carlos(config(env, scripted([{ name: "set_brightness", input: { level: 40 } }, { name: "set_volume", input: { level: 20 } }])));
  await carlos.ask("dim and quiet");
  assert.equal(carlos.phase.value, "done");
  assert.deepEqual(carlos.records.value.map((step) => step.tool), ["set_brightness", "set_volume"]);
  calls.length = 0;
  await carlos.undoAll();
  assert.deepEqual(
    calls.map((call) => ({ name: call.name, level: typeof call.payload === "object" && call.payload !== null && "level" in call.payload ? call.payload.level : null })),
    [
      { name: "device.setVolume", level: 40 },
      { name: "device.setBrightness", level: 60 },
    ],
  );
  assert.equal(carlos.couldNot.value.length, 0);
  assert.equal(carlos.answer.value, t("carlos.undone"));
});

test("Undo all names a frame tool that has no undo", async () => {
  const { env } = fakeEnv();
  const source = { kind: /** @type {const} */ ("site"), id: "", origin: "https://largo.rio/", trusted: false, title: "Book a table" };
  /** @type {Tool} */
  const book = {
    name: "largo__book_table",
    description: "Book a table",
    inputSchema: { type: "object", properties: {} },
    risk: "confirm",
    personal: true,
    source,
    async run() {
      return { text: "booked" };
    },
  };
  /** @type {Tool} */
  const bright = TOOLS.find((tool) => tool.name === "set_brightness") ?? TOOLS[0];
  const carlos = new Carlos({ ...config(env, scripted([{ name: "set_brightness", input: { level: 40 } }, { name: "largo__book_table", input: {} }])), tools: async () => [bright, book] });
  const turn = carlos.ask("dim and book");
  await until(() => carlos.phase.value === "confirm");
  carlos.confirm(true);
  await turn;
  await carlos.undoAll();
  assert.deepEqual(carlos.couldNot.value.map((step) => step.tool), ["largo__book_table"]);
  assert.equal(carlos.answer.value, t("carlos.partlyUndone"), "it says the undo was partial");
});

test("Undo all does not say Undone when no step could be undone", async () => {
  const { env } = fakeEnv();
  const source = { kind: /** @type {const} */ ("app"), id: "video", origin: "http://video.apps.localhost:8471", trusted: false, title: "Cut words" };
  /** @type {Tool} */
  const cut = {
    name: "video__cut_words",
    description: "Cut words",
    inputSchema: { type: "object", properties: {} },
    risk: "confirm",
    personal: true,
    source,
    async run() {
      return { text: "cut" };
    },
  };
  const carlos = new Carlos({ ...config(env, scripted([{ name: "video__cut_words", input: {} }])), tools: async () => [cut] });
  const turn = carlos.ask("cut the ums");
  await until(() => carlos.phase.value === "confirm");
  carlos.confirm(true);
  await turn;
  await carlos.undoAll();
  assert.deepEqual(carlos.couldNot.value.map((step) => step.tool), ["video__cut_words"]);
  assert.equal(carlos.answer.value, t("carlos.nothingUndone"));
});

test("Correcting what the person said undoes the turn and runs a new turn from their words", async () => {
  const { env, calls } = fakeEnv();
  const { model, texts } = planned([
    [{ name: "set_brightness", input: { level: 40 } }, { name: "set_volume", input: { level: 20 } }],
    [],
  ]);
  const carlos = new Carlos(config(env, model));
  await carlos.ask("dim and quiet");
  calls.length = 0;
  await carlos.submitEdit("heard", "set the brightness to 30 percent");
  assert.deepEqual(texts, ["dim and quiet", "set the brightness to 30 percent"]);
  assert.equal(carlos.heard.value, "set the brightness to 30 percent");
  assert.ok(carlos.yours.value.includes("heard"));
  assert.deepEqual(calls.map((call) => call.name), ["device.setVolume", "device.setBrightness"]);
  assert.equal(carlos.phase.value, "done");
});

test("Correcting a step undoes only the later steps and goes on from the corrected line", async () => {
  const { env, calls } = fakeEnv();
  const { model, texts } = planned([
    [{ name: "set_brightness", input: { level: 40 } }, { name: "set_volume", input: { level: 20 } }],
    [],
  ]);
  const carlos = new Carlos(config(env, model));
  await carlos.ask("dim then quiet");
  calls.length = 0;
  await carlos.submitEdit("step:0", "brightness 50 percent");
  assert.equal(texts.length, 2);
  assert.match(texts[1] ?? "", /The person asked: "dim then quiet"/);
  assert.match(texts[1] ?? "", /brightness 50 percent/);
  assert.match(texts[1] ?? "", /go on from/);
  assert.equal(carlos.heard.value, "dim then quiet");
  assert.deepEqual(calls.map((call) => call.name), ["device.setVolume"]);
  assert.deepEqual(carlos.marked.value, [{ tool: "set_brightness", text: "brightness 50 percent" }]);
});

test("a frame tool's run is recorded in the tools pane's log as Carlos's", async () => {
  const { env } = fakeEnv();
  const source = { kind: /** @type {const} */ ("site"), id: "", origin: "https://largo.rio/", trusted: false, title: "Check availability" };
  /** @type {Tool} */
  const check = {
    name: "largo__check",
    description: "Check availability",
    inputSchema: { type: "object", properties: {} },
    risk: "none",
    personal: true,
    source,
    async run() {
      return { text: "3 free tables" };
    },
  };
  const { default: tools } = await import("../src/controllers/tools.js");
  const pane = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (tools));
  const before = pane["record"];
  /** @type {unknown[]} */
  const recorded = [];
  pane["record"] = (/** @type {unknown} */ entry) => {
    recorded.push(entry);
  };
  try {
    const carlos = new Carlos({ ...config(env, scripted([{ name: "largo__check", input: {} }])), tools: async () => [check] });
    await carlos.ask("check largo");
  } finally {
    if (before === undefined) delete pane["record"];
    else pane["record"] = before;
  }
  assert.deepEqual(recorded, [
    { owner: { kind: "site", id: "", origin: "https://largo.rio/" }, tool: "largo__check", by: "carlos", summary: "3 free tables" },
  ]);
});

test("a turn running an app's frame tool tells the app Carlos is acting, then stops", async () => {
  const { env } = fakeEnv();
  const source = { kind: /** @type {const} */ ("app"), id: "notes", origin: "https://notes.example/", trusted: false, title: "Add a note" };
  /** @type {Tool} */
  const add = {
    name: "notes__add",
    description: "Add a note",
    inputSchema: { type: "object", properties: {} },
    risk: "none",
    personal: true,
    source,
    async run() {
      return { text: "Note added" };
    },
  };
  const { default: hostApi } = await import("../src/controllers/host-api.js");
  const controller = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (hostApi));
  const before = controller["assistantActing"];
  /** @type {{ app: string, payload: unknown }[]} */
  const told = [];
  controller["assistantActing"] = (/** @type {string} */ app, /** @type {unknown} */ payload) => {
    told.push({ app, payload });
  };
  try {
    const carlos = new Carlos({ ...config(env, scripted([{ name: "notes__add", input: {} }])), tools: async () => [add] });
    await carlos.ask("add a note");
    await until(() => told.length === 2);
  } finally {
    if (before === undefined) delete controller["assistantActing"];
    else controller["assistantActing"] = before;
  }
  assert.equal(told.length, 2);
  assert.equal(told[0]?.app, "notes");
  assert.equal(told[1]?.app, "notes");
  assert.equal(Reflect.get(/** @type {object} */ (told[0]?.payload), "acting"), true);
  assert.equal(Reflect.get(/** @type {object} */ (told[1]?.payload), "acting"), false);
  assert.equal(Reflect.get(/** @type {object} */ (told[0]?.payload), "task"), Reflect.get(/** @type {object} */ (told[1]?.payload), "task"));
});

/** @param {string} text @returns {import("../src/controllers/carry.js").Thing} */
const carried = (text) => {
  const box = { x: 10, y: 20, w: 100, h: 40 };
  return {
    answer: { secret: false, chain: [{ type: "message", declared: true, id: "m1", label: text, text, box }] },
    box,
    where: "frame",
    own: true,
    owner: { kind: "app", id: "messages", name: "Messages" },
  };
};

/**
 * A paired computer's models, each remembering what it was told and whether it was closed.
 * @returns {{ models: { told: string[], closed: boolean }[], options: ConstructorParameters<typeof Carlos>[0] }}
 */
const conversations = () => {
  /** @type {{ told: string[], closed: boolean }[]} */
  const models = [];
  return {
    models,
    options: {
      env: fakeEnv().env,
      tools: async () => TOOLS,
      config: { url: "http://127.0.0.1:8765", token: "test-token", agent: "claude" },
      pairing: async () => null,
      speech: { sayAnswer: () => undefined, stop: () => undefined },
      language: () => "en",
      makeModel: () => {
        const kept = { told: /** @type {string[]} */ ([]), closed: false };
        models.push(kept);
        return {
          answeredBy: "Test",
          async *turn(text) {
            kept.told.push(text);
            yield { type: "text", text: "Okay." };
            yield { type: "done" };
          },
          close: async () => {
            kept.closed = true;
          },
        };
      },
    },
  };
};

test("a turn tells the model what was pointed at, and a second one goes on in the same conversation", async () => {
  const { models, options } = conversations();
  const carlos = new Carlos(options);
  carry.pointed.value = carried("Bring the book");
  await carlos.ask("what is this");
  await carlos.ask("and in Portuguese");
  assert.equal(models.length, 1);
  assert.equal(models[0].told.length, 2);
  assert.match(models[0].told[0], /pointing at a message in Messages, carlOS's own app/);
  assert.match(models[0].told[0], /"Bring the book"$/);
  assert.doesNotMatch(models[0].told[0], /"box"|\bx:/);
  carlos.dismiss();
  assert.equal(models[0].closed, true, "closing the card ends its conversation");
  assert.equal(carry.pointed.value, null, "and lets go of the thing");
});

test("another thing, or a request made again, starts another conversation", async () => {
  const { models, options } = conversations();
  const carlos = new Carlos(options);
  carry.pointed.value = carried("one");
  await carlos.ask("what is this");
  carry.pointed.value = carried("two");
  await carlos.ask("what is this");
  assert.equal(models.length, 2);
  assert.equal(models[0].closed, true);
  await carlos.startAgain();
  assert.equal(models.length, 3);
  carlos.dismiss();
});

test("a hold taken back leaves nothing behind", () => {
  const carlos = new Carlos(conversations().options);
  carry.pointed.value = carried("one");
  carlos.startListening();
  carlos.drop();
  assert.equal(carlos.phase.value, "idle");
  assert.equal(carlos.typed.value, false);
  assert.equal(carry.pointed.value, null);
});

test("a phone that recorded nothing says it cannot hear, and one that did says it can", async () => {
  const carlos = new Carlos(conversations().options);
  const voice = { prepare: async () => undefined, start: async () => undefined, cancel: async () => undefined, transcribe: async () => "" };
  carlos.attachVoice({ ...voice, stop: async () => null });
  carlos.startListening();
  await carlos.stopListening();
  assert.equal(carlos.hears.value, false);
  assert.equal(carlos.typed.value, true);
  carlos.attachVoice({ ...voice, stop: async () => new Blob(["sound"]) });
  carlos.startListening();
  await carlos.stopListening();
  assert.equal(carlos.hears.value, true, "silence is not a phone that cannot hear");
  assert.equal(carlos.typed.value, true);
});
