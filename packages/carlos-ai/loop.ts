/**
 * @file One turn of Carlos: the words heard, each tool call the model proposes, the phone's gate
 * (refuse behind the lock, confirm what cannot be undone), the tool's result back to the model,
 * and the answer, with the turn's last undo kept for the sheet.
 */
import { gate } from "./policy.ts";
import type { Model, RunTool } from "./models.ts";
import { runTool as executeTool, validateInput } from "./tools.ts";
import type { Environment, Tool, ToolOutcome } from "./tools.ts";

/** What the sheet sees as Carlos runs a turn. */
export type TurnEvent =
  | { type: "heard"; text: string }
  | { type: "step"; tool: string; input: unknown; status: "running" | "done" | "failed" | "refused" | "declined"; text: string }
  | { type: "confirm"; tool: string; input: unknown }
  | { type: "text"; text: string }
  | { type: "done"; answeredBy: string; undo?: { tool: string; input: unknown } }
  | { type: "error"; message: string };

/**
 * The tool through which a model calls a tool that appeared during the turn. An agent on the host
 * (Claude, opencode) learns of a changed list only from its next turn, so a tool an app registers
 * after `open_app` would be out of its reach until then; this one is always in its list, and the
 * result that announces new tools names them. The called tool passes the same gate as any other.
 */
export const USE_NEW_TOOL = "use_new_tool";

const useNewTool: Tool = {
  name: USE_NEW_TOOL,
  description: "Call a tool that became available during this request and is not in your tool list yet. A tool's result names the new tools and their input when they appear.",
  inputSchema: {
    type: "object",
    properties: {
      name: { type: "string", description: "The new tool's name, as the result that announced it gave it." },
      input: { type: "object", description: "The new tool's input." },
    },
    required: ["name"],
  },
  risk: "none",
  personal: false,
  run: () => Promise.resolve({ text: `${USE_NEW_TOOL} runs only inside a turn.`, isError: true }),
};

/** What the model reads after a tool call that changed the list: what appeared, with its input, and what went. */
const changeNote = (before: Map<string, Tool>, after: Map<string, Tool>): string => {
  const added = [...after.values()].filter((tool) => !before.has(tool.name));
  const removed = [...before.keys()].filter((name) => !after.has(name));
  const lines: string[] = [];
  if (added.length > 0) {
    lines.push(`New tools are available now; call them with ${USE_NEW_TOOL} if they are not in your list:`);
    for (const tool of added) lines.push(`- ${tool.name}: ${tool.description} Input: ${JSON.stringify(tool.inputSchema)}`);
  }
  if (removed.length > 0) lines.push(`No longer available: ${removed.join(", ")}.`);
  return lines.join("\n");
};

/** What a turn needs. */
export interface RunTurnOptions {
  /** What the person said. */
  text: string;
  model: Model;
  /**
   * The tools, or where to read them: a function is read again after every tool call, so a tool a
   * page registers or removes mid-turn (WebMCP) reaches the model on its next step; with a function
   * the model also gets `use_new_tool`, and a result that changed the list names what changed.
   */
  tools: Tool[] | (() => Tool[] | Promise<Tool[]>);
  env: Environment;
  /** The phone is behind the lock. */
  locked: boolean;
  /** The person's tap on what cannot be undone. */
  confirm(tool: Tool, input: unknown): Promise<boolean>;
}

interface Queue<T> {
  push(item: T): void;
  close(): void;
  events: AsyncIterable<T>;
}

/** A stream the driver and the generator share, so tool steps appear while the model waits. */
const createQueue = <T>(): Queue<T> => {
  const items: T[] = [];
  const waiting: ((result: IteratorResult<T>) => void)[] = [];
  let closed = false;
  const push = (item: T): void => {
    const resolve = waiting.shift();
    if (resolve === undefined) items.push(item);
    else resolve({ value: item, done: false });
  };
  const close = (): void => {
    closed = true;
    for (let resolve = waiting.shift(); resolve !== undefined; resolve = waiting.shift()) {
      resolve({ value: undefined as never, done: true });
    }
  };
  const events: AsyncIterable<T> = {
    [Symbol.asyncIterator]: () => ({
      next: (): Promise<IteratorResult<T>> => {
        if (items.length > 0) return Promise.resolve({ value: items.shift() as T, done: false });
        if (closed) return Promise.resolve({ value: undefined as never, done: true });
        return new Promise((resolve) => waiting.push(resolve));
      },
    }),
  };
  return { push, close, events };
};

