/**
 * @file The sessions request bodies the AI host's `/v1/sessions` and sealed `/v2/sessions`
 * routes share: it parses a snapshot, rows, send or answer request, validates every field and
 * forwards it to lightcode's hub, then shapes the host's `{ ok, ... }` answer.
 */
import { realpathSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { isAbsolute, relative, resolve } from "node:path";
import { listOf, num, recordOf, str } from "@lightstart/lib/json.ts";
import { HUB_DID_NOT_ANSWER, HUB_NOT_RUNNING, HubRefusal, type SessionHub } from "./lightcode-hub.ts";

/** The most ended sessions a snapshot asks for. */
export const MAX_SESSION_ENDED = 100;
/** The most sessions a snapshot asks for. */
export const MAX_SESSION_LIMIT = 500;
/** The most transcript rows one page asks for. */
export const MAX_SESSION_ROWS = 200;
/** The longest session key, cursor, request id, label or choice a request may name. */
export const MAX_SESSION_NAME = 300;
/** The longest message text or answer text a request may carry. */
export const MAX_SESSION_TEXT = 16000;
/** The longest choice label or answer text. */
export const MAX_SESSION_MESSAGE = 16000;
/** The longest question text in an answer entry. */
export const MAX_SESSION_QUESTION = 2000;
/** The most answers a question answer may carry, and labels per answer. */
export const MAX_SESSION_ANSWERS = 50;
export const MAX_SESSION_LABELS = 32;
/** The longest text a suggestion request may complete. */
export const MAX_SESSION_SUGGEST = 2000;
/** The most suggestions a suggest answer may carry. */
export const MAX_SESSION_SUGGESTIONS = 100;
/** The longest page name, parent and row a page or item request may name. */
export const MAX_SESSION_PAGE = 100;
export const MAX_SESSION_PARENT = 2000;
export const MAX_SESSION_ROW = 2000;
/** The most offers of each kind and nodes a page answer may carry. */
export const MAX_SESSION_OFFERS = 100;
export const MAX_SESSION_NODES = 500;

/** A parsed snapshot request. */
export interface SnapshotRequest {
  op: "snapshot";
  ended?: number;
  limit?: number;
}

/** A parsed rows request. */
export interface RowsRequest {
  op: "rows";
  target: string;
  before?: string;
  limit?: number;
}

/** The agents a start request may name (empty for the folder's default). */
export const START_AGENTS = Object.freeze(["claude", "codex", "opencode", "light-agent"]);

/** A parsed start request: a new or resumed lightcode session, or the assistant. */
export interface StartRequest {
  op: "start";
  folder: string;
  prompt: string;
  agent: string;
  resume: string;
  assistant: boolean;
}

/** A parsed send request: a user message to a session. */
export interface SendRequest {
  op: "send";
  target: string;
  text: string;
}

/** One question's answer: the question text, the labels picked and any free text. */
export interface AnswerEntry {
  question: string;
  labels: string[];
  text: string;
}

/** A parsed answer request: the user's answer to an open request. */
export interface AnswerRequest {
  op: "answer";
  target: string;
  id: string;
  state: "answered" | "cancelled";
  choice: string;
  answers: AnswerEntry[];
  message: string;
}

/** One rate-limit window an agent last reported: its used percentage (or -1) and reset in epoch seconds (or 0). */
export interface SessionLimitWindow {
  usedPercent: number;
  resetsAt: number;
}

/** An agent's rate-limit windows as the hub's sessions answer carries them. */
export interface SessionLimit {
  agent: string;
  fiveHour: SessionLimitWindow;
  sevenDay: SessionLimitWindow;
  updatedMs: number;
}

/** The approval modes a session may be set to: ask, auto, plan or full. */
export const APPROVAL_MODES = Object.freeze(["ask", "auto", "plan", "full"]);

/** A parsed approval request: the session target and its new approval mode. */
export interface ApprovalRequest {
  op: "approval";
  target: string;
  mode: string;
}

/** A parsed suggest request: the session target and the text to complete. */
export interface SuggestRequest {
  op: "suggest";
  target: string;
  text: string;
}

/** A parsed command request: the session target and the slash command to run. */
export interface CommandRequest {
  op: "command";
  target: string;
  text: string;
}

/** A parsed offers request: the session target. */
export interface OffersRequest {
  op: "offers";
  target: string;
}

/** A parsed page request: the session target, the page and its parent. */
export interface PageRequest {
  op: "page";
  target: string;
  page: string;
  parent: string;
}

/** A parsed item request: the session target, the page and the row. */
export interface ItemRequest {
  op: "item";
  target: string;
  page: string;
  row: string;
}

/** A parsed sessions request. */
export type SessionRequest =
  | SnapshotRequest
  | RowsRequest
  | SendRequest
  | AnswerRequest
  | StartRequest
  | ApprovalRequest
  | SuggestRequest
  | CommandRequest
  | OffersRequest
  | PageRequest
  | ItemRequest;

/** One completion a session's composer would offer: its value, label and detail, and what to ask before taking it ("" for nothing). */
export interface SessionSuggestion {
  value: string;
  label: string;
  detail: string;
  confirm: string;
}

/** One offer a session's app lists: its id, title, value, detail and confirm text. */
export interface SessionOffer {
  id: string;
  title: string;
  value: string;
  detail: string;
  confirm: string;
}

/** One node of a session app's page. */
export interface SessionPageNode {
  id: string;
  label: string;
  detail: string;
  state: string;
  folder: boolean;
  enabled: boolean;
}

/** A route's answer to a sessions request: its HTTP status and JSON body. */
export interface SessionAnswer {
  status: number;
  body: unknown;
}

const finiteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const parseLimitWindow = (value: unknown): SessionLimitWindow | null => {
  const record = recordOf(value);
  if (record === null) return null;
  const usedPercent = record["usedPercent"];
  const resetsAt = record["resetsAt"];
  if (!finiteNumber(usedPercent) || !finiteNumber(resetsAt)) return null;
  return { usedPercent, resetsAt };
};

const parseLimit = (value: unknown): SessionLimit | null => {
  const record = recordOf(value);
  if (record === null) return null;
  const agent = record["agent"];
  if (typeof agent !== "string" || agent.length === 0) return null;
  const fiveHour = parseLimitWindow(record["fiveHour"]);
  const sevenDay = parseLimitWindow(record["sevenDay"]);
  const updatedMs = record["updatedMs"];
  if (fiveHour === null || sevenDay === null || !finiteNumber(updatedMs)) return null;
  return { agent, fiveHour, sevenDay, updatedMs };
};

/** Validate the hub's `limits` list, dropping malformed entries and unknown fields. */
export const parseLimits = (value: unknown): SessionLimit[] => {
  const limits: SessionLimit[] = [];
  for (const entry of listOf(value)) {
    const limit = parseLimit(entry);
    if (limit !== null) limits.push(limit);
  }
  return limits;
};

const integerIn = (value: unknown, min: number, max: number): boolean =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;

/** Parse a sessions request body, or say in one line why it is not one. */
export const parseSessionRequest = (record: Record<string, unknown>): SessionRequest | string => {
  const op = str(record["op"]);
  if (op === "snapshot") {
    const request: SnapshotRequest = { op: "snapshot" };
    if (record["ended"] !== undefined) {
      if (!integerIn(record["ended"], 0, MAX_SESSION_ENDED))
        return "ended must be a whole number from 0 to " + String(MAX_SESSION_ENDED);
      request.ended = record["ended"] as number;
    }
    if (record["limit"] !== undefined) {
      if (!integerIn(record["limit"], 1, MAX_SESSION_LIMIT))
        return "limit must be a whole number from 1 to " + String(MAX_SESSION_LIMIT);
      request.limit = record["limit"] as number;
    }
    return request;
  }
  if (op === "rows") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const request: RowsRequest = { op: "rows", target };
    if (record["before"] !== undefined) {
      const before = record["before"];
      if (typeof before !== "string" || before.length === 0 || before.length > MAX_SESSION_NAME)
        return "before must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
      request.before = before;
    }
    if (record["limit"] !== undefined) {
      if (!integerIn(record["limit"], 1, MAX_SESSION_ROWS))
        return "limit must be a whole number from 1 to " + String(MAX_SESSION_ROWS);
      request.limit = record["limit"] as number;
    }
    return request;
  }
  if (op === "send") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const text = record["text"];
    if (typeof text !== "string") return "text must be a string";
    if (text.trim().length === 0) return "text must not be empty";
    if (text.length > MAX_SESSION_TEXT) return "text must be at most " + String(MAX_SESSION_TEXT) + " characters";
    return { op: "send", target, text };
  }
  if (op === "answer") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const id = record["id"];
    if (typeof id !== "string" || id.length === 0 || id.length > MAX_SESSION_NAME)
      return "id must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    let state: "answered" | "cancelled" = "answered";
    if (record["state"] !== undefined) {
      if (record["state"] !== "answered" && record["state"] !== "cancelled")
        return "state must be answered or cancelled";
      state = record["state"];
    }
    let choice = "";
    if (record["choice"] !== undefined) {
      const value = record["choice"];
      if (typeof value !== "string" || value.length > MAX_SESSION_NAME)
        return "choice must be a string of at most " + String(MAX_SESSION_NAME) + " characters";
      choice = value;
    }
    let message = "";
    if (record["message"] !== undefined) {
      const value = record["message"];
      if (typeof value !== "string" || value.length > MAX_SESSION_MESSAGE)
        return "message must be a string of at most " + String(MAX_SESSION_MESSAGE) + " characters";
      message = value;
    }
    const answers: AnswerEntry[] = [];
    if (record["answers"] !== undefined) {
      const raw = record["answers"];
      if (!Array.isArray(raw)) return "answers must be an array";
      if (raw.length > MAX_SESSION_ANSWERS)
        return "answers must have at most " + String(MAX_SESSION_ANSWERS) + " entries";
      for (const entry of raw) {
        if (typeof entry !== "object" || entry === null || Array.isArray(entry))
          return "each answer must be an object with question, labels and text";
        const item = entry as Record<string, unknown>;
        const question = item["question"];
        if (typeof question !== "string" || question.length > MAX_SESSION_QUESTION)
          return "answer question must be a string of at most " + String(MAX_SESSION_QUESTION) + " characters";
        const rawLabels = item["labels"];
        const labels: string[] = [];
        if (rawLabels !== undefined) {
          if (!Array.isArray(rawLabels)) return "answer labels must be an array of strings";
          if (rawLabels.length > MAX_SESSION_LABELS)
            return "an answer has at most " + String(MAX_SESSION_LABELS) + " labels";
          for (const label of rawLabels) {
            if (typeof label !== "string" || label.length > MAX_SESSION_NAME)
              return "answer labels must be strings of at most " + String(MAX_SESSION_NAME) + " characters";
            labels.push(label);
          }
        }
        const text = item["text"] === undefined ? "" : item["text"];
        if (typeof text !== "string" || text.length > MAX_SESSION_MESSAGE)
          return "answer text must be a string of at most " + String(MAX_SESSION_MESSAGE) + " characters";
        answers.push({ question, labels, text });
      }
    }
    return { op: "answer", target, id, state, choice, answers, message };
  }
  if (op === "start") {
    let assistant = false;
    if (record["assistant"] !== undefined) {
      if (typeof record["assistant"] !== "boolean") return "assistant must be a boolean";
      assistant = record["assistant"];
    }
    let folder = "";
    if (record["folder"] !== undefined) {
      const value = record["folder"];
      if (typeof value !== "string") return "folder must be a string";
      folder = value;
    }
    if (assistant) {
      if (folder.length > 0) return "folder must be left out when assistant is true";
    } else {
      if (folder.length === 0) return "folder must be an absolute path to a directory inside your home folder";
      if (folder.length > MAX_SESSION_NAME) return "folder must be at most " + String(MAX_SESSION_NAME) + " characters";
      if (!isAbsolute(folder)) return "folder must be an absolute path";
      let real = "";
      try {
        real = realpathSync(folder);
        if (!statSync(real).isDirectory()) return "folder must be an existing directory";
      } catch {
        return "folder must be an existing directory";
      }
      const home = (() => {
        try {
          return realpathSync(homedir());
        } catch {
          return resolve(homedir());
        }
      })();
      const rel = relative(home, real);
      if (rel.length > 0 && (rel.startsWith("..") || isAbsolute(rel))) return "folder must be inside your home folder";
      folder = real;
    }
    let prompt = "";
    if (record["prompt"] !== undefined) {
      const value = record["prompt"];
      if (typeof value !== "string") return "prompt must be a string";
      if (value.length > MAX_SESSION_TEXT) return "prompt must be at most " + String(MAX_SESSION_TEXT) + " characters";
      prompt = value;
    }
    let agent = "";
    if (record["agent"] !== undefined) {
      const value = record["agent"];
      if (typeof value !== "string") return "agent must be a string";
      if (value.length > 0 && !START_AGENTS.includes(value))
        return "agent must be claude, codex, opencode, light-agent or empty";
      agent = value;
    }
    let resume = "";
    if (record["resume"] !== undefined) {
      const value = record["resume"];
      if (typeof value !== "string") return "resume must be a string";
      if (value.length > MAX_SESSION_NAME) return "resume must be at most " + String(MAX_SESSION_NAME) + " characters";
      resume = value;
    }
    return { op: "start", folder, prompt, agent, resume, assistant };
  }
  if (op === "approval") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const mode = record["mode"];
    if (typeof mode !== "string" || !APPROVAL_MODES.includes(mode))
      return "mode must be ask, auto, plan or full";
    return { op: "approval", target, mode };
  }
  if (op === "suggest") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const text = record["text"];
    if (typeof text !== "string" || text.length > MAX_SESSION_SUGGEST)
      return "text must be a string of 0 to " + String(MAX_SESSION_SUGGEST) + " characters";
    return { op: "suggest", target, text };
  }
  if (op === "command") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const text = record["text"];
    if (typeof text !== "string" || text.length < 2 || text.length > MAX_SESSION_TEXT || !text.startsWith("/"))
      return "text must be a slash command of 2 to " + String(MAX_SESSION_TEXT) + " characters";
    return { op: "command", target, text };
  }
  if (op === "offers") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    return { op: "offers", target };
  }
  if (op === "page") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const page = record["page"];
    if (typeof page !== "string" || page.length < 1 || page.length > MAX_SESSION_PAGE)
      return "page must be a non-empty string of at most " + String(MAX_SESSION_PAGE) + " characters";
    let parent = "";
    if (record["parent"] !== undefined) {
      const value = record["parent"];
      if (typeof value !== "string" || value.length > MAX_SESSION_PARENT)
        return "parent must be a string of 0 to " + String(MAX_SESSION_PARENT) + " characters";
      parent = value;
    }
    return { op: "page", target, page, parent };
  }
  if (op === "item") {
    const target = record["target"];
    if (typeof target !== "string" || target.length === 0 || target.length > MAX_SESSION_NAME)
      return "target must be a non-empty string of at most " + String(MAX_SESSION_NAME) + " characters";
    const page = record["page"];
    if (typeof page !== "string" || page.length < 1 || page.length > MAX_SESSION_PAGE)
      return "page must be a non-empty string of at most " + String(MAX_SESSION_PAGE) + " characters";
    const row = record["row"];
    if (typeof row !== "string" || row.length < 1 || row.length > MAX_SESSION_ROW)
      return "row must be a non-empty string of at most " + String(MAX_SESSION_ROW) + " characters";
    return { op: "item", target, page, row };
  }
  return "op must be snapshot, rows, send, answer, start, approval, suggest, command, offers, page or item";
};

