/**
 * @file Carlos's `Environment` over the shell's data: its actions, contacts, installed apps, the
 * window manager and the device's readings. The pieces are supplied as getters, so the pure
 * matching and the environment itself are tested without a page, and the controller can build them
 * from the live controllers when it runs.
 */
/** @import { Environment } from "@carlos/ai" */

/** How often an opened app's WebMCP tools are asked for. */
export const APP_TOOLS_INTERVAL_MS = 150;
/** How long an opened app's WebMCP tools may take to appear. */
export const APP_TOOLS_TIMEOUT_MS = 5000;

/**
 * @typedef {{ name: string, owner?: { kind?: string, id?: string } }} ListedTool
 */

/**
 * The names of an app's WebMCP tools once its page has registered them: asks `list` every
 * `intervalMs` until one belongs to `id`, or `timeoutMs` has passed; a rejected list counts as none.
 * @param {() => Promise<readonly ListedTool[]> | readonly ListedTool[]} list
 * @param {string} id
 * @param {{ intervalMs?: number, timeoutMs?: number, now?: () => number, wait?: (ms: number) => Promise<void> }} [options]
 * @returns {Promise<string[]>}
 */
export const waitForAppTools = async (list, id, options = {}) => {
  const intervalMs = options.intervalMs ?? APP_TOOLS_INTERVAL_MS;
  const timeoutMs = options.timeoutMs ?? APP_TOOLS_TIMEOUT_MS;
  const now = options.now ?? Date.now;
  const wait = options.wait ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const deadline = now() + timeoutMs;
  for (;;) {
    /** @type {readonly ListedTool[]} */
    let tools = [];
    try {
      tools = await list();
    } catch {
      tools = [];
    }
    const names = [];
    for (const tool of Array.isArray(tools) ? tools : []) {
      const owner = tool.owner;
      if (owner !== undefined && owner.kind === "app" && owner.id === id) names.push(tool.name);
    }
    if (names.length > 0) return names;
    const remaining = deadline - now();
    if (remaining <= 0) return [];
    await wait(Math.min(intervalMs, remaining));
  }
};

/** A phone number with only its digits and an optional leading `+`. @param {unknown} value @returns {string} */
export const phoneDigits = (value) => {
  const text = String(value ?? "").trim();
  const digits = text.replace(/\D/g, "");
  return text.startsWith("+") && digits.length > 0 ? "+" + digits : digits;
};

/** The digits of a query, for matching a number by any of its parts. @param {unknown} value @returns {string} */
const queryDigits = (value) => String(value ?? "").replace(/\D/g, "");

/**
 * The contacts matching a name or a number, each with its first number in digits.
 * @param {readonly { name?: unknown, numbers?: unknown }[]} rows
 * @param {string} query
 * @returns {{ name: string, number: string }[]}
 */
export const contactMatches = (rows, query) => {
  const wanted = String(query ?? "").trim().toLowerCase();
  const wantedDigits = queryDigits(wanted);
  const found = [];
  for (const row of rows) {
    const name = typeof row.name === "string" ? row.name : "";
    const numbers = Array.isArray(row.numbers) ? row.numbers : [];
    const matches =
      wanted.length === 0 ||
      name.toLowerCase().split(/\s+/).some((word) => word.startsWith(wanted)) ||
      name.toLowerCase().startsWith(wanted) ||
      (wantedDigits.length > 0 && numbers.some((entry) => queryDigits(entry?.number).includes(wantedDigits)));
    if (!matches) continue;
    for (const entry of numbers) {
      const number = phoneDigits(entry?.number);
      if (number.length > 0) found.push({ name, number });
    }
  }
  return found;
};

/**
 * What the environment reads from the shell.
 * @typedef {{
 *   act(action: string, payload: unknown): Promise<unknown>,
 *   contacts(): readonly { name?: unknown, numbers?: unknown }[] | Promise<readonly { name?: unknown, numbers?: unknown }[]>,
 *   apps(): { id: string, name: string, actions?: { name: string, description: string }[] }[],
 *   openApp(id: string): Promise<unknown> | unknown,
 *   readings(): Record<string, unknown>,
 *   webmcpTools?: () => Promise<readonly ListedTool[]> | readonly ListedTool[],
 * }} Sources
 */

/**
 * Carlos's environment over the shell's sources.
 * @param {Sources} sources
 * @returns {Environment}
 */
export const createEnvironment = (sources) => {
  const webmcpTools = sources.webmcpTools;
  return {
    act: (action, payload) => sources.act(action, payload),
    contacts: async (query) => contactMatches(await sources.contacts(), query),
    apps: async () => sources.apps(),
    openApp: async (id) => {
      await sources.openApp(id);
    },
    ...(webmcpTools === undefined ? {} : { appTools: (id) => waitForAppTools(webmcpTools, id) }),
    readings: async () => sources.readings(),
  };
};
