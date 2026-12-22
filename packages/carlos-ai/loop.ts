/**
 * @file One turn of Carlos: the words heard, each tool call the model proposes, the phone's gate
 * (refuse behind the lock, confirm what cannot be undone), the tool's result back to the model,
 * the turn's steps and their undo, and a real stop and pause while it runs.
 */
import { gate } from "./policy.ts";
import type { Model, ModelEvent, RunTool } from "./models.ts";
import { thingContext } from "./thing.ts";
import type { Pointed, ThingWords } from "./thing.ts";
import { runTool as executeTool, validateInput } from "./tools.ts";
import type { Environment, Tool, ToolOutcome, ToolSource } from "./tools.ts";

/** One step of the task's history, as the sheet and a correction see it. */
export interface StepRecord {
  id: number;
  tool: string;
  input: unknown;
  text: string;
  isError: boolean;
  undo?: { tool: string; input: unknown };
  source?: ToolSource;
}

/** What the sheet sees as Carlos runs a turn. */
export type TurnEvent =
  | { type: "heard"; text: string }
  | { type: "step"; tool: string; input: unknown; status: "running" | "done" | "failed" | "refused" | "declined" | "stopped"; text: string }
  | { type: "confirm"; tool: string; input: unknown }
  | { type: "paused" }
  | { type: "resumed" }
  | { type: "stopped" }
  | { type: "text"; text: string }
  | { type: "done"; answeredBy: string; undo?: { tool: string; input: unknown }; steps: StepRecord[] }
  | { type: "error"; message: string };

/** The person's pause and continue, with a note for the next tool outcome. */
export interface TurnControl {
  pause(): void;
  resume(note?: string): void;
  readonly paused: boolean;
}

interface ControlState {
  paused: boolean;
  note: string | undefined;
  waiters: Set<() => void>;
}

const controlStates = new WeakMap<TurnControl, ControlState>();

/** Make a control the person can pause and resume between a turn's tool calls. */
export const createTurnControl = (): TurnControl => {
  const state: ControlState = { paused: false, note: undefined, waiters: new Set() };
  const control: TurnControl = {
    pause() {
      state.paused = true;
    },
    resume(note?: string) {
      if (note !== undefined) state.note = note;
      state.paused = false;
      for (const wake of [...state.waiters]) wake();
      state.waiters.clear();
    },
    get paused() {
      return state.paused;
    },
  };
  controlStates.set(control, state);
  return control;
};

/** The pause note as the model reads it in the next tool's outcome. */
const pauseNote = (note: string): string => `The person paused you and said: "${note}". Take it into account.`;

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
  /** What the model reads about the person's surroundings, appended to their words after a blank line; the heard event keeps their words alone. */
  context?: string;
  /** What the person points at, said to the model after the context, its words marked as data. */
  pointed?: Pointed;
  /** How each declared type of thing is said; `things` of `@carlos/models` fits. */
  things?: ThingWords;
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
  /** Stop the turn: no tool runs after it, the model is stopped and the turn ends promptly. */
  signal?: AbortSignal;
  /** Pause between tool calls, and continue with the person's note. */
  control?: TurnControl;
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

const ABORTED = Symbol("aborted");

/** Read the next model event, or stop waiting at once when the signal aborts. */
const nextOrAbort = (
  iterator: AsyncIterator<ModelEvent>,
  signal: AbortSignal | undefined,
): Promise<IteratorResult<ModelEvent> | typeof ABORTED> => {
  if (signal === undefined) return iterator.next();
  if (signal.aborted) return Promise.resolve(ABORTED);
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (value: IteratorResult<ModelEvent> | typeof ABORTED, error?: unknown): void => {
      if (settled) return;
      settled = true;
      signal.removeEventListener("abort", onAbort);
      if (error !== undefined) reject(error);
      else resolve(value);
    };
    const onAbort = (): void => finish(ABORTED);
    signal.addEventListener("abort", onAbort, { once: true });
    iterator.next().then(
      (result) => finish(result),
      (error: unknown) => finish(undefined as never, error),
    );
  });
};