type AppOutcome = { answer: Record<string, unknown> } | { failure: SessionAnswer };

const appOutcome = (result: unknown): AppOutcome => {
  if (result instanceof HubRefusal) return { failure: { status: result.status, body: { ok: false, message: result.message } } };
  if (typeof result === "string") {
    const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
    return { failure: { status: down ? 503 : 400, body: { ok: false, message: result } } };
  }
  const answer = recordOf(result);
  if (answer === null) return { failure: { status: 502, body: { ok: false, message: HUB_DID_NOT_ANSWER } } };
  return { answer };
};

const appFailure = (answer: Record<string, unknown>): SessionAnswer | null => {
  if (answer["ok"] !== false) return null;
  const why = str(answer["why"]);
  return { status: 502, body: { ok: false, message: why.length > 0 ? why : HUB_DID_NOT_ANSWER } };
};

const parseOffer = (value: unknown): SessionOffer | null => {
  const record = recordOf(value);
  if (record === null) return null;
  const id = record["id"];
  const title = record["title"];
  const offerValue = record["value"];
  const detail = record["detail"];
  const confirm = record["confirm"];
  if (
    typeof id !== "string" ||
    typeof title !== "string" ||
    typeof offerValue !== "string" ||
    typeof detail !== "string" ||
    typeof confirm !== "string"
  )
    return null;
  return { id, title, value: offerValue, detail, confirm };
};

