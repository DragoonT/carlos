/**
 * @file The loop with a scripted model: the events the sheet sees, and the outcomes the model reads.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { runTurn } from "../loop.ts";
import type { TurnEvent } from "../loop.ts";
import { toolsNow } from "../models.ts";
import type { Model, ModelEvent } from "../models.ts";
import { toolNamed } from "../tools.ts";
import type { Environment, Tool } from "../tools.ts";

const fakeEnv = (
  readings: Record<string, unknown> = {},
  answers: Record<string, unknown> = {},
  people: { name: string; number: string }[] = [],
): Environment & { recorded: { action: string; payload: unknown }[]; asked: string[] } => {
  const recorded: { action: string; payload: unknown }[] = [];
  const asked: string[] = [];
  return {
    asked,
    recorded,
    async act(action, payload) {
      recorded.push({ action, payload });
      return answers[action] ?? null;
    },
    async contacts(query) {
      asked.push(query);
      const wanted = query.toLowerCase();
      if (wanted.length === 0) return people;
      return people.filter((person) => person.name.toLowerCase().startsWith(wanted) || person.number === query);
    },
    async apps() {
      return [];
    },
    async openApp() {
      return;
    },
    async readings() {
      return readings;
    },
  };
};

const tool = (name: string): Tool => {
  const found = toolNamed(name);
  assert.ok(found);
  return found;
};

const scripted = (calls: { name: string; input: unknown }[]): { model: Model; seen: { text: string; isError?: boolean }[] } => {
  const seen: { text: string; isError?: boolean }[] = [];
  const model: Model = {
    answeredBy: "the test model",
    async *turn(_text, _tools, runTool): AsyncGenerator<ModelEvent> {
      for (const call of calls) {
        const outcome = await runTool(call.name, call.input);
        seen.push({ text: outcome.text, ...(outcome.isError === undefined ? {} : { isError: outcome.isError }) });
      }
      yield { type: "text", text: "Okay." };
      yield { type: "done" };
    },
  };
  return { model, seen };
};

const collect = async (events: AsyncIterable<TurnEvent>): Promise<TurnEvent[]> => {
  const out: TurnEvent[] = [];
  for await (const event of events) out.push(event);
  return out;
};

const steps = (events: TurnEvent[]): Extract<TurnEvent, { type: "step" }>[] =>
  events.filter((event): event is Extract<TurnEvent, { type: "step" }> => event.type === "step");

describe("the turn loop", () => {
  it("runs a tool and keeps its undo for the sheet", async () => {
    const env = fakeEnv({ brightness: { level: 40 } });
    const { model } = scripted([{ name: "set_brightness", input: { level: 70 } }]);
    const events = await collect(runTurn({ text: "brighter", model, tools: [tool("set_brightness")], env, locked: false, confirm: async () => true }));
    assert.deepEqual(events.map((event) => event.type), ["heard", "step", "step", "text", "done"]);
    assert.equal(events[0]?.type === "heard" ? events[0].text : "", "brighter");
    assert.deepEqual(steps(events).map((step) => step.status), ["running", "done"]);
    assert.equal(steps(events)[1]?.text, "Brightness set to 70%.");
    assert.deepEqual(env.recorded, [{ action: "device.setBrightness", payload: { level: 70 } }]);
    const done = events[events.length - 1];
    assert.equal(done?.type, "done");
    assert.deepEqual(done?.type === "done" ? done.undo : undefined, { tool: "set_brightness", input: { level: 40 } });
  });

  it("asks for a tap, then runs when the person confirms", async () => {
    const env = fakeEnv({}, { "messages.send": { ok: true, error: "" } });
    const { model } = scripted([{ name: "send_message", input: { to: "+5511999999999", text: "late" } }]);
    const asks: string[] = [];
    const events = await collect(runTurn({
      text: "text Ana I'm late",
      model,
      tools: [tool("send_message")],
      env,
      locked: false,
      confirm: async (asked) => {
        asks.push(asked.name);
        return true;
      },
    }));
    assert.deepEqual(events.map((event) => event.type), ["heard", "confirm", "step", "step", "text", "done"]);
    assert.deepEqual(asks, ["send_message"]);
    assert.deepEqual(steps(events).map((step) => step.status), ["running", "done"]);
    assert.equal(env.recorded.length, 1);
  });

  it("answers the model without running when the person declines", async () => {
    const env = fakeEnv();
    const { model, seen } = scripted([{ name: "send_message", input: { to: "+5511999999999", text: "late" } }]);
    const events = await collect(runTurn({ text: "send", model, tools: [tool("send_message")], env, locked: false, confirm: async () => false }));
    assert.deepEqual(events.map((event) => event.type), ["heard", "confirm", "step", "text", "done"]);
    assert.deepEqual(steps(events).map((step) => step.status), ["declined"]);
    assert.equal(seen[0]?.text, "The person did not confirm.");
    assert.equal(seen[0]?.isError, true);
    assert.deepEqual(env.recorded, []);
  });

  it("reads a contact's name into its number before the person is asked", async () => {
    const env = fakeEnv({}, { "messages.send": { ok: true, error: "" } }, [{ name: "Ana Souza", number: "+5511999990001" }]);
    const { model } = scripted([{ name: "send_message", input: { to: "Ana", text: "late" } }]);
    const asked: unknown[] = [];
    const events = await collect(runTurn({ text: "text Ana", model, tools: [tool("send_message")], env, locked: false, confirm: async (_tool, input) => {
      asked.push(input);
      return true;
    } }));
    assert.deepEqual(asked, [{ to: "Ana", text: "late", number: "+5511999990001", name: "Ana Souza" }]);
    const confirm = events.find((event) => event.type === "confirm");
    assert.deepEqual(confirm?.type === "confirm" ? confirm.input : null, asked[0]);
    assert.deepEqual(env.recorded, [{ action: "messages.send", payload: { number: "+5511999990001", text: "late" } }]);
  });

  it("finds a contact whose name was heard as it sounds", async () => {
    const env = fakeEnv({}, { "messages.send": { ok: true, error: "" } }, [{ name: "Ana Souza", number: "+5511999990001" }, { name: "Bruno Lima", number: "+5511999990002" }]);
    const { model } = scripted([{ name: "send_message", input: { to: "Anna", text: "late" } }]);
    const asked: unknown[] = [];
    await collect(runTurn({ text: "text Anna", model, tools: [tool("send_message")], env, locked: false, confirm: async (_tool, input) => {
      asked.push(input);
      return true;
    } }));
    assert.deepEqual(asked, [{ to: "Anna", text: "late", number: "+5511999990001", name: "Ana Souza" }]);
  });

  it("answers no contact when nothing sounds like the name", async () => {
    const env = fakeEnv({}, {}, [{ name: "Ana Souza", number: "+5511999990001" }]);
    const { model, seen } = scripted([{ name: "send_message", input: { to: "Gustavo", text: "late" } }]);
    await collect(runTurn({ text: "text Gustavo", model, tools: [tool("send_message")], env, locked: false, confirm: async () => true }));
    assert.match(seen[0]?.text ?? "", /No contact matches "Gustavo"/);
    assert.deepEqual(env.recorded, []);
  });

  it("asks the model which one when a name matches several contacts, and sends nothing", async () => {
    const env = fakeEnv({}, {}, [{ name: "Ana Souza", number: "+5511999990001" }, { name: "Ana Lima", number: "+5511999990002" }]);
    const { model, seen } = scripted([{ name: "send_message", input: { to: "Ana", text: "late" } }]);
    let confirmed = false;
    const events = await collect(runTurn({ text: "text Ana", model, tools: [tool("send_message")], env, locked: false, confirm: async () => {
      confirmed = true;
      return true;
    } }));
    assert.equal(confirmed, false);
    assert.deepEqual(steps(events).map((step) => step.status), ["failed"]);
    assert.match(seen[0]?.text ?? "", /Ana Souza, Ana Lima/);
    assert.deepEqual(env.recorded, []);
  });

  it("behind the lock refuses before it looks a contact up", async () => {
    const env = fakeEnv({}, {}, [{ name: "Ana Souza", number: "+5511999990001" }]);
    const { model, seen } = scripted([{ name: "send_message", input: { to: "Ana", text: "late" } }]);
    await collect(runTurn({ text: "text Ana", model, tools: [tool("send_message")], env, locked: true, confirm: async () => true }));
    assert.equal(seen[0]?.text, "Unlock to do this.");
    assert.deepEqual(env.asked, [], "no contact was read behind the lock");
  });

  it("refuses a personal tool behind the lock", async () => {
    const env = fakeEnv();
    const { model, seen } = scripted([{ name: "find_contact", input: { name: "Ana" } }]);
    const events = await collect(runTurn({ text: "find Ana", model, tools: [tool("find_contact")], env, locked: true, confirm: async () => true }));
    assert.deepEqual(events.map((event) => event.type), ["heard", "step", "text", "done"]);
    assert.deepEqual(steps(events).map((step) => step.status), ["refused"]);
    assert.equal(seen[0]?.text, "Unlock to do this.");
    assert.equal(seen[0]?.isError, true);
  });

  it("answers an unknown tool as an error the model can read", async () => {
    const env = fakeEnv();
    const { model, seen } = scripted([{ name: "book_a_table", input: {} }]);
    const events = await collect(runTurn({ text: "book", model, tools: [], env, locked: false, confirm: async () => true }));
    assert.deepEqual(events.map((event) => event.type), ["heard", "step", "text", "done"]);
    assert.deepEqual(steps(events).map((step) => step.status), ["failed"]);
    assert.match(seen[0]?.text ?? "", /Unknown tool "book_a_table"/);
  });

  it("answers an invalid input before running the tool", async () => {
    const env = fakeEnv({ brightness: { level: 40 } });
    const { model, seen } = scripted([{ name: "set_brightness", input: { level: 150 } }]);
    const events = await collect(runTurn({ text: "brighter", model, tools: [tool("set_brightness")], env, locked: false, confirm: async () => true }));
    assert.deepEqual(events.map((event) => event.type), ["heard", "step", "text", "done"]);
    assert.deepEqual(steps(events).map((step) => step.status), ["failed"]);
    assert.match(seen[0]?.text ?? "", /Invalid input/);
    assert.deepEqual(env.recorded, []);
  });

  it("stops a model that throws, with an error event and a done", async () => {
    const model: Model = {
      answeredBy: "broken",
      async *turn(): AsyncGenerator<ModelEvent> {
        yield { type: "text", text: "thinking" };
        throw new Error("gone");
      },
    };
    const events = await collect(runTurn({ text: "hi", model, tools: [], env: fakeEnv(), locked: false, confirm: async () => true }));
    assert.deepEqual(events.map((event) => event.type), ["heard", "text", "error", "done"]);
  });
});

describe("a tool list that changes mid-turn", () => {
  const plainTool = (name: string, ran: string[]): Tool => ({
    name,
    description: name,
    inputSchema: { type: "object" },
    risk: "none",
    personal: false,
    async run() {
      ran.push(name);
      return { text: `${name} ran` };
    },
  });

  it("reads the tools again after a call, so a tool a page adds is there for the next step and a removed one is gone", async () => {
    const ran: string[] = [];
    let list: Tool[] = [plainTool("open_cart", ran), plainTool("old_offer", ran)];
    const sawAtEachStep: string[][] = [];
    const answers: string[] = [];
    const model: Model = {
      answeredBy: "the test model",
      async *turn(_text, tools, runTool): AsyncGenerator<ModelEvent> {
        sawAtEachStep.push(toolsNow(tools).map((tool) => tool.name));
        answers.push((await runTool("open_cart", {})).text);
        sawAtEachStep.push(toolsNow(tools).map((tool) => tool.name));
        answers.push((await runTool("checkout", {})).text);
        answers.push((await runTool("old_offer", {})).text);
        yield { type: "done" };
      },
    };
    const tools = (): Tool[] => list;
    const env = fakeEnv();
    const opening = plainTool("open_cart", ran);
    const original = opening.run;
    opening.run = async (environment, input) => {
      const outcome = await original.call(opening, environment, input);
      list = [opening, plainTool("checkout", ran)];
      return outcome;
    };
    list = [opening, plainTool("old_offer", ran)];
    await collect(runTurn({ text: "buy it", model, tools, env, locked: false, confirm: async () => true }));
    assert.deepEqual(sawAtEachStep, [["open_cart", "old_offer", "use_new_tool"], ["open_cart", "checkout", "use_new_tool"]]);
    assert.deepEqual(ran, ["open_cart", "checkout"]);
    assert.match(answers[0] ?? "", /^open_cart ran\n\nNew tools are available now; call them with use_new_tool/);
    assert.match(answers[0] ?? "", /- checkout: checkout Input: \{"type":"object"\}/);
    assert.match(answers[0] ?? "", /No longer available: old_offer\./);
    assert.equal(answers[1], "checkout ran");
    assert.match(answers[2] ?? "", /Unknown tool/);
  });

  it("lets a model that still has the old list call a new tool through use_new_tool, behind the same gate", async () => {
    const ran: string[] = [];
    const send: Tool = { ...plainTool("messages__send_message", ran), risk: "confirm", personal: true };
    let list: Tool[] = [];
    const opening: Tool = {
      ...plainTool("open_app", ran),
      async run() {
        ran.push("open_app");
        list = [opening, send];
        return { text: "Messages is open." };
      },
    };
    list = [opening];
    const asked: string[] = [];
    const { model, seen } = scripted([
      { name: "open_app", input: {} },
      { name: "use_new_tool", input: { name: "messages__send_message", input: { to: "Ana" } } },
    ]);
    const events = await collect(runTurn({
      text: "text Ana",
      model,
      tools: () => list,
      env: fakeEnv(),
      locked: false,
      confirm: async (asking) => {
        asked.push(asking.name);
        return true;
      },
    }));
    assert.deepEqual(ran, ["open_app", "messages__send_message"]);
    assert.deepEqual(asked, ["messages__send_message"]);
    assert.equal(seen[1]?.text, "messages__send_message ran");
    assert.ok(steps(events).some((step) => step.tool === "messages__send_message" && step.status === "done"));

    ran.length = 0;
    list = [opening];
    const locked = scripted([
      { name: "open_app", input: {} },
      { name: "use_new_tool", input: { name: "messages__send_message", input: {} } },
    ]);
    await collect(runTurn({ text: "text Ana", model: locked.model, tools: () => list, env: fakeEnv(), locked: true, confirm: async () => true }));
    assert.deepEqual(ran, ["open_app"]);
    assert.equal(locked.seen[1]?.text, "Unlock to do this.");
  });

  it("answers use_new_tool without a name, or naming itself, as an error", async () => {
    const { model, seen } = scripted([
      { name: "use_new_tool", input: {} },
      { name: "use_new_tool", input: { name: "use_new_tool" } },
    ]);
    await collect(runTurn({ text: "go", model, tools: () => [], env: fakeEnv(), locked: false, confirm: async () => true }));
    assert.deepEqual(seen.map((answer) => answer.isError), [true, true]);
  });

  it("offers use_new_tool only when the list can change", async () => {
    let names: string[] = [];
    const model: Model = {
      answeredBy: "the test model",
      async *turn(_text, tools): AsyncGenerator<ModelEvent> {
        names = toolsNow(tools).map((listed) => listed.name);
        yield { type: "done" };
      },
    };
    await collect(runTurn({ text: "go", model, tools: [plainTool("a", [])], env: fakeEnv(), locked: false, confirm: async () => true }));
    assert.deepEqual(names, ["a"]);
    const fixed = scripted([{ name: "use_new_tool", input: { name: "a" } }]);
    await collect(runTurn({ text: "go", model: fixed.model, tools: [plainTool("a", [])], env: fakeEnv(), locked: false, confirm: async () => true }));
    assert.match(fixed.seen[0]?.text ?? "", /Unknown tool "use_new_tool"/);
  });
});