const stopIterator = (iterator: AsyncIterator<ModelEvent>): void => {
  try {
    const ending = iterator.return?.();
    if (ending !== undefined) void ending.catch(() => undefined);
  } catch {
    // The generator already ended or threw.
  }
};

/** The person's tap, settled at once when the signal aborts so a stop never waits on it. */
const confirmation = (promise: Promise<boolean>, signal: AbortSignal | undefined): Promise<boolean> =>
  new Promise((resolve) => {
    let settled = false;
    const finish = (accepted: boolean): void => {
      if (settled) return;
      settled = true;
      signal?.removeEventListener("abort", onAbort);
      resolve(accepted);
    };
    const onAbort = (): void => finish(false);
    if (signal?.aborted) {
      finish(false);
      return;
    }
    signal?.addEventListener("abort", onAbort, { once: true });
    promise.then(finish, () => finish(false));
  });

/** Run a turn, streaming what the sheet shows. */
export const runTurn = async function* (options: RunTurnOptions): AsyncGenerator<TurnEvent> {
  const queue = createQueue<TurnEvent>();
  const signal = options.signal;
  let current: Tool[] = [];
  let byName = new Map<string, Tool>();
  const refresh = async (): Promise<void> => {
    current = typeof options.tools === "function" ? [...(await options.tools()), useNewTool] : options.tools;
    byName = new Map(current.map((tool) => [tool.name, tool]));
  };
  let lastUndo: { tool: string; input: unknown } | undefined;
  const steps: StepRecord[] = [];
  let nextStepId = 1;

  const controlState = (): ControlState | undefined => {
    const control = options.control;
    return control === undefined ? undefined : controlStates.get(control);
  };

  const waitWhilePaused = async (): Promise<void> => {
    const state = controlState();
    if (state === undefined || !state.paused) return;
    queue.push({ type: "paused" });
    await new Promise<void>((resolve) => {
      let settled = false;
      const finish = (): void => {
        if (settled) return;
        settled = true;
        state.waiters.delete(finish);
        signal?.removeEventListener("abort", onAbort);
        resolve();
      };
      const onAbort = (): void => finish();
      if (signal?.aborted) {
        finish();
        return;
      }
      state.waiters.add(finish);
      signal?.addEventListener("abort", onAbort, { once: true });
    });
    if (!signal?.aborted) queue.push({ type: "resumed" });
  };

  const takeNote = (): string | undefined => {
    const state = controlState();
    if (state?.note === undefined) return undefined;
    const note = state.note;
    state.note = undefined;
    return note;
  };

  const runTool: RunTool = async (name, input): Promise<ToolOutcome> => {
    if (signal?.aborted) {
      const outcome = { text: "Stopped.", isError: true };
      queue.push({ type: "step", tool: name, input, status: "stopped", text: outcome.text });
      return outcome;
    }
    await waitWhilePaused();
    if (signal?.aborted) {
      const outcome = { text: "Stopped.", isError: true };
      queue.push({ type: "step", tool: name, input, status: "stopped", text: outcome.text });
      return outcome;
    }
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
    const note = takeNote();
    const withNote = (outcome: ToolOutcome): ToolOutcome =>
      note === undefined ? outcome : { ...outcome, text: `${outcome.text}\n\n${pauseNote(note)}` };
    const stopped = (): ToolOutcome => {
      const outcome = { text: "Stopped.", isError: true };
      queue.push({ type: "step", tool: name, input, status: "stopped", text: outcome.text });
      return outcome;
    };
    const tool = byName.get(name);
    if (tool === undefined) {
      const outcome = withNote({ text: `Unknown tool "${name}".`, isError: true });
      queue.push({ type: "step", tool: name, input, status: "failed", text: outcome.text });
      return outcome;
    }
    const problem = validateInput(tool.inputSchema, input);
    if (problem !== null) {
      const outcome = withNote({ text: `Invalid input for ${name}: ${problem}`, isError: true });
      queue.push({ type: "step", tool: name, input, status: "failed", text: outcome.text });
      return outcome;
    }
    const decision = gate(tool, { locked: options.locked });
    if (decision === "refuse") {
      const outcome = withNote({ text: "Unlock to do this.", isError: true });
      queue.push({ type: "step", tool: name, input, status: "refused", text: outcome.text });
      return outcome;
    }
    if (signal?.aborted) return stopped();
    if (tool.prepare !== undefined) {
      const ready = await tool.prepare(options.env, input).catch((error: unknown) => ({ error: error instanceof Error ? error.message : String(error) }));
      if ("error" in ready) {
        const outcome = withNote({ text: ready.error, isError: true });
        queue.push({ type: "step", tool: name, input, status: "failed", text: outcome.text });
        return outcome;
      }
      input = ready.input;
    }
    if (signal?.aborted) return stopped();
    if (decision === "confirm") {
      queue.push({ type: "confirm", tool: name, input });
      let accepted = false;
      try {
        accepted = await confirmation(options.confirm(tool, input), signal);
      } catch {
        accepted = false;
      }
      if (signal?.aborted) return stopped();
      if (!accepted) {
        const outcome = withNote({ text: "The person did not confirm.", isError: true });
        queue.push({ type: "step", tool: name, input, status: "declined", text: outcome.text });
        return outcome;
      }
    }
    if (signal?.aborted) return stopped();
    queue.push({ type: "step", tool: name, input, status: "running", text: "" });
    const outcome = await executeTool(tool, options.env, input, signal === undefined ? undefined : { signal });
    steps.push({
      id: nextStepId++,
      tool: name,
      input,
      text: outcome.text,
      isError: outcome.isError === true,
      ...(outcome.undo === undefined ? {} : { undo: outcome.undo }),
      ...(tool.source === undefined ? {} : { source: tool.source }),
    });
    const before = byName;
    if (typeof options.tools === "function") await refresh();
    queue.push({ type: "step", tool: name, input, status: outcome.isError === true ? "failed" : "done", text: outcome.text });
    if (outcome.undo !== undefined) lastUndo = outcome.undo;
    const change = changeNote(before, byName);
    const answered = withNote(change === "" ? outcome : { ...outcome, text: `${outcome.text}\n\n${change}` });
    return answered;
  };

  queue.push({ type: "heard", text: options.text });
  const drive = (async (): Promise<void> => {
    let iterator: AsyncIterator<ModelEvent> | undefined;
    let aborted = false;
    try {
      if (signal?.aborted) {
        aborted = true;
      } else {
        await refresh();
        if (signal?.aborted) {
          aborted = true;
        } else {
          const pointed = options.pointed === undefined ? "" : thingContext(options.pointed, options.things);
          const modelText = [options.text, options.context ?? "", pointed].filter((part, index) => index === 0 || part.length > 0).join("\n\n");
          iterator = options.model.turn(modelText, () => current, runTool, signal === undefined ? undefined : { signal })[Symbol.asyncIterator]();
          while (!signal?.aborted) {
            const next = await nextOrAbort(iterator, signal);
            if (next === ABORTED) {
              aborted = true;
              break;
            }
            if (next.done) {
              iterator = undefined;
              break;
            }
            const event = next.value;
            if (event.type === "text") queue.push({ type: "text", text: event.text });
            else if (event.type === "error") queue.push({ type: "error", message: event.message });
            else if (event.type === "done") {
              stopIterator(iterator);
              iterator = undefined;
              break;
            }
          }
          if (signal?.aborted) aborted = true;
        }
      }
    } catch (error) {
      if (signal?.aborted) aborted = true;
      else queue.push({ type: "error", message: error instanceof Error ? error.message : String(error) });
    } finally {
      if (iterator !== undefined) stopIterator(iterator);
      if (aborted || signal?.aborted) queue.push({ type: "stopped" });
      const done: TurnEvent = {
        type: "done",
        answeredBy: options.model.answeredBy,
        steps: [...steps],
        ...(lastUndo === undefined ? {} : { undo: lastUndo }),
      };
      queue.push(done);
      queue.close();
    }
  })();

  for await (const event of queue.events) yield event;
  await drive;
};

