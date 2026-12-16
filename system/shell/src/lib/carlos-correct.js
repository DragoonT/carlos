/**
 * @file Correcting Carlos's lines: which line of the face was tapped (the heard words, a step, or a
 * field of a pending confirmation), what to undo before going on, and the words the next turn runs
 * with. No DOM, no signals; the controller runs the plan and the face draws it.
 */
import { correctionText, stepsToUndoAfter } from "@carlos/ai";

/** @import { StepRecord } from "@carlos/ai" */

/** The id of the person's words in the face. */
export const HEARD_LINE = "heard";
/** The id prefix of a step's line, followed by its position. */
export const STEP_LINE = "step:";
/** The id prefix of a pending confirmation field, followed by its key. */
export const PENDING_LINE = "pending:";

/**
 * The id of a step's line.
 * @param {number} index
 * @returns {string}
 */
export const stepLineId = (index) => STEP_LINE + String(index);

/**
 * The id of a pending confirmation's field line.
 * @param {string} key
 * @returns {string}
 */
export const pendingLineId = (key) => PENDING_LINE + key;

/**
 * What a line id names, or null when it names nothing this module knows.
 * @param {string} id
 * @returns {{ kind: "heard" } | { kind: "step", index: number } | { kind: "pending", key: string } | null}
 */
export const parseLineId = (id) => {
  if (id === HEARD_LINE) return { kind: "heard" };
  if (id.startsWith(STEP_LINE)) {
    const index = Number(id.slice(STEP_LINE.length));
    return Number.isInteger(index) && index >= 0 ? { kind: "step", index } : null;
  }
  if (id.startsWith(PENDING_LINE)) {
    const key = id.slice(PENDING_LINE.length);
    return key.length > 0 ? { kind: "pending", key } : null;
  }
  return null;
};

/**
 * What correcting a line asks for: the steps to undo first, the text the next turn runs with, the
 * words the face keeps showing, and the corrected text itself. Null when the line or its step is gone.
 * @param {{ request: string, steps: readonly StepRecord[], lineId: string, corrected: string }} options
 * @returns {{
 *   kind: "heard" | "step" | "pending",
 *   undo: StepRecord[],
 *   text: string,
 *   heard: string,
 *   corrected: string,
 *   index?: number,
 *   key?: string,
 *   tool?: string,
 * } | null}
 */
export const correctionPlan = ({ request, steps, lineId, corrected }) => {
  const id = parseLineId(lineId);
  if (id === null) return null;
  const value = corrected.trim();
  if (id.kind === "pending") {
    return { kind: "pending", undo: [], text: value, heard: request, corrected: value, key: id.key };
  }
  if (id.kind === "heard") {
    return {
      kind: "heard",
      undo: [...steps],
      text: value,
      heard: value,
      corrected: value,
    };
  }
  const target = steps[id.index];
  if (target === undefined) return null;
  return {
    kind: "step",
    undo: stepsToUndoAfter(steps, id.index),
    text: correctionText({ request, steps, index: id.index, corrected: value }),
    heard: request,
    corrected: value,
    index: id.index,
    tool: target.tool,
  };
};
