/**
 * @file Carlos's tools: what the shell can do today, each with a name a model API accepts, a
 * description, a small JSON Schema for its input, and whether it is personal data (behind the
 * lock it waits for the PIN) or needs a tap to confirm. A tool only asks the integrator's
 * `Environment`; it never touches the device itself.
 */

/** A tool's risk, as the phone treats it: undone at once, or never undone and so confirmed. */
export type ToolRisk = "none" | "confirm";

/** What a tool answers the loop and the model. */
export interface ToolOutcome {
  /** The result as short text the model reads. */
  text: string;
  /** True when the tool could not do what was asked. */
  isError?: boolean;
  /** How to undo the change, when the tool has an inverse. */
  undo?: { tool: string; input: unknown };
}

/** A JSON type name the validator understands. */
export type ToolType = "object" | "string" | "number" | "integer" | "boolean" | "array" | "null";

/**
 * One node of a tool's input schema: the common JSON Schema keywords the phone checks. A frame's
 * schema is only used when every keyword is one of these (or a harmless annotation); anything else
 * fails closed and the tool is left out.
 */
export interface ToolSchema {
  type?: ToolType | ToolType[];
  description?: string;
  title?: string;
  default?: unknown;
  examples?: unknown[];
  $schema?: string;
  properties?: Record<string, ToolSchema>;
  required?: string[];
  additionalProperties?: boolean | ToolSchema;
  enum?: unknown[];
  const?: unknown;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  items?: ToolSchema;
  minItems?: number;
  maxItems?: number;
}

/** A tool's input schema: usually an object with typed, sometimes required fields. */
export type ToolInputSchema = ToolSchema;

/** A field's schema, for callers that name it. */
export type ToolProperty = ToolSchema;

/** Where a tool came from: carlOS itself, an app, or a site in the Browser. */
export interface ToolSource {
  kind: "built-in" | "app" | "site";
  /** The app's id, or "" for a site. */
  id: string;
  origin: string;
  /** Whether the owner is carlOS's own (an app's record's `system` flag), for a confirmation. */
  trusted: boolean;
  title: string;
}

/** Everything a tool needs from the shell, supplied by the integrator. */
export interface Environment {
  /** Ask the shell to run one of its actions (`@carlos/models/actions.ts`, `device.ts`). */
  act(action: string, payload: unknown): Promise<unknown>;
  /** The contacts matching a name or number. */
  contacts(query: string): Promise<{ name: string; number: string }[]>;
  /** Every installed app, by id and name. */
  apps(): Promise<{ id: string; name: string }[]>;
  /** Open an installed app. */
  openApp(id: string): Promise<void>;
  /** The device's current readings (`device.ts`). */
  readings(): Promise<Record<string, unknown>>;
}

/** One of Carlos's tools. */
export interface Tool {
  name: string;
  description: string;
  inputSchema: ToolInputSchema;
  risk: ToolRisk;
  personal: boolean;
  /** Where the tool came from, for the shell's confirmation; absent for Carlos's own tools. */
  source?: ToolSource;
  /**
   * For a tool an app's or site's frame registered with WebMCP: the frame, its owner and the tool's
   * own name, so the shell can show which app a confirmation is for.
   */
  frame?: { frame: string; name: string; owner: { kind: "app" | "site"; id: string; origin: string } };
  /**
   * Readies the input before the person is asked and the tool runs (a contact's name read into its
   * number and name), or answers why it cannot; a tool without it runs on its input as given.
   */
  prepare?(env: Environment, input: unknown): Promise<{ input: unknown } | { error: string }>;
  run(env: Environment, input: unknown): Promise<ToolOutcome>;
}

/** A record when the value is a plain object, {} otherwise. */
const recordOf = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const stringIn = (input: unknown, key: string): string => {
  const value = recordOf(input)[key];
  return typeof value === "string" ? value : "";
};

const booleanIn = (input: unknown, key: string): boolean => recordOf(input)[key] === true;