const parseOffers = (value: unknown): SessionOffer[] => {
  const offers: SessionOffer[] = [];
  for (const entry of listOf(value)) {
    if (offers.length >= MAX_SESSION_OFFERS) break;
    const offer = parseOffer(entry);
    if (offer !== null) offers.push(offer);
  }
  return offers;
};

const parsePageNode = (value: unknown): SessionPageNode | null => {
  const record = recordOf(value);
  if (record === null) return null;
  const id = record["id"];
  const label = record["label"];
  const detail = record["detail"];
  const state = record["state"];
  const folder = record["folder"];
  const enabled = record["enabled"];
  if (
    typeof id !== "string" ||
    typeof label !== "string" ||
    typeof detail !== "string" ||
    typeof state !== "string" ||
    typeof folder !== "boolean" ||
    typeof enabled !== "boolean"
  )
    return null;
  return { id, label, detail, state, folder, enabled };
};

const parsePageNodes = (value: unknown): SessionPageNode[] => {
  const nodes: SessionPageNode[] = [];
  for (const entry of listOf(value)) {
    if (nodes.length >= MAX_SESSION_NODES) break;
    const node = parsePageNode(entry);
    if (node !== null) nodes.push(node);
  }
  return nodes;
};

/** Run a parsed request against the hub and shape the host's answer. */
export const answerSessionRequest = async (
  hub: SessionHub,
  record: Record<string, unknown>,
  hostName = "",
): Promise<SessionAnswer> => {
  const request = parseSessionRequest(record);
  if (typeof request === "string") return { status: 400, body: { ok: false, message: request } };
  if (request.op === "snapshot") {
    const [sessionsResult, requestsResult] = await Promise.all([
      hub.sessions(request.ended, request.limit),
      hub.requests(),
    ]);
    for (const result of [sessionsResult, requestsResult]) {
      if (result instanceof HubRefusal)
        return { status: result.status, body: { ok: false, message: result.message } };
      if (typeof result === "string") {
        const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
        return { status: down ? 503 : 400, body: { ok: false, message: result } };
      }
    }
    const sessionsAnswer = recordOf(sessionsResult);
    const requestsAnswer = recordOf(requestsResult);
    if (sessionsAnswer === null || requestsAnswer === null)
      return { status: 502, body: { ok: false, message: HUB_DID_NOT_ANSWER } };
    return {
      status: 200,
      body: {
        ok: true,
        computer: { name: hostName },
        sessions: listOf(sessionsAnswer["sessions"]),
        requests: listOf(requestsAnswer["requests"]),
        limits: parseLimits(sessionsAnswer["limits"]),
        generatedMs: Date.now(),
      },
    };
  }
  if (request.op === "send") {
    const result = await hub.sendUser(request.target, request.text);
    if (result instanceof HubRefusal) return { status: result.status, body: { ok: false, message: result.message } };
    if (typeof result === "string") {
      const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
      return { status: down ? 503 : 400, body: { ok: false, message: result } };
    }
    const answer = recordOf(result);
    if (answer === null) return { status: 502, body: { ok: false, message: HUB_DID_NOT_ANSWER } };
    return {
      status: 200,
      body: {
        ok: true,
        delivered: answer["delivered"] === true,
        queued: answer["queued"] === true,
        why: str(answer["why"]),
      },
    };
  }
  if (request.op === "answer") {
    const result = await hub.answerSession({
      target: request.target,
      id: request.id,
      state: request.state,
      choice: request.choice,
      answers: JSON.stringify(request.answers),
      message: request.message,
    });
    if (result instanceof HubRefusal) return { status: result.status, body: { ok: false, message: result.message } };
    if (typeof result === "string") {
      const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
      return { status: down ? 503 : 400, body: { ok: false, message: result } };
    }
    const answer = recordOf(result);
    if (answer === null) return { status: 502, body: { ok: false, message: HUB_DID_NOT_ANSWER } };
    return {
      status: 200,
      body: {
        ok: true,
        answer: { ok: answer["ok"] === true, why: str(answer["why"]) },
      },
    };
  }
  if (request.op === "start") {
    const result = await hub.dispatch({
      folder: request.folder,
      prompt: request.prompt,
      agent: request.agent,
      resume: request.resume,
      harness: "",
      task: "",
      worker: "",
      cols: 0,
      rows: 0,
      assistant: request.assistant,
    });
    if (result instanceof HubRefusal) return { status: result.status, body: { ok: false, message: result.message } };
    if (typeof result === "string") {
      const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
      return { status: down ? 503 : 400, body: { ok: false, message: result } };
    }
    const answer = recordOf(result);
    if (answer === null) return { status: 502, body: { ok: false, message: HUB_DID_NOT_ANSWER } };
    return {
      status: 200,
      body: {
        ok: true,
        started: answer["ok"] === true,
        pid: num(answer["pid"], 0),
        why: str(answer["why"]),
      },
    };
  }
  if (request.op === "approval") {
    const result = await hub.approval(request.target, request.mode);
    if (result instanceof HubRefusal) return { status: result.status, body: { ok: false, message: result.message } };
    if (typeof result === "string") {
      const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
      return { status: down ? 503 : 400, body: { ok: false, message: result } };
    }
    const answer = recordOf(result);
    if (answer === null) return { status: 502, body: { ok: false, message: HUB_DID_NOT_ANSWER } };
    return {
      status: 200,
      body: {
        ok: true,
        answer: { ok: answer["ok"] === true, why: str(answer["why"]) },
      },
    };
  }
  if (request.op === "suggest") {
    const outcome = appOutcome(await hub.app("suggest", request.target, { text: request.text }));
    if ("failure" in outcome) return outcome.failure;
    const answer = outcome.answer;
    const failure = appFailure(answer);
    if (failure !== null) return failure;
    const items: SessionSuggestion[] = [];
    for (const entry of listOf(answer["items"])) {
      if (items.length >= MAX_SESSION_SUGGESTIONS) break;
      const item = recordOf(entry);
      if (item === null) continue;
      const value = item["value"];
      const label = item["label"];
      const detail = item["detail"];
      if (typeof value !== "string" || typeof label !== "string" || typeof detail !== "string") continue;
      items.push({ value, label, detail, confirm: str(item["confirm"]) });
    }
    return { status: 200, body: { ok: true, items } };
  }
  if (request.op === "command") {
    const outcome = appOutcome(await hub.app("command", request.target, { text: request.text }));
    if ("failure" in outcome) return outcome.failure;
    const answer = outcome.answer;
    return {
      status: 200,
      body: {
        ok: true,
        answer: { ok: answer["ok"] === true, why: str(answer["why"]), said: str(answer["said"]) },
      },
    };
  }
  if (request.op === "offers") {
    const outcome = appOutcome(await hub.app("offers", request.target, {}));
    if ("failure" in outcome) return outcome.failure;
    const answer = outcome.answer;
    const failure = appFailure(answer);
    if (failure !== null) return failure;
    return {
      status: 200,
      body: {
        ok: true,
        offers: {
          settings: parseOffers(answer["settings"]),
          pages: parseOffers(answer["pages"]),
          actions: parseOffers(answer["actions"]),
        },
      },
    };
  }
  if (request.op === "page") {
    const outcome = appOutcome(await hub.app("page", request.target, { page: request.page, parent: request.parent }));
    if ("failure" in outcome) return outcome.failure;
    const answer = outcome.answer;
    return {
      status: 200,
      body: {
        ok: true,
        page: {
          ok: answer["ok"] === true,
          why: str(answer["why"]),
          title: str(answer["title"]),
          info: str(answer["info"]),
          nodes: parsePageNodes(answer["nodes"]),
        },
      },
    };
  }
  if (request.op === "item") {
    const outcome = appOutcome(await hub.app("open", request.target, { page: request.page, row: request.row }));
    if ("failure" in outcome) return outcome.failure;
    const answer = outcome.answer;
    return {
      status: 200,
      body: {
        ok: true,
        item: {
          ok: answer["ok"] === true,
          why: str(answer["why"]),
          title: str(answer["title"]),
          detail: str(answer["detail"]),
          kind: str(answer["kind"]),
          text: str(answer["text"]),
          rows: listOf(answer["rows"]),
        },
      },
    };
  }
  const result = await hub.sessionRows(request.target, request.before, request.limit);
  if (result instanceof HubRefusal) return { status: result.status, body: { ok: false, message: result.message } };
  if (typeof result === "string") {
    const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
    return { status: down ? 503 : 400, body: { ok: false, message: result } };
  }
  const answer = recordOf(result);
  if (answer === null) return { status: 502, body: { ok: false, message: HUB_DID_NOT_ANSWER } };
  return {
    status: 200,
    body: {
      ok: true,
      revision: num(answer["revision"], 0),
      seq: num(answer["seq"], 0),
      rows: listOf(answer["rows"]),
      hasMore: answer["hasMore"] === true,
      lastRowId: str(answer["lastRowId"]),
    },
  };
};