/** Run a turn, streaming what the sheet shows. */
export const runTurn = async function* (options: RunTurnOptions): AsyncGenerator<TurnEvent> {
  const queue = createQueue<TurnEvent>();
  let current: Tool[] = [];
  let byName = new Map<string, Tool>();
  const refresh = async (): Promise<void> => {
    current = typeof options.tools === "function" ? [...(await options.tools()), useNewTool] : options.tools;
    byName = new Map(current.map((tool) => [tool.name, tool]));
  };
  let lastUndo: { tool: string; input: unknown } | undefined;

  const runTool: RunTool = async (name, input): Promise<ToolOutcome> => {
    if (name === USE_NEW_TOOL && byName.has(USE_NEW_TOOL)) {
      const call = typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};
      const inner = typeof call["name"] === "string" ? call["name"] : "";
      if (inner === USE_NEW_TOOL || inner === "") {
        const outcome = { text: `${USE_NEW_TOOL} needs the name of another tool.`, isError: true };
        queue.push({ type: "step", tool: name, input, status: "failed", text: outcome.text });
        return outcome;
      }
      return runTool(inner, call["input"] ?? {});
    }
    const tool = byName.get(name);
    if (tool === undefined) {
      const outcome = { text: `Unknown tool "${name}".`, isError: true };
      queue.push({ type: "step", tool: name, input, status: "failed", text: outcome.text });
      return outcome;
    }
    const problem = validateInput(tool.inputSchema, input);
    if (problem !== null) {
      const outcome = { text: `Invalid input for ${name}: ${problem}`, isError: true };
      queue.push({ type: "step", tool: name, input, status: "failed", text: outcome.text });
      return outcome;
    }
    const decision = gate(tool, { locked: options.locked });
    if (decision === "refuse") {
      const outcome = { text: "Unlock to do this.", isError: true };
      queue.push({ type: "step", tool: name, input, status: "refused", text: outcome.text });
      return outcome;
    }
    if (tool.prepare !== undefined) {
      const ready = await tool.prepare(options.env, input).catch((error: unknown) => ({ error: error instanceof Error ? error.message : String(error) }));
      if ("error" in ready) {
        queue.push({ type: "step", tool: name, input, status: "failed", text: ready.error });
        return { text: ready.error, isError: true };
      }
      input = ready.input;
    }
    if (decision === "confirm") {
      queue.push({ type: "confirm", tool: name, input });
      let accepted = false;
      try {
        accepted = await options.confirm(tool, input);
      } catch {
        accepted = false;
      }
      if (!accepted) {
        const outcome = { text: "The person did not confirm.", isError: true };
        queue.push({ type: "step", tool: name, input, status: "declined", text: outcome.text });
        return outcome;
      }
    }
    queue.push({ type: "step", tool: name, input, status: "running", text: "" });
    const outcome = await executeTool(tool, options.env, input);
    const before = byName;
    if (typeof options.tools === "function") await refresh();
    queue.push({ type: "step", tool: name, input, status: outcome.isError === true ? "failed" : "done", text: outcome.text });
    if (outcome.undo !== undefined) lastUndo = outcome.undo;
    const note = changeNote(before, byName);
    return note === "" ? outcome : { ...outcome, text: `${outcome.text}\n\n${note}` };
  };

  queue.push({ type: "heard", text: options.text });
  const drive = (async (): Promise<void> => {
    try {
      await refresh();
      for await (const event of options.model.turn(options.text, () => current, runTool)) {
        if (event.type === "text") queue.push({ type: "text", text: event.text });
        else if (event.type === "error") queue.push({ type: "error", message: event.message });
        else break;
      }
    } catch (error) {
      queue.push({ type: "error", message: error instanceof Error ? error.message : String(error) });
    } finally {
      const done: TurnEvent = lastUndo === undefined
        ? { type: "done", answeredBy: options.model.answeredBy }
        : { type: "done", answeredBy: options.model.answeredBy, undo: lastUndo };
      queue.push(done);
      queue.close();
    }
  })();

  for await (const event of queue.events) yield event;
  await drive;
};
