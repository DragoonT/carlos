/**
 * @file The Lightcode app's pure pieces: parsing what the host answers, the labels a session, a
 * computer and a request show, grouping and sorting the list, reading a question or a plan, and
 * the route and selection helpers the views and tests share.
 */

/**
 * @typedef {{ id: string, name: string, online: boolean, lastSeenMs: number, error: string }} Computer
 * @typedef {{ key: string, computer: string, live: boolean, pid: number, folder: string, project: string, projectName: string, agent: string, harness: string, session: string, device: string, state: string, title: string, task: string, turns: number, outcome: string, assistant: boolean, model: string, costUsd: number, contextUsed: number, contextSize: number, activity: string, activitySince: number, lastActivity: string, startedMs: number, updatedMs: number, endedMs: number, ended: boolean }} SessionSummary
 * @typedef {{ session: string, computer: string, id: string, category: string, name: string, summary: string, detail: string, questions: string, choices: string[], openedMs: number }} OpenRequest
 * @typedef {{ id: string, kind: string, at: number, [key: string]: unknown }} TranscriptRow
 * @typedef {{ revision: number, seq: number, rows: TranscriptRow[], hasMore: boolean, lastRowId: string }} TranscriptWindow
 * @typedef {{ computer: string, id: string, category: string, name: string, summary: string, detail: string, questions: string, choices: string[], openedMs: number }} RequestInput
 * @typedef {{ optionLabel: string, optionDescription: string }} QuestionOption
 * @typedef {{ question: string, header: string, multi: boolean, options: QuestionOption[] }} Question
 * @typedef {{ oldStart: number, newStart: number, lines: string[] }} PatchHunk
 * @typedef {{ text: string, state: string }} Todo
 * @typedef {{ name: string, task: string, status: string, model: string, calls: number, durationMs: number, children: TranscriptRow[] }} SubagentInfo
 */

/** @param {unknown} value @returns {string} */
export const stringOf = (value) => (typeof value === "string" ? value : "");

/** @param {unknown} value @returns {number} */
export const numberOf = (value) => (typeof value === "number" && Number.isFinite(value) ? value : 0);

/** @param {unknown} value @returns {Record<string, unknown> | null} */
export const recordOf = (value) => (value !== null && typeof value === "object" && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : null);

/** @param {unknown} value @returns {unknown[]} */
export const listOf = (value) => (Array.isArray(value) ? value : []);

/** @param {unknown} value @param {number} [now] @returns {string} */
export const formatAge = (value, now = Date.now()) => {
  const at = numberOf(value);
  if (at <= 0) return "";
  const diff = Math.max(0, now - at);
  if (diff < 60000) return "just now";
  if (diff < 3600000) return Math.floor(diff / 60000) + " min";
  if (diff < 86400000) return Math.floor(diff / 3600000) + " h";
  return Math.floor(diff / 86400000) + " d";
};

/** @param {unknown} value @param {number} [now] @returns {string} */
export const formatAgo = (value, now = Date.now()) => {
  const age = formatAge(value, now);
  if (age.length === 0) return "";
  return age === "just now" ? age : age + " ago";
};

/** @param {number} value @returns {string} */
export const formatClock = (value) => {
  if (!Number.isFinite(value) || value <= 0) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0");
};

/** @param {number} value @param {number} [now] @returns {string} */
export const formatSync = (value, now = Date.now()) => {
  if (!Number.isFinite(value) || value <= 0) return "synced now";
  if (now - value < 60000) return "synced now";
  return "synced " + formatClock(value);
};

/** @param {unknown} value @returns {string} */
export const formatCost = (value) => {
  const cost = numberOf(value);
  if (cost <= 0) return "$0.00";
  return "$" + cost.toFixed(2);
};

/** @param {unknown} ms @returns {string} */
export const formatDuration = (ms) => {
  const value = Math.max(0, numberOf(ms));
  if (value < 1000) return Math.round(value) + " ms";
  if (value < 60000) return Math.round(value / 1000) + " s";
  const minutes = Math.floor(value / 60000);
  const seconds = Math.round((value % 60000) / 1000);
  return minutes + " m " + seconds + " s";
};