/** What undoing a turn's steps achieved, newest first. */
export interface UndoStepsResult {
  undone: StepRecord[];
  couldNot: StepRecord[];
}

/**
 * Run each step's undo through its tool, newest first, and answer which were undone and which
 * could not be (no undo, its tool is gone, or the undo failed).
 */
/**
 * Whether a step without an undo left something behind for Undo all to name: not a read, not a
 * step that failed, and not a call of the tool the other steps undo with (the model undoing its own
 * step, which Undo all goes past anyway).
 */
const leftBehind = (step: StepRecord, tools: readonly Tool[], undoTools: ReadonlySet<string>): boolean => {
  if (step.isError || undoTools.has(step.tool)) return false;
  return tools.find((entry) => entry.name === step.tool)?.readOnly !== true;
};

export const undoSteps = async (
  steps: readonly StepRecord[],
  tools: readonly Tool[],
  env: Environment,
): Promise<UndoStepsResult> => {
  const undone: StepRecord[] = [];
  const couldNot: StepRecord[] = [];
  const undoTools = new Set(steps.flatMap((step) => (step.undo === undefined ? [] : [step.undo.tool])));
  for (let position = steps.length - 1; position >= 0; position -= 1) {
    const step = steps[position];
    if (step === undefined) continue;
    if (step.undo === undefined) {
      if (!leftBehind(step, tools, undoTools)) continue;
      couldNot.push(step);
      continue;
    }
    const tool = tools.find((entry) => entry.name === step.undo?.tool);
    if (tool === undefined) {
      couldNot.push(step);
      continue;
    }
    const outcome = await executeTool(tool, env, step.undo.input);
    if (outcome.isError === true) couldNot.push(step);
    else undone.push(step);
  }
  return { undone, couldNot };
};

