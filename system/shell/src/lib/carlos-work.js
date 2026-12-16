/**
 * @file Carlos at work: the words the strip and the ended face show — a tool's name as a person
 * reads it, a step's outcome and where it ran, the strip's step count and short previous outcome,
 * and the note a take-over sends to the model. No DOM, no signals.
 */
import { t } from "@lightstart/i18n";

/** @import { StepRecord, ToolSource } from "@carlos/ai" */
/** @import { TurnEvent } from "@carlos/ai" */
/** @typedef {Extract<TurnEvent, { type: "step" }>} Step */

/** @param {string} key @param {string} fallback @param {Record<string, string | number>} [params] @returns {string} */
export const say = (key, fallback, params = {}) => {
  const value = t(key, params);
  if (value !== key) return value;
  return Object.entries(params).reduce((text, [name, replacement]) => text.replaceAll("{" + name + "}", String(replacement)), fallback);
};

/** @param {string} key @param {string} fallback @returns {string} */
export const label = (key, fallback) => say(key, fallback);

/** A tool's name as a person reads it: "set_brightness" as "set brightness". @param {string} name @returns {string} */
export const toolWord = (name) => label("carlos.tool." + name, name.replaceAll("_", " ").replace(/\s+/g, " ").trim());

/**
 * A step's line: its own result, or its state while it has no text yet.
 * @param {string} status
 * @param {string} text
 * @returns {string}
 */
export const stepText = (status, text) => {
  if (status === "running") return label("carlos.running", "working");
  if (status === "refused") return label("carlos.refused", "unlock to do this");
  if (status === "declined") return label("carlos.declined", "not confirmed");
  if (status === "stopped") return label("carlos.notDone", "Not done");
  return text.length > 0 ? text : label("carlos.done", "Done");
};

/**
 * The host of a site's or untrusted app's origin, or its id when it is not a URL.
 * @param {string} origin
 * @returns {string}
 */
export const hostOf = (origin) => {
  try {
    return new URL(origin).host;
  } catch {
    return origin.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split("/")[0]?.replace(/^[^@]*@/, "") ?? origin;
  }
};

/**
 * Where a step ran: the app's or site's name, or "" for carlOS's own tools.
 * @param {ToolSource | undefined} source
 * @param {string} [appName]
 * @returns {string}
 */
export const sourceWhere = (source, appName = "") => {
  if (source === undefined || source.kind === "built-in") return "";
  if (source.kind === "site") return hostOf(source.origin) || source.id;
  const name = appName.trim();
  if (source.trusted) return name.length > 0 ? name : source.id;
  return hostOf(source.origin) || source.id;
};

/**
 * The note a take-over sends to the model with the next tool's outcome.
 * @param {string} where
 * @returns {string}
 */
export const takeOverNote = (where) => `The person changed things in ${where.trim().length > 0 ? where.trim() : "the app"} while you waited; look again before going on.`;

/**
 * The first line of a step's outcome, cut short for the strip.
 * @param {string} text
 * @param {number} [limit]
 * @returns {string}
 */
export const shortOutcome = (text, limit = 56) => {
  const line = text.split("\n")[0]?.trim() ?? "";
  if (line.length <= limit) return line;
  return line.slice(0, limit - 1) + "…";
};

/**
 * The strip's step count and the outcome before the step under way.
 * @param {readonly Step[]} steps
 * @param {{ paused?: boolean, over?: boolean }} [state]
 * @returns {{ stepNumber: number, previous: string, outcome: string }}
 */
export const stripSummary = (steps, state = {}) => {
  const entries = [...steps];
  if (entries.length === 0) return { stepNumber: 0, previous: "", outcome: "" };
  let index = -1;
  for (let at = entries.length - 1; at >= 0; at -= 1) {
    if (entries[at]?.status === "running") {
      index = at;
      break;
    }
  }
  if (state.paused === true || state.over === true) {
    const last = entries[entries.length - 1];
    const outcome = last === undefined ? "" : shortOutcome(last.text);
    return { stepNumber: entries.length, previous: "", outcome };
  }
  if (index >= 0) {
    const previous = entries[index - 1];
    return { stepNumber: index + 1, previous: previous === undefined ? "" : shortOutcome(previous.text), outcome: "" };
  }
  const last = entries[entries.length - 1];
  return { stepNumber: entries.length + 1, previous: last === undefined ? "" : shortOutcome(last.text), outcome: "" };
};

/**
 * The step records the ended face lists: the loop's records when it gave them, else the step events
 * as records so the face still says what ran.
 * @param {readonly StepRecord[]} records
 * @param {readonly Step[]} steps
 * @returns {{ id: number, tool: string, input: unknown, text: string, isError: boolean, status: string, undo?: { tool: string, input: unknown }, source?: ToolSource }[]}
 */
export const endedSteps = (records, steps) => {
  if (records.length > 0)
    return records.map((record) => ({
      ...record,
      status: record.isError ? "failed" : "done",
    }));
  return steps.map((step, index) => ({
    id: index + 1,
    tool: step.tool,
    input: step.input,
    text: step.text,
    isError: step.status === "failed" || step.status === "stopped",
    status: step.status,
  }));
};

/**
 * What a stopped turn did not do: the step that was running or waiting, in words, or that nothing
 * else was done.
 * @param {readonly Step[]} steps
 * @returns {string}
 */
export const notDoneText = (steps) => {
  const pending = steps.filter((step) => step.status === "running" || step.status === "stopped");
  if (pending.length > 0) return pending.map((step) => say("carlos.notDoneStep", "{step} was not done", { step: toolWord(step.tool) })).join(", ");
  return steps.length > 0 ? label("carlos.notDoneNothing", "nothing else") : label("carlos.nothingDone", "nothing was done");
};