/** @param {SessionSummary} session @returns {number} */
export const contextPercent = (session) => {
  if (session.contextSize <= 0) return 0;
  const value = Math.round((session.contextUsed / session.contextSize) * 100);
  return Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
};

/** @param {unknown} value @returns {Computer | null} */
export const parseComputer = (value) => {
  const record = recordOf(value);
  if (record === null) return null;
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  const name = stringOf(record["name"]) || id;
  return {
    id,
    name,
    online: record["online"] !== false,
    lastSeenMs: numberOf(record["lastSeenMs"]),
    error: stringOf(record["error"]),
  };
};

/** @param {unknown} value @returns {SessionSummary | null} */
export const parseSession = (value) => {
  const record = recordOf(value);
  if (record === null) return null;
  const key = stringOf(record["key"]);
  if (key.length === 0) return null;
  const state = stringOf(record["state"]);
  const ended = record["ended"] === true || state === "ended";
  return {
    key,
    computer: stringOf(record["computer"]),
    live: record["live"] === true,
    pid: numberOf(record["pid"]),
    folder: stringOf(record["folder"]),
    project: stringOf(record["project"]),
    projectName: stringOf(record["projectName"]),
    agent: stringOf(record["agent"]),
    harness: stringOf(record["harness"]),
    session: stringOf(record["session"]),
    device: stringOf(record["device"]),
    state,
    title: stringOf(record["title"]),
    task: stringOf(record["task"]),
    turns: numberOf(record["turns"]),
    outcome: stringOf(record["outcome"]),
    assistant: record["assistant"] === true,
    model: stringOf(record["model"]),
    costUsd: numberOf(record["costUsd"]),
    contextUsed: numberOf(record["contextUsed"]),
    contextSize: numberOf(record["contextSize"]),
    activity: stringOf(record["activity"]),
    activitySince: numberOf(record["activitySince"]),
    lastActivity: stringOf(record["lastActivity"]),
    startedMs: numberOf(record["startedMs"]),
    updatedMs: numberOf(record["updatedMs"]),
    endedMs: numberOf(record["endedMs"]),
    ended,
  };
};

/** @param {unknown} value @param {string} [computer] @returns {OpenRequest | null} */
export const parseRequest = (value, computer = "") => {
  const record = recordOf(value);
  if (record === null) return null;
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  const rawChoices = listOf(record["choices"]);
  const choices = rawChoices.map((choice) => stringOf(choice)).filter((choice) => choice.length > 0);
  return {
    session: stringOf(record["session"]),
    computer: stringOf(record["computer"]) || computer,
    id,
    category: stringOf(record["category"]),
    name: stringOf(record["name"]),
    summary: stringOf(record["summary"]),
    detail: stringOf(record["detail"]),
    questions: stringOf(record["questions"]) || "[]",
    choices,
    openedMs: numberOf(record["openedMs"]),
  };
};

/** @param {unknown} text @returns {Question[]} */
export const parseQuestions = (text) => {
  const raw = typeof text === "string" ? text.trim() : "";
  if (raw.length === 0 || raw === "[]") return [];
  /** @type {unknown} */
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  const questions = [];
  for (const item of listOf(parsed)) {
    const record = recordOf(item);
    if (record === null) continue;
    const question = stringOf(record["question"]);
    if (question.length === 0) continue;
    const options = [];
    for (const option of listOf(record["options"])) {
      if (typeof option === "string") {
        if (option.length > 0) options.push({ optionLabel: option, optionDescription: "" });
        continue;
      }
      const entry = recordOf(option);
      if (entry === null) continue;
      const label = stringOf(entry["label"]);
      if (label.length === 0) continue;
      options.push({ optionLabel: label, optionDescription: stringOf(entry["description"]) || stringOf(entry["detail"]) });
    }
    questions.push({
      question,
      header: stringOf(record["header"]),
      multi: record["multi"] === true,
      options,
    });
  }
  return questions;
};