const numberIn = (input: unknown, key: string): number => {
  const value = recordOf(input)[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
};

/** A reading's value, or undefined when the reading is absent. */
const reading = (readings: Record<string, unknown>, name: string): Record<string, unknown> => recordOf(readings[name]);

/** Keywords the validator checks; a schema with any other word is not used (fail closed). */
const KEYWORDS = new Set([
  "type",
  "properties",
  "required",
  "additionalProperties",
  "enum",
  "const",
  "minimum",
  "maximum",
  "minLength",
  "maxLength",
  "items",
  "minItems",
  "maxItems",
]);

/** Words that only describe a schema and change nothing, so a frame may use them freely. */
const ANNOTATIONS = new Set(["description", "title", "default", "examples", "$schema", "$id", "$comment"]);

const TYPE_NAMES = new Set(["object", "string", "number", "integer", "boolean", "array", "null"]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** A schema's `type`, as a list of names, or null when it is absent or malformed. */
const typeNames = (value: unknown): string[] | null => {
  if (typeof value === "string") return [value];
  if (Array.isArray(value) && value.every((name) => typeof name === "string")) return value;
  return null;
};

/** A tool's schema's own problem, or null when it is a valid schema of the subset. */
export const schemaProblem = (schema: unknown): string | null => {
  if (!isRecord(schema)) return "The schema is not an object.";
  for (const key of Object.keys(schema)) {
    if (!KEYWORDS.has(key) && !ANNOTATIONS.has(key)) return `The schema uses a keyword the phone does not check: "${key}".`;
  }
  if (schema["type"] !== undefined) {
    const names = typeNames(schema["type"]);
    if (names === null || names.length === 0) return "The schema's type is not a type name.";
    for (const name of names) if (!TYPE_NAMES.has(name)) return `The schema's type "${name}" is unknown.`;
  }
  if (schema["properties"] !== undefined) {
    if (!isRecord(schema["properties"])) return "The schema's properties are not an object.";
    for (const [name, property] of Object.entries(schema["properties"])) {
      const problem = schemaProblem(property);
      if (problem !== null) return `"${name}": ${problem}`;
    }
  }
  if (schema["required"] !== undefined) {
    if (!Array.isArray(schema["required"]) || schema["required"].some((name) => typeof name !== "string")) {
      return "The schema's required list is not a list of names.";
    }
    const properties = isRecord(schema["properties"]) ? schema["properties"] : {};
    for (const name of schema["required"] as string[]) {
      if (!(name in properties)) return `Required "${name}" has no property.`;
    }
  }
  if (schema["additionalProperties"] !== undefined && typeof schema["additionalProperties"] !== "boolean") {
    const problem = schemaProblem(schema["additionalProperties"]);
    if (problem !== null) return `additionalProperties: ${problem}`;
  }
  if (schema["items"] !== undefined) {
    const problem = schemaProblem(schema["items"]);
    if (problem !== null) return `items: ${problem}`;
  }
  for (const key of ["minimum", "maximum", "minLength", "maxLength", "minItems", "maxItems"] as const) {
    const value = schema[key];
    if (value !== undefined && (typeof value !== "number" || !Number.isFinite(value))) return `The schema's ${key} is not a number.`;
  }
  if (schema["enum"] !== undefined && !Array.isArray(schema["enum"])) return "The schema's enum is not a list.";
  return null;
};

const deepEqual = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((value, index) => deepEqual(value, b[index]));
  if (isRecord(a) && isRecord(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((key) => key in b && deepEqual(a[key], b[key]));
  }
  return false;
};

const typeMatches = (type: string, value: unknown): boolean => {
  switch (type) {
    case "null":
      return value === null;
    case "array":
      return Array.isArray(value);
    case "object":
      return isRecord(value);
    case "string":
      return typeof value === "string";
    case "boolean":
      return typeof value === "boolean";
    case "number":
      return typeof value === "number" && Number.isFinite(value);
    case "integer":
      return typeof value === "number" && Number.isInteger(value);
    default:
      return false;
  }
};

const readableType = (type: string): string => {
  switch (type) {
    case "string":
      return "a string";
    case "number":
    case "integer":
      return "a number";
    case "boolean":
      return "true or false";
    case "array":
      return "a list";
    case "object":
      return "an object";
    default:
      return "null";
  }
};

const labelOf = (path: string): string => {
  if (path.length === 0) return "The input";
  if (path.startsWith("[")) return `The input${path}`;
  return `"${path}"`;
};

const childPath = (path: string, name: string): string => (path.length === 0 ? name : `${path}.${name}`);

const valueProblem = (schema: unknown, value: unknown, path: string): string | null => {
  if (!isRecord(schema)) return null;
  if (schema["type"] !== undefined) {
    const names = typeNames(schema["type"]);
    if (names !== null && names.length > 0 && !names.some((name) => typeMatches(name, value))) {
      return `${labelOf(path)} must be ${names.map(readableType).join(" or ")}.`;
    }
  }
  if (schema["const"] !== undefined && !deepEqual(value, schema["const"])) return `${labelOf(path)} must be ${JSON.stringify(schema["const"])}.`;
  if (Array.isArray(schema["enum"]) && !schema["enum"].some((option) => deepEqual(value, option))) {
    return `${labelOf(path)} must be one of ${schema["enum"].map((option) => JSON.stringify(option)).join(", ")}.`;
  }
  if (typeof value === "string") {
    if (typeof schema["minLength"] === "number" && value.length < schema["minLength"]) return `${labelOf(path)} must be at least ${schema["minLength"]} characters.`;
    if (typeof schema["maxLength"] === "number" && value.length > schema["maxLength"]) return `${labelOf(path)} must be at most ${schema["maxLength"]} characters.`;
  }
  if (typeof value === "number") {
    if (typeof schema["minimum"] === "number" && value < schema["minimum"]) return `${labelOf(path)} must be at least ${schema["minimum"]}.`;
    if (typeof schema["maximum"] === "number" && value > schema["maximum"]) return `${labelOf(path)} must be at most ${schema["maximum"]}.`;
  }
  if (Array.isArray(value)) {
    if (typeof schema["minItems"] === "number" && value.length < schema["minItems"]) return `${labelOf(path)} must have at least ${schema["minItems"]} items.`;
    if (typeof schema["maxItems"] === "number" && value.length > schema["maxItems"]) return `${labelOf(path)} must have at most ${schema["maxItems"]} items.`;
    if (isRecord(schema["items"])) {
      for (let index = 0; index < value.length; index += 1) {
        const problem = valueProblem(schema["items"], value[index], `${path}[${index}]`);
        if (problem !== null) return problem;
      }
    }
  }
  if (isRecord(value)) {
    const properties = isRecord(schema["properties"]) ? schema["properties"] : {};
    if (Array.isArray(schema["required"])) {
      for (const name of schema["required"] as string[]) {
        if (value[name] === undefined || value[name] === null) return `"${childPath(path, name)}" is required.`;
      }
    }
    for (const [name, property] of Object.entries(properties)) {
      const item = value[name];
      if (item === undefined || item === null) continue;
      const problem = valueProblem(property, item, childPath(path, name));
      if (problem !== null) return problem;
    }
    if (schema["additionalProperties"] === false) {
      for (const name of Object.keys(value)) if (!(name in properties)) return `"${childPath(path, name)}" is not allowed.`;
    } else if (isRecord(schema["additionalProperties"])) {
      for (const [name, item] of Object.entries(value)) {
        if (name in properties) continue;
        const problem = valueProblem(schema["additionalProperties"], item, childPath(path, name));
        if (problem !== null) return problem;
      }
    }
  }
  return null;
};

/** An input's problem against a schema, or null when it is valid. */
export const validateInput = (schema: unknown, input: unknown): string | null => valueProblem(schema, input, "");

/** Validate an input and run the tool, answering an error outcome instead of throwing. */
export const runTool = async (tool: Tool, env: Environment, input: unknown): Promise<ToolOutcome> => {
  const problem = validateInput(tool.inputSchema, input);
  if (problem !== null) return { text: `Invalid input for ${tool.name}: ${problem}`, isError: true };
  try {
    return await tool.run(env, input);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { text: `${tool.name} failed: ${message}`, isError: true };
  }
};

const addTask: Tool = {
  name: "add_task",
  description: "Add a task from a spoken phrase, with its day and time read from the phrase.",
  inputSchema: {
    type: "object",
    properties: {
      text: { type: "string", description: "The task, as the person said it." },
      project: { type: "string", description: "The project's name, when one was named." },
    },
    required: ["text"],
  },
  risk: "none",
  personal: true,
  async run(env, input) {
    const text = stringIn(input, "text");
    const project = typeof recordOf(input)["project"] === "string" ? stringIn(input, "project") : null;
    await env.act("tasks.fromText", { text, project });
    return { text: `Added the task "${text}".` };
  },
};

const findContact: Tool = {
  name: "find_contact",
  description: "Find a person in the contacts, by name or number.",
  inputSchema: {
    type: "object",
    properties: { name: { type: "string", description: "The name or number to look for." } },
    required: ["name"],
  },
  risk: "none",
  personal: true,
  async run(env, input) {
    const query = stringIn(input, "name");
    const matches = await env.contacts(query);
    if (matches.length === 0) return { text: `No contact matches "${query}".` };
    const lines = matches.slice(0, 10).map((contact) => `${contact.name}: ${contact.number}`);
    return { text: lines.join("\n") };
  },
};

/** A phone number as a person might write it: digits, spaces, a leading plus, dashes and brackets. */
const NUMBER = /^\+?[\d\s()-]{5,}$/;

/** A word lowercased and without its accents, as speech to text may spell it either way. */
const plain = (word: string): string => word.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** How many letters to add, drop or change to make one word the other. */
const distance = (a: string, b: string): number => {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next.push(Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
    row = next;
  }
  return row[b.length];
};

/**
 * The contacts whose name sounds like what was heard, one person each: speech to text writes a name
 * as it sounds ("Anna" for Ana), so a word of the name a letter away (two for a longer one) counts.
 */
const soundingLike = (contacts: { name: string; number: string }[], heard: string): { name: string; number: string }[] => {
  const wanted = plain(heard.trim());
  const near = contacts.filter((contact) =>
    [plain(contact.name), ...plain(contact.name).split(/\s+/)].some((word) => distance(word, wanted) <= (wanted.length <= 4 ? 1 : 2)),
  );
  return [...new Map(near.map((contact) => [contact.name, contact])).values()];
};

/**
 * The contact a person named, as the input's `number` and `name`: a number stands for itself (named
 * when a contact has it); a name must match one contact, or the answer says why not.
 */
const withContact = async (env: Environment, input: unknown, key: string): Promise<{ input: unknown } | { error: string }> => {
  const fields = recordOf(input);
  if (typeof fields["number"] === "string" && fields["number"].length > 0) return { input };
  const who = stringIn(input, key).trim();
  if (who.length === 0) return { error: `Say who: a contact's name or a phone number.` };
  if (NUMBER.test(who)) {
    const number = who.replace(/[^\d+]/g, "");
    const known = (await env.contacts(number)).find((contact) => contact.number === number);
    return { input: { ...fields, number, name: known?.name ?? number } };
  }
  const found = await env.contacts(who);
  const exact = found.filter((contact) => contact.name.toLowerCase() === who.toLowerCase());
  const matches = exact.length > 0 ? exact : found;
  const people = [...new Map(matches.map((contact) => [contact.name, contact])).values()];
  if (people.length === 0) {
    const near = soundingLike(await env.contacts(""), who);
    if (near.length === 1) return { input: { ...fields, number: near[0].number, name: near[0].name } };
    if (near.length > 1) return { error: `Several contacts sound like "${who}": ${near.map((contact) => contact.name).join(", ")}. Ask the person which one.` };
    return { error: `No contact matches "${who}".` };
  }
  if (people.length > 1) return { error: `Several contacts match "${who}": ${people.map((contact) => contact.name).join(", ")}. Ask the person which one.` };
  const [contact] = people;
  return { input: { ...fields, number: contact.number, name: contact.name } };
};

/** Runs a contact tool on its prepared input, preparing it first when it was not. */
const onContact = async (env: Environment, input: unknown, key: string, work: (number: string, name: string, fields: Record<string, unknown>) => Promise<ToolOutcome>): Promise<ToolOutcome> => {
  const ready = await withContact(env, input, key);
  if ("error" in ready) return { text: ready.error, isError: true };
  const fields = recordOf(ready.input);
  const number = typeof fields["number"] === "string" ? fields["number"] : "";
  return work(number, typeof fields["name"] === "string" ? fields["name"] : number, fields);
};

const readMessages: Tool = {
  name: "read_messages",
  description: "Read the last messages of a conversation with a contact.",
  inputSchema: {
    type: "object",
    properties: { from: { type: "string", description: "The contact's name as the person said it, or a phone number." } },
    required: ["from"],
  },
  risk: "none",
  personal: true,
  prepare: (env, input) => withContact(env, input, "from"),
  run: (env, input) =>
    onContact(env, input, "from", async (number, name) => {
      const answer = await env.act("messages.read", { number });
      const messages = Array.isArray(answer) ? answer : [];
      const recent = messages.slice(-10);
      if (recent.length === 0) return { text: `No messages with ${name}.` };
      const lines = recent.map((entry) => {
        const message = recordOf(entry);
        const text = typeof message["text"] === "string" ? message["text"] : "";
        return `${message["mine"] === true ? "me" : name}: ${text}`;
      });
      return { text: lines.join("\n") };
    }),
};

const sendMessage: Tool = {
  name: "send_message",
  description: "Send a text message to a contact. The phone finds the contact and asks the person before it sends.",
  inputSchema: {
    type: "object",
    properties: {
      to: { type: "string", description: "The contact's name as the person said it, or a phone number." },
      text: { type: "string", description: "The message's text." },
    },
    required: ["to", "text"],
  },
  risk: "confirm",
  personal: true,
  prepare: (env, input) => withContact(env, input, "to"),
  run: (env, input) =>
    onContact(env, input, "to", async (number, name, fields) => {
      const text = typeof fields["text"] === "string" ? fields["text"] : "";
      const answer = recordOf(await env.act("messages.send", { number, text }));
      if (answer["ok"] === true) return { text: `Message sent to ${name}.` };
      const reason = typeof answer["error"] === "string" && answer["error"].length > 0 ? answer["error"] : "unknown reason";
      return { text: `Message not sent: ${reason}.`, isError: true };
    }),
};

const setBrightness: Tool = {
  name: "set_brightness",
  description: "Set the screen's brightness, 0 to 100 percent.",
  inputSchema: {
    type: "object",
    properties: { level: { type: "number", minimum: 0, maximum: 100, description: "The brightness, percent." } },
    required: ["level"],
  },
  risk: "none",
  personal: false,
  async run(env, input) {
    const level = numberIn(input, "level");
    const before = reading(await env.readings(), "brightness")["level"];
    await env.act("device.setBrightness", { level });
    return {
      text: `Brightness set to ${level}%.`,
      ...(typeof before === "number" ? { undo: { tool: "set_brightness", input: { level: before } } } : {}),
    };
  },
};

const setVolume: Tool = {
  name: "set_volume",
  description: "Set the volume, 0 to 100 percent.",
  inputSchema: {
    type: "object",
    properties: { level: { type: "number", minimum: 0, maximum: 100, description: "The volume, percent." } },
    required: ["level"],
  },
  risk: "none",
  personal: false,
  async run(env, input) {
    const level = numberIn(input, "level");
    const before = reading(await env.readings(), "volume")["level"];
    await env.act("device.setVolume", { level });
    return {
      text: `Volume set to ${level}%.`,
      ...(typeof before === "number" ? { undo: { tool: "set_volume", input: { level: before } } } : {}),
    };
  },
};

const setMuted: Tool = {
  name: "set_muted",
  description: "Mute or unmute the sound.",
  inputSchema: {
    type: "object",
    properties: { muted: { type: "boolean", description: "True to mute, false to unmute." } },
    required: ["muted"],
  },
  risk: "none",
  personal: false,
  async run(env, input) {
    const muted = booleanIn(input, "muted");
    const before = reading(await env.readings(), "volume")["muted"];
    await env.act("device.setMuted", { muted });
    return {
      text: muted ? "Sound muted." : "Sound unmuted.",
      ...(typeof before === "boolean" ? { undo: { tool: "set_muted", input: { muted: before } } } : {}),
    };
  },
};

const setWifi: Tool = {
  name: "set_wifi",
  description: "Turn the Wi-Fi radio on or off.",
  inputSchema: {
    type: "object",
    properties: { on: { type: "boolean", description: "True for on, false for off." } },
    required: ["on"],
  },
  risk: "none",
  personal: true,
  async run(env, input) {
    const on = booleanIn(input, "on");
    const before = reading(await env.readings(), "wifi")["on"];
    await env.act("device.setWifi", { on });
    return {
      text: on ? "Wi-Fi on." : "Wi-Fi off.",
      ...(typeof before === "boolean" ? { undo: { tool: "set_wifi", input: { on: before } } } : {}),
    };
  },
};

const setMobileData: Tool = {
  name: "set_mobile_data",
  description: "Turn mobile data on or off.",
  inputSchema: {
    type: "object",
    properties: { on: { type: "boolean", description: "True for on, false for off." } },
    required: ["on"],
  },
  risk: "none",
  personal: true,
  async run(env, input) {
    const on = booleanIn(input, "on");
    const before = reading(await env.readings(), "mobileData")["on"];
    await env.act("device.setMobileData", { on });
    return {
      text: on ? "Mobile data on." : "Mobile data off.",
      ...(typeof before === "boolean" ? { undo: { tool: "set_mobile_data", input: { on: before } } } : {}),
    };
  },
};

const setAirplane: Tool = {
  name: "set_airplane",
  description: "Turn airplane mode on or off.",
  inputSchema: {
    type: "object",
    properties: { on: { type: "boolean", description: "True for on, false for off." } },
    required: ["on"],
  },
  risk: "none",
  personal: true,
  async run(env, input) {
    const on = booleanIn(input, "on");
    const before = reading(await env.readings(), "airplane")["on"];
    await env.act("device.setAirplane", { on });
    return {
      text: on ? "Airplane mode on." : "Airplane mode off.",
      ...(typeof before === "boolean" ? { undo: { tool: "set_airplane", input: { on: before } } } : {}),
    };
  },
};

const setBlocking: Tool = {
  name: "set_blocking",
  description: "Turn the blocking of sites' ads and trackers on or off.",
  inputSchema: {
    type: "object",
    properties: { on: { type: "boolean", description: "True for on, false for off." } },
    required: ["on"],
  },
  risk: "none",
  personal: true,
  async run(env, input) {
    const on = booleanIn(input, "on");
    const before = reading(await env.readings(), "privacy")["blocking"];
    await env.act("device.setBlocking", { on });
    return {
      text: on ? "Blocking on." : "Blocking off.",
      ...(typeof before === "boolean" ? { undo: { tool: "set_blocking", input: { on: before } } } : {}),
    };
  },
};

const listApps: Tool = {
  name: "list_apps",
  description: "List the apps installed on the phone.",
  inputSchema: { type: "object", properties: {} },
  risk: "none",
  personal: true,
  async run(env) {
    const apps = await env.apps();
    if (apps.length === 0) return { text: "No apps are installed." };
    return { text: apps.map((app) => `${app.name} (${app.id})`).join("\n") };
  },
};

const openApp: Tool = {
  name: "open_app",
  description: "Open an app, by the id list_apps answers.",
  inputSchema: {
    type: "object",
    properties: { id: { type: "string", description: "The app's id." } },
    required: ["id"],
  },
  risk: "none",
  personal: true,
  async run(env, input) {
    const id = stringIn(input, "id");
    await env.openApp(id);
    return { text: `Opened ${id}.` };
  },
};

const deviceStatus: Tool = {
  name: "device_status",
  description: "Read the phone's battery, Wi-Fi, volume and brightness.",
  inputSchema: { type: "object", properties: {} },
  risk: "none",
  personal: false,
  async run(env) {
    const readings = await env.readings();
    const parts: string[] = [];
    const battery = reading(readings, "battery");
    if (typeof battery["level"] === "number") {
      const charging = battery["charging"] === "yes" ? ", charging" : "";
      parts.push(`Battery ${battery["level"]}%${charging}`);
    }
    const wifi = reading(readings, "wifi");
    if (typeof wifi["on"] === "boolean") {
      parts.push(wifi["on"] ? (wifi["connected"] === true ? "Wi-Fi on and connected" : "Wi-Fi on") : "Wi-Fi off");
    }
    const volume = reading(readings, "volume");
    if (typeof volume["level"] === "number") {
      parts.push(volume["muted"] === true ? "sound muted" : `volume ${volume["level"]}%`);
    }
    const brightness = reading(readings, "brightness");
    if (typeof brightness["level"] === "number") parts.push(`brightness ${brightness["level"]}%`);
    return { text: parts.length > 0 ? `${parts.join(", ")}.` : "The phone did not answer its readings." };
  },
};

/** Every tool Carlos has today. */
export const TOOLS: Tool[] = [
  addTask,
  findContact,
  readMessages,
  sendMessage,
  setBrightness,
  setVolume,
  setMuted,
  setWifi,
  setMobileData,
  setAirplane,
  setBlocking,
  listApps,
  openApp,
  deviceStatus,
];

/** A tool by its name, or undefined when Carlos has none. */
export const toolNamed = (name: string): Tool | undefined => TOOLS.find((tool) => tool.name === name);