/** The later steps that can be undone, newest first, for a correction to replay after them. */
export const stepsToUndoAfter = (steps: readonly StepRecord[], index: number): StepRecord[] => {
  const out: StepRecord[] = [];
  for (let position = steps.length - 1; position > index; position -= 1) {
    const step = steps[position];
    if (step?.undo !== undefined) out.push(step);
  }
  return out;
};

/** What a corrected step tells the model for the new turn. */
export interface CorrectionTextOptions {
  request: string;
  steps: readonly StepRecord[];
  /** The corrected step's position in `steps`. */
  index: number;
  corrected: string;
}

/**
 * The words for a new turn after the person corrected one step's line: the original request, the
 * steps before it done and not to repeat, the corrected outcome as the person's correction to go
 * on from, and the later steps that cannot be undone named as already done.
 */
export const correctionText = (options: CorrectionTextOptions): string => {
  const before = options.index > 0 ? options.steps.slice(0, options.index) : [];
  const target = options.index >= 0 ? options.steps[options.index] : undefined;
  const after = options.index >= 0 ? options.steps.slice(options.index + 1) : [];
  const couldNotUndo = after.filter((step) => step.undo === undefined);
  const describe = (step: StepRecord): string => `${step.tool} ${JSON.stringify(step.input)}: ${step.text}`;
  const lines: string[] = [`The person asked: "${options.request}"`];
  if (before.length > 0) {
    lines.push("These steps are done; do not repeat them:");
    for (const step of before) lines.push(`- ${describe(step)}`);
  }
  if (target !== undefined) {
    lines.push(`The step being corrected was ${describe(target)}.`);
    lines.push(`It is the person's correction; go on from this as its outcome: "${options.corrected}".`);
  } else {
    lines.push(`It is the person's correction; go on from this outcome: "${options.corrected}".`);
  }
  if (couldNotUndo.length > 0) {
    lines.push("These later steps are already done and cannot be undone; never repeat them:");
    for (const step of couldNotUndo) lines.push(`- ${describe(step)}`);
  }
  return lines.join("\n");
};