/** @param {string} detail @returns {string[]} */
export const parsePlanSteps = (detail) => {
  const lines = detail.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
  return lines.map((line) => line.replace(/^(?:\d+[.)]|[-*])\s+/, "").trim()).filter((line) => line.length > 0);
};

/** @param {string} raw @returns {string} */
export const choiceLabel = (raw) => {
  const value = raw.trim();
  const key = value.toLowerCase();
  if (key.includes("always") || key.includes("session") || key.includes("forever")) return "Allow always";
  if (key.includes("once") || key.includes("allow")) return "Allow once";
  if (key.includes("deny") || key.includes("reject") || key.includes("block") || key === "no") return "Deny";
  return value;
};

/** @param {OpenRequest} request @returns {Array<{ value: string, label: string }>} */
export const permissionChoices = (request) => {
  const raw = request.choices.length > 0 ? request.choices : ["Allow once", "Allow always", "Deny"];
  return raw.map((value) => ({ value, label: choiceLabel(value) }));
};

/** @param {boolean} multi @param {string[]} current @param {string} value @returns {string[]} */
export const pickLabels = (multi, current, value) => {
  if (!multi) return [value];
  return current.includes(value) ? current.filter((label) => label !== value) : [...current, value];
};

/**
 * The body the app sends to `computer.answer` for one panel action: the session target, the
 * request id and the host API's fields (`state`, `choice`, `answers`, `message`).
 * @param {OpenRequest} request
 * @param {{ state?: string, choice?: string, answers?: Array<{ question: string, labels: string[], text: string }>, message?: string }} action
 * @returns {{ target: string, id: string, state?: string, choice?: string, answers?: Array<{ question: string, labels: string[], text: string }>, message?: string }}
 */
export const answerBody = (request, action) => {
  /** @type {{ target: string, id: string, state?: string, choice?: string, answers?: Array<{ question: string, labels: string[], text: string }>, message?: string }} */
  const body = { target: request.session, id: request.id };
  if (action.state !== undefined) body.state = action.state;
  if (action.choice !== undefined) body.choice = action.choice;
  if (action.answers !== undefined) body.answers = action.answers;
  if (action.message !== undefined) body.message = action.message;
  return body;
};

/** @param {unknown} value @returns {{ delivered: boolean, queued: boolean, why: string }} */
export const parseSendAnswer = (value) => {
  const record = recordOf(value);
  if (record === null) return { delivered: false, queued: false, why: "" };
  return {
    delivered: record["delivered"] === true,
    queued: record["queued"] === true,
    why: stringOf(record["why"]),
  };
};

/** @param {unknown} value @returns {{ ok: boolean, why: string }} */
export const parseAnswer = (value) => {
  const record = recordOf(value);
  if (record === null) return { ok: false, why: "" };
  return {
    ok: record["ok"] === true,
    why: stringOf(record["why"]),
  };
};

/** @param {string} agent @returns {string} */
export const agentInitial = (agent) => {
  const value = agent.trim();
  if (value.length === 0) return "?";
  const key = value.toLowerCase();
  if (key === "codex") return "X";
  if (key === "claude code" || key === "claude") return "C";
  if (key === "opencode") return "O";
  if (key === "light") return "L";
  return value.charAt(0).toUpperCase();
};

/** @param {SessionSummary} session @returns {string} */
export const projectOf = (session) => {
  const named = session.projectName.trim() || session.project.trim();
  if (named.length > 0) return named;
  const folder = session.folder.trim();
  if (folder.length === 0) return "";
  const parts = folder.split("/").filter((part) => part.length > 0);
  return parts.length > 0 ? parts[parts.length - 1] : folder;
};

/** @param {SessionSummary} session @returns {string} */
export const agentLine = (session) => {
  const agent = session.agent.trim() || "Agent";
  const model = session.model.trim();
  return model.length > 0 ? agent + " · " + model : agent;
};

/** @param {SessionSummary} session @returns {boolean} */
export const isEnded = (session) => session.ended === true || session.state === "ended";

