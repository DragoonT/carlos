/**
 * @file The tools' schemas and the calls they make on the integrator's environment.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { TOOLS, runTool, schemaProblem, toolNamed, validateInput } from "../tools.ts";
import type { Environment, Tool } from "../tools.ts";

interface FakeEnv extends Environment {
  recorded: { action: string; payload: unknown }[];
  opened: string[];
  asked: string[];
}

const fakeEnv = (options: {
  readings?: Record<string, unknown>;
  contacts?: { name: string; number: string }[];
  apps?: { id: string; name: string }[];
  answers?: Record<string, unknown>;
} = {}): FakeEnv => {
  const recorded: { action: string; payload: unknown }[] = [];
  const opened: string[] = [];
  const asked: string[] = [];
  return {
    recorded,
    opened,
    asked,
    async act(action, payload) {
      recorded.push({ action, payload });
      return options.answers?.[action] ?? null;
    },
    async contacts(query) {
      asked.push(query);
      return options.contacts ?? [{ name: "Ana", number: "+5511999999999" }];
    },
    async apps() {
      return options.apps ?? [{ id: "photos", name: "Photos" }];
    },
    async openApp(id) {
      opened.push(id);
    },
    async readings() {
      return options.readings ?? {};
    },
  };
};

const tool = (name: string): Tool => {
  const found = toolNamed(name);
  assert.ok(found, `the tool ${name} exists`);
  return found;
};

const inputOf = (payload: unknown): Record<string, unknown> =>
  typeof payload === "object" && payload !== null ? (payload as Record<string, unknown>) : {};

describe("Carlos's tools", () => {
  it("has a valid subset schema and a usable name for every tool", () => {
    for (const entry of TOOLS) {
      assert.match(entry.name, /^[a-z0-9_]+$/, `${entry.name} uses only lowercase letters, digits and underscores`);
      assert.equal(schemaProblem(entry.inputSchema), null, `${entry.name}'s schema is valid`);
      assert.ok(entry.risk === "none" || entry.risk === "confirm", `${entry.name}'s risk is known`);
      assert.equal(typeof entry.personal, "boolean");
      assert.equal(entry.inputSchema.type, "object");
    }
    assert.equal(new Set(TOOLS.map((entry) => entry.name)).size, TOOLS.length, "names are unique");
  });

  it("answers an invalid input as an error and never calls the environment", async () => {
    const env = fakeEnv();
    const cases: { name: string; input: unknown }[] = [
      { name: "add_task", input: {} },
      { name: "add_task", input: { text: 7 } },
      { name: "set_brightness", input: { level: "70" } },
      { name: "set_brightness", input: { level: 101 } },
      { name: "set_brightness", input: { level: -1 } },
      { name: "set_muted", input: { muted: "yes" } },
      { name: "send_message", input: { number: "1" } },
    ];
    for (const entry of cases) {
      const outcome = await runTool(tool(entry.name), env, entry.input);
      assert.equal(outcome.isError, true, `${entry.name} rejects ${JSON.stringify(entry.input)}`);
      assert.match(outcome.text, /Invalid input/);
    }
    assert.deepEqual(env.recorded, [], "no action ran");
  });

  it("adds a task from a phrase, without a project when none was named", async () => {
    const env = fakeEnv();
    assert.equal((await runTool(tool("add_task"), env, { text: "call Ana tomorrow" })).isError, undefined);
    assert.deepEqual(env.recorded, [{ action: "tasks.fromText", payload: { text: "call Ana tomorrow", project: null } }]);
    assert.equal(tool("add_task").personal, true);
  });

  it("finds a contact and reads the last messages", async () => {
    const env = fakeEnv({
      contacts: [{ name: "Ana", number: "123" }],
      answers: {
        "messages.read": Array.from({ length: 12 }, (_, index) => ({ mine: index % 2 === 1, text: `message ${index}` })),
      },
    });
    assert.equal((await runTool(tool("find_contact"), env, { name: "Ana" })).text, "Ana: 123");
    assert.deepEqual(env.asked, ["Ana"]);
    const read = await runTool(tool("read_messages"), env, { from: "Ana" });
    const lines = read.text.split("\n");
    assert.equal(lines.length, 10, "the last ten are answered");
    assert.match(lines[0] ?? "", /^Ana: message 2$/);
    assert.deepEqual(env.recorded, [{ action: "messages.read", payload: { number: "123" } }]);
  });

  it("sends a message and reports the modem's refusal", async () => {
    const env = fakeEnv({ answers: { "messages.send": { ok: true, error: "" } } });
    const sent = await runTool(tool("send_message"), env, { to: "Ana", text: "late" });
    assert.equal(sent.isError, undefined);
    assert.deepEqual(env.recorded, [{ action: "messages.send", payload: { number: "+5511999999999", text: "late" } }]);
    assert.equal(tool("send_message").risk, "confirm");
    const refused = await runTool(tool("send_message"), fakeEnv({ answers: { "messages.send": { ok: false, error: "no signal" } } }), { to: "+55 11 99999-9999", text: "late" });
    assert.equal(refused.isError, true);
    assert.match(refused.text, /no signal/);
  });

  it("lists and opens apps only once the phone is unlocked", async () => {
    const env = fakeEnv({ apps: [{ id: "photos", name: "Photos" }, { id: "music", name: "Music" }] });
    const listed = await runTool(tool("list_apps"), env, {});
    assert.equal(listed.text, "Photos (photos)\nMusic (music)");
    await runTool(tool("open_app"), env, { id: "music" });
    assert.deepEqual(env.opened, ["music"]);
    assert.equal(tool("list_apps").personal, true);
    assert.equal(tool("open_app").personal, true);
  });

  it("summarises the device's readings", async () => {
    const env = fakeEnv({
      readings: {
        battery: { level: 82, charging: "yes" },
        wifi: { on: true, connected: true },
        volume: { level: 40, muted: false },
        brightness: { level: 70 },
      },
    });
    const status = await runTool(tool("device_status"), env, {});
    assert.match(status.text, /Battery 82%, charging/);
    assert.match(status.text, /Wi-Fi on and connected/);
    assert.match(status.text, /volume 40%/);
    assert.match(status.text, /brightness 70%/);
  });

  // The radios and blocking wait for the PIN: turning them off is how a stranger hides a phone.
  const LOCKED_AWAY = ["set_wifi", "set_mobile_data", "set_airplane", "set_blocking"];
  it("changes the device and answers how to undo each change", async () => {
    const cases: {
      tool: string;
      input: unknown;
      readings: Record<string, unknown>;
      action: string;
      payload: unknown;
      undo: { tool: string; input: unknown };
    }[] = [
      { tool: "set_brightness", input: { level: 70 }, readings: { brightness: { level: 30 } }, action: "device.setBrightness", payload: { level: 70 }, undo: { tool: "set_brightness", input: { level: 30 } } },
      { tool: "set_volume", input: { level: 20 }, readings: { volume: { level: 55 } }, action: "device.setVolume", payload: { level: 20 }, undo: { tool: "set_volume", input: { level: 55 } } },
      { tool: "set_muted", input: { muted: true }, readings: { volume: { muted: false } }, action: "device.setMuted", payload: { muted: true }, undo: { tool: "set_muted", input: { muted: false } } },
      { tool: "set_wifi", input: { on: false }, readings: { wifi: { on: true } }, action: "device.setWifi", payload: { on: false }, undo: { tool: "set_wifi", input: { on: true } } },
      { tool: "set_mobile_data", input: { on: true }, readings: { mobileData: { on: false } }, action: "device.setMobileData", payload: { on: true }, undo: { tool: "set_mobile_data", input: { on: false } } },
      { tool: "set_airplane", input: { on: true }, readings: { airplane: { on: false } }, action: "device.setAirplane", payload: { on: true }, undo: { tool: "set_airplane", input: { on: false } } },
      { tool: "set_blocking", input: { on: false }, readings: { privacy: { blocking: true } }, action: "device.setBlocking", payload: { on: false }, undo: { tool: "set_blocking", input: { on: true } } },
    ];
    for (const entry of cases) {
      const env = fakeEnv({ readings: entry.readings });
      const outcome = await runTool(tool(entry.tool), env, entry.input);
      assert.equal(outcome.isError, undefined, entry.tool);
      assert.equal(env.recorded.length, 1);
      assert.equal(env.recorded[0]?.action, entry.action);
      assert.deepEqual(inputOf(env.recorded[0]?.payload), entry.payload);
      assert.deepEqual(outcome.undo, entry.undo);
      assert.equal(tool(entry.tool).personal, LOCKED_AWAY.includes(entry.tool));
    }
  });
});

describe("the input validator", () => {
  const valid = (schema: unknown, input: unknown, why: string): void => {
    assert.equal(validateInput(schema, input), null, `${why}: ${JSON.stringify(input)}`);
  };
  const invalid = (schema: unknown, input: unknown, message: RegExp, why: string): void => {
    const problem = validateInput(schema, input);
    assert.ok(problem !== null, `${why}: ${JSON.stringify(input)} must be refused`);
    assert.match(problem, message, why);
  };

  it("checks every type, including a list of types", () => {
    valid({ type: "object" }, {}, "object");
    valid({ type: "string" }, "x", "string");
    valid({ type: "number" }, 1.5, "number");
    valid({ type: "integer" }, 2, "integer");
    valid({ type: "boolean" }, true, "boolean");
    valid({ type: "array" }, [], "array");
    valid({ type: "null" }, null, "null");
    valid({ type: "number" }, 2, "an integer is a number");
    invalid({ type: "integer" }, 2.5, /must be a number/, "a fraction is not an integer");
    valid({ type: ["string", "null"] }, null, "a list of types");
    invalid({ type: ["string", "null"] }, 3, /must be a string or null/, "no listed type matches");
    invalid({ type: "object" }, [], /The input must be an object/, "an array is not an object");
    invalid({ type: "object" }, "x", /The input must be an object/, "a string is not an object");
  });

  it("checks required, properties and additional properties", () => {
    const person = {
      type: "object",
      properties: { name: { type: "string" }, age: { type: "integer", minimum: 0 } },
      required: ["name"],
    };
    valid(person, { name: "Ana" }, "the required field is there");
    invalid(person, {}, /"name" is required/, "the required field is missing");
    invalid(person, { name: null }, /"name" is required/, "null is not given");
    invalid(person, { name: 7 }, /"name" must be a string/, "the wrong type");
    invalid(person, { name: "Ana", age: -1 }, /"age" must be at least 0/, "below the minimum");
    valid({ type: "object", properties: {}, additionalProperties: false }, {}, "no extras");
    invalid({ type: "object", properties: {}, additionalProperties: false }, { x: 1 }, /"x" is not allowed/, "an extra is refused");
    const typedExtras = { type: "object", properties: {}, additionalProperties: { type: "number" } };
    valid(typedExtras, { x: 1 }, "a typed extra");
    invalid(typedExtras, { x: "one" }, /"x" must be a number/, "a typed extra of the wrong type");
  });

  it("checks enum, const, strings and numbers", () => {
    valid({ enum: ["a", "b"] }, "b", "a listed value");
    invalid({ enum: ["a", "b"] }, "c", /must be one of/, "a value not listed");
    valid({ const: "fixed" }, "fixed", "the const value");
    invalid({ const: "fixed" }, "other", /must be "fixed"/, "another value");
    valid({ type: "string", minLength: 2, maxLength: 4 }, "abc", "within the length");
    invalid({ type: "string", minLength: 2, maxLength: 4 }, "a", /at least 2 characters/, "too short");
    invalid({ type: "string", minLength: 2, maxLength: 4 }, "abcde", /at most 4 characters/, "too long");
    valid({ type: "number", minimum: 1, maximum: 3 }, 2, "within the range");
    invalid({ type: "number", minimum: 1, maximum: 3 }, 4, /at most 3/, "above the maximum");
  });

  it("checks arrays and nested objects and arrays", () => {
    const list = { type: "array", items: { type: "string" }, minItems: 1, maxItems: 2 };
    valid(list, ["a"], "a one-item list");
    invalid(list, [], /at least 1 items/, "too few items");
    invalid(list, ["a", "b", "c"], /at most 2 items/, "too many items");
    invalid(list, ["a", 2], /\[1\] must be a string/, "an item of the wrong type");

    const form = {
      type: "object",
      properties: {
        person: {
          type: "object",
          properties: { name: { type: "string" } },
          required: ["name"],
        },
        tags: { type: "array", items: { type: "number", minimum: 0 } },
      },
      required: ["person"],
    };
    valid(form, { person: { name: "Ana" }, tags: [0, 1.5] }, "a nested form");
    invalid(form, { person: {} }, /"person.name" is required/, "a nested required field");
    invalid(form, { person: { name: "Ana" }, tags: [-1] }, /"tags\[0\]" must be at least 0/, "a nested array item");
  });
});