/** @param {SessionSummary} session @param {OpenRequest | null} [request] @returns {boolean} */
export const isWaiting = (session, request = null) => !isEnded(session) && (request !== null || session.state === "waiting");

/** @param {SessionSummary} session @param {OpenRequest | null} [request] @returns {"waiting" | "working" | "idle" | "ended" | "error"} */
export const stateKey = (session, request = null) => {
  if (isEnded(session)) return "ended";
  if (isWaiting(session, request)) return "waiting";
  const state = session.state.toLowerCase();
  if (state === "working" || state === "running" || state === "active") return "working";
  if (state === "error" || state === "failed") return "error";
  return "idle";
};

/** @param {SessionSummary} session @param {OpenRequest | null} [request] @returns {string} */
export const rowStateLabel = (session, request = null) => {
  const key = stateKey(session, request);
  if (key === "ended") return "Ended";
  if (key === "waiting") return "Waiting for you";
  if (key === "working") return "Working";
  if (key === "error") return "Failed";
  return "Idle";
};

/** @param {SessionSummary} session @param {OpenRequest | null} [request] @param {boolean} [offline] @returns {string} */
export const headerStateLabel = (session, request = null, offline = false) => {
  if (offline && !isEnded(session)) return "Out of reach";
  const key = stateKey(session, request);
  if (key === "ended") return "Ended";
  if (key === "waiting") return "Waiting for you";
  if (key === "working") return "Working on a turn";
  if (key === "error") return "Failed";
  return "Idle";
};

/** @param {SessionSummary} session @param {OpenRequest | null} [request] @returns {string} */
export const activityOf = (session, request = null) => {
  if (request !== null && !isEnded(session)) {
    const summary = (request.summary.trim() || request.name.trim());
    if (request.category === "permission") {
      if (summary.length === 0) return "Wants to run a command";
      return /^wants to/i.test(summary) ? summary : "Wants to run " + summary;
    }
    if (summary.length === 0) return request.category === "plan" ? "Wants you to approve a plan" : "Asks a question";
    return /^asks:/i.test(summary) ? summary : "Asks: " + summary;
  }
  if (isEnded(session)) {
    const endedMs = session.endedMs;
    return endedMs > 0 ? "Finished · " + formatClock(endedMs) : "Ended";
  }
  const key = stateKey(session, null);
  const activity = session.activity.trim();
  if (key === "working") {
    if (activity.length > 0) return activity;
    if (session.lastActivity.trim().length > 0) return "Last: " + session.lastActivity.trim();
    return "Working";
  }
  if (session.lastActivity.trim().length > 0) return "Last: " + session.lastActivity.trim();
  return "Idle";
};

/** @param {OpenRequest} request @returns {string} */
export const requestLabel = (request) => {
  const category = request.category.trim();
  if (category === "permission") return "permission request";
  if (category === "question") return "question";
  if (category === "plan") return "plan";
  if (category === "access") return "access request";
  return category.length > 0 ? category + " request" : "request";
};

/** @param {SessionSummary} session @param {OpenRequest[]} requests @returns {OpenRequest | null} */
export const requestFor = (session, requests) =>
  requests.find((request) => request.session === session.key && (request.computer.length === 0 || request.computer === session.computer)) ?? null;

/**
 * Parse a `computer.transcript` answer into a normalized window, or null when it is not one.
 * @param {unknown} value @returns {TranscriptWindow | null}
 */
export const parseTranscriptWindow = (value) => {
  const record = recordOf(value);
  if (record === null) return null;
  const rows = [];
  for (const item of listOf(record["rows"])) {
    const parsed = parseRow(item);
    if (parsed !== null) rows.push(parsed);
  }
  return {
    revision: numberOf(record["revision"]),
    seq: numberOf(record["seq"]),
    rows,
    hasMore: record["hasMore"] === true,
    lastRowId: stringOf(record["lastRowId"]) || (rows.length > 0 ? rows[rows.length - 1].id : ""),
  };
};

/** @param {unknown} value @returns {TranscriptRow | null} */
export const parseRow = (value) => {
  const record = recordOf(value);
  if (record === null) return null;
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  const rawKind = stringOf(record["kind"]);
  const kind = rawKind.length > 0 ? rawKind : stringOf(record["role"]).length > 0 ? "message" : "";
  if (!["message", "tool", "notice", "plan", "subagent", "request"].includes(kind)) return null;
  return {
    ...record,
    id,
    kind,
    at: numberOf(record["at"]),
  };
};

/** @param {unknown} value @returns {PatchHunk[]} */
export const parsePatch = (value) => {
  const raw = Array.isArray(value) ? value : value === null || value === undefined ? [] : [value];
  const hunks = [];
  for (const item of raw) {
    const record = recordOf(item);
    if (record === null) continue;
    const lines = [];
    for (const line of listOf(record["lines"]))
      if (typeof line === "string") lines.push(line);
      else {
        const entry = recordOf(line);
        if (entry !== null) lines.push(stringOf(entry["text"]) || stringOf(entry["value"]));
      }
    if (lines.length === 0) continue;
    hunks.push({
      oldStart: numberOf(record["oldStart"]),
      newStart: numberOf(record["newStart"]),
      lines,
    });
  }
  return hunks;
};

/** @param {unknown} value @returns {Todo[]} */
export const parseTodos = (value) => {
  const todos = [];
  for (const item of listOf(value)) {
    if (typeof item === "string") {
      if (item.trim().length > 0) todos.push({ text: item.trim(), state: "todo" });
      continue;
    }
    const record = recordOf(item);
    if (record === null) continue;
    const text = stringOf(record["text"]) || stringOf(record["content"]) || stringOf(record["title"]);
    if (text.trim().length === 0) continue;
    const rawState = stringOf(record["state"]) || stringOf(record["status"]);
    const done = record["done"] === true || record["completed"] === true || rawState === "done" || rawState === "completed";
    const now = rawState === "now" || rawState === "active" || rawState === "in_progress" || rawState === "doing";
    todos.push({ text: text.trim(), state: done ? "done" : now ? "now" : "todo" });
  }
  return todos;
};

/** @param {TranscriptRow} row @returns {SubagentInfo} */
export const subagentOf = (row) => {
  const nested = recordOf(row["subagent"]);
  const raw = nested ?? row;
  const agent = stringOf(raw["agent"]) || stringOf(raw["agentType"]);
  const toolName = stringOf(raw["name"]) || stringOf(row["name"]);
  const name = agent || toolName || "Subagent";
  const task = stringOf(raw["summary"]) || stringOf(raw["task"]) || stringOf(raw["agentTask"]) || stringOf(row["summary"]);
  const status = stringOf(raw["status"]) || stringOf(row["status"]) || "done";
  const model = stringOf(raw["model"]);
  const calls = numberOf(raw["callCount"]) || numberOf(raw["calls"]) || numberOf(raw["toolCalls"]) || numberOf(raw["count"]);
  const durationMs = numberOf(raw["durationMs"]) || numberOf(raw["duration"]);
  const rawChildren = listOf(raw["children"] !== undefined ? raw["children"] : row["children"]);
  const children = [];
  for (const child of rawChildren) {
    const parsed = parseRow(child);
    if (parsed !== null) children.push(parsed);
  }
  return { name, task, status, model, calls, durationMs, children };
};

/** @param {TranscriptRow} row @returns {string} */
export const verbOf = (row) => {
  const name = stringOf(row["name"]).trim();
  const category = stringOf(row["category"]).trim().toLowerCase();
  if (["Search", "Run", "Edit", "Read", "Write", "Plan", "Bash", "Grep", "Glob", "Task", "Subagent"].includes(name)) return name;
  if (category === "search" || category === "grep" || category === "glob") return "Search";
  if (category === "run" || category === "execute" || category === "shell" || category === "command" || category === "bash") return "Run";
  if (category === "edit" || category === "write" || category === "patch") return "Edit";
  if (category === "read" || category === "open") return "Read";
  if (category === "plan" || category === "todo") return "Plan";
  if (category === "agent" || category === "subagent") return "Subagent";
  return name.length > 0 ? name : "Tool";
};

/** @param {TranscriptRow} row @returns {string} */
export const rowText = (row) => stringOf(row["text"]);

/** @param {TranscriptRow} row @returns {string} */
export const rowSummary = (row) => stringOf(row["summary"]) || stringOf(row["name"]);

/** @param {TranscriptRow} row @returns {"done" | "running" | "error"} */
export const toolStatus = (row) => {
  const status = stringOf(row["status"]).toLowerCase();
  if (status === "error" || status === "failed" || status === "failure") return "error";
  if (status === "running" || status === "working" || status === "active" || status === "pending" || status === "queued") return "running";
  return "done";
};

/** @param {TranscriptRow} row @returns {string} */
export const toolResultText = (row) => {
  const result = recordOf(row["result"]);
  if (result !== null) return stringOf(result["text"]);
  return stringOf(row["result"]);
};

/** @param {TranscriptRow} row @returns {{ isError: boolean, truncated: boolean }} */
export const toolResultFlags = (row) => {
  const result = recordOf(row["result"]);
  if (result === null) return { isError: false, truncated: false };
  return { isError: result["isError"] === true, truncated: result["truncated"] === true };
};

/** @param {TranscriptRow} row @returns {string} */
export const toolInputText = (row) => {
  const input = row["input"];
  if (input === null || input === undefined) return "";
  if (typeof input === "string") return input;
  const record = recordOf(input);
  if (record !== null) {
    const command = stringOf(record["command"]);
    if (command.length > 0) return command;
  }
  try {
    return JSON.stringify(input, null, 2);
  } catch {
    return String(input);
  }
};

/** @param {string} summary @param {PatchHunk[]} hunks @returns {string} */
export const patchStat = (summary, hunks) => {
  let added = 0;
  let removed = 0;
  for (const hunk of hunks)
    for (const line of hunk.lines) {
      if (line.startsWith("+++") || line.startsWith("---")) continue;
      if (line.startsWith("+")) added += 1;
      else if (line.startsWith("-")) removed += 1;
    }
  const parts = [];
  if (added > 0) parts.push("+" + String(added));
  if (removed > 0) parts.push("−" + String(removed));
  return parts.join(" ") || summary;
};

/** @param {PatchHunk} hunk @returns {Array<{ kind: "add" | "del" | "ctx", text: string }>} */
export const diffLines = (hunk) =>
  hunk.lines.map((text) => {
    if (text.startsWith("+++") || text.startsWith("---")) return { kind: /** @type {const} */ ("ctx"), text };
    if (text.startsWith("+")) return { kind: /** @type {const} */ ("add"), text };
    if (text.startsWith("-")) return { kind: /** @type {const} */ ("del"), text };
    return { kind: /** @type {const} */ ("ctx"), text };
  });

/** @param {Computer[]} computers @param {SessionSummary[]} sessions @param {OpenRequest[]} requests @returns {Array<{ computer: Computer, sessions: SessionSummary[] }>} */
export const groupSessions = (computers, sessions, requests) => {
  /** @type {Array<{ computer: Computer, sessions: SessionSummary[] }>} */
  const groups = computers.map((computer) => ({ computer, sessions: [] }));
  const byId = new Map(groups.map((group) => [group.computer.id, group]));
  for (const session of sessions) {
    const group = byId.get(session.computer);
    if (group !== undefined) group.sessions.push(session);
  }
  for (const group of groups) group.sessions.sort((left, right) => compareSessions(left, right, requests));
  return groups;
};

/**
 * A session's place in the list: waiting first, then the most recently updated.
 * @param {SessionSummary} left
 * @param {SessionSummary} right
 * @param {OpenRequest[]} requests
 * @returns {number}
 */
export const compareSessions = (left, right, requests) => {
  const leftWaiting = isWaiting(left, requestFor(left, requests));
  const rightWaiting = isWaiting(right, requestFor(right, requests));
  if (leftWaiting !== rightWaiting) return leftWaiting ? -1 : 1;
  const leftTime = left.updatedMs || left.endedMs || left.startedMs;
  const rightTime = right.updatedMs || right.endedMs || right.startedMs;
  if (leftTime !== rightTime) return rightTime - leftTime;
  return left.key.localeCompare(right.key);
};

/** @param {string} computer @param {string} key @returns {string} */
export const sessionRoute = (computer, key) => "/session/" + encodeURIComponent(computer) + "/" + encodeURIComponent(key);

/** @param {unknown} value @returns {string} */
export const safeDecode = (value) => {
  const text = stringOf(value);
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
};

/** @param {SessionSummary[]} sessions @param {string} computer @param {string} key @returns {SessionSummary | null} */
export const findSession = (sessions, computer, key) =>
  sessions.find((session) => session.key === key && (session.computer.length === 0 || session.computer === computer)) ?? null;

/** @param {Computer[]} computers @param {string} id @returns {Computer | null} */
export const findComputer = (computers, id) => computers.find((computer) => computer.id === id) ?? null;

/** @param {number} count @param {string} one @param {string} [many] @returns {string} */
const plural = (count, one, many) => (count === 1 ? one : (many ?? one + "s"));

/** @param {number} count @returns {string} */
const countText = (count) => String(count);

/**
 * The line under "sessions": the loading, error, empty or counts/subtitle the list shows.
 * @param {{ computers: Computer[], sessions: SessionSummary[], requests: OpenRequest[], status: string, now?: number }} state
 * @returns {string}
 */
export const listSubtitle = ({ computers, sessions, requests, status, now = Date.now() }) => {
  if (status === "loading") return "Asking carlOS’s AI host for your computers…";
  if (status === "error") {
    const names = computers.map((computer) => computer.name);
    if (names.length === 0) return "The AI host is not answering.";
    if (names.length === 1) return names[0] + " is not reachable right now.";
    return names.slice(0, -1).join(", ") + " and " + names[names.length - 1] + " are not reachable right now.";
  }
  if (status === "empty") return "Nothing to show until one is paired.";
  const offline = computers.filter((computer) => !computer.online);
  if (offline.length > 0) {
    const parts = [];
    for (const computer of computers)
      if (computer.online) parts.push(computer.name + " reachable");
      else parts.push(computer.name + " out of reach · last seen " + (formatClock(computer.lastSeenMs) || "unknown"));
    const lastSeen = Math.max(...offline.map((computer) => computer.lastSeenMs));
    if (offline.length > 1 && lastSeen > 0) return parts.join(" · ") + " · last seen " + formatClock(lastSeen);
    return parts.join(" · ");
  }
  const waiting = sessions.filter((session) => isWaiting(session, requestFor(session, requests))).length;
  const computerCount = computers.length;
  const sessionCount = sessions.length;
  const base = countText(computerCount) + " " + plural(computerCount, "computer") + " · " + countText(sessionCount) + " " + plural(sessionCount, "session");
  if (waiting > 0) return base + " · " + countText(waiting) + " need you";
  const ended = sessions.filter((session) => isEnded(session));
  if (ended.length > 0 && ended.length === sessions.length) {
    const endedMs = Math.max(...ended.map((session) => session.endedMs || session.updatedMs || 0));
    if (endedMs > 0) return base + " · ended " + formatAgo(endedMs, now);
  }
  return base;
};

/** @param {Computer} computer @returns {string} */
export const computerName = (computer) => computer.name;

/** @param {Computer} computer @returns {string} */
export const computerMeta = (computer) => {
  if (computer.online) return "Reachable";
  const seen = formatClock(computer.lastSeenMs);
  return "Out of reach" + (seen.length > 0 ? " · last seen " + seen : "");
};

/** @param {Computer | null} computer @returns {string} */
export const computerLabel = (computer) => (computer === null ? "" : computer.name);
