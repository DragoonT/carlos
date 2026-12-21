/**
 * @file Pure helpers for the paired computers' lightcode sessions: grouping sessions by computer
 * and project, sorting waiting sessions first, header counts, synced and last-seen labels, the
 * project, agent and model display labels, and the row-to-board state mapping. No DOM or store
 * touches this module, so it is tested under node.
 */

/** @import { HostRequest, HostRow, HostSessionLimit, HostSessionSummary } from "@carlos/ai" */

/** @typedef {HostSessionSummary & { computer?: string }} ComputerSession */
/** @typedef {HostRequest & { computer?: string }} ComputerRequest */
/** @typedef {{ id: string, name: string, online: boolean, lastSeenMs: number, error: string, sessions: ComputerSession[], requests: ComputerRequest[], limits: HostSessionLimit[] }} ComputerView */
/** @typedef {{ project: string, name: string, sessions: ComputerSession[] }} SessionProjectGroup */
/** @typedef {{ id: string, name: string, online: boolean, lastSeenMs: number, error: string, projects: SessionProjectGroup[], sessions: ComputerSession[], waiting: number }} ComputerSessionGroup */

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {string} folder @returns {string} */
const folderName = (folder) => {
  const parts = folder.replace(/[\\/]+$/, "").split(/[\\/]/);
  return parts[parts.length - 1] ?? "";
};

/**
 * Whether the request belongs to the session: same target key and, when both are tagged with a
 * computer, the same computer.
 * @param {ComputerRequest} request
 * @param {ComputerSession} session
 * @returns {boolean}
 */
export const requestMatchesSession = (request, session) =>
  request.session === session.key &&
  (request.computer === undefined || session.computer === undefined || request.computer === session.computer);

/**
 * The open requests that belong to a session.
 * @param {ComputerSession} session
 * @param {ComputerRequest[]} requests
 * @returns {ComputerRequest[]}
 */
export const sessionRequests = (session, requests) => requests.filter((request) => requestMatchesSession(request, session));

/**
 * Whether a session has an open request waiting for the person.
 * @param {ComputerSession} session
 * @param {ComputerRequest[]} requests
 * @returns {boolean}
 */
export const sessionWaiting = (session, requests) => sessionRequests(session, requests).length > 0;

/**
 * The time a session was last active: its update, activity start or start, whichever is latest.
 * @param {ComputerSession} session
 * @returns {number}
 */
export const sessionActivityMs = (session) => Math.max(session.updatedMs || 0, session.activitySince || 0, session.startedMs || 0);

/**
 * Sort sessions waiting for the person first, then by latest activity, then by key.
 * @param {ComputerSession[]} sessions
 * @param {ComputerRequest[]} [requests]
 * @returns {ComputerSession[]}
 */
export const sortSessions = (sessions, requests = []) =>
  [...sessions].sort((a, b) => {
    const waiting = Number(sessionWaiting(b, requests)) - Number(sessionWaiting(a, requests));
    if (waiting !== 0) return waiting;
    const activity = sessionActivityMs(b) - sessionActivityMs(a);
    if (activity !== 0) return activity;
    return a.key.localeCompare(b.key);
  });

/**
 * The project display name of a session: the hub's project name, else the folder's base name,
 * else the project id.
 * @param {ComputerSession} session
 * @returns {string}
 */
export const projectLabel = (session) =>
  session.projectName.trim() || folderName(session.folder) || session.project.trim() || "No project";

/**
 * Group one computer's sessions by project, each project's sessions waiting first and then by
 * activity; projects sorted by display name.
 * @param {ComputerView} computer
 * @returns {SessionProjectGroup[]}
 */
export const projectGroups = (computer) => {
  /** @type {Map<string, SessionProjectGroup>} */
  const groups = new Map();
  for (const session of computer.sessions) {
    const key = session.project || folderName(session.folder) || session.key;
    const existing = groups.get(key);
    if (existing === undefined) groups.set(key, { project: session.project, name: projectLabel(session), sessions: [session] });
    else existing.sessions.push(session);
  }
  return [...groups.values()]
    .map((group) => ({ ...group, sessions: sortSessions(group.sessions, computer.requests) }))
    .sort((a, b) => a.name.localeCompare(b.name) || a.project.localeCompare(b.project));
};

/**
 * Group the computers' sessions by computer then project, waiting sessions first within each.
 * @param {ComputerView[]} computers
 * @returns {ComputerSessionGroup[]}
 */
export const computerSessionGroups = (computers) =>
  computers.map((computer) => {
    const sessions = sortSessions(computer.sessions, computer.requests);
    const waiting = sessions.filter((session) => sessionWaiting(session, computer.requests)).length;
    return {
      id: computer.id,
      name: computer.name,
      online: computer.online,
      lastSeenMs: computer.lastSeenMs,
      error: computer.error,
      projects: projectGroups(computer),
      sessions,
      waiting,
    };
  });

/**
 * The header counts across the shown computers: computers, sessions and how many need the person.
 * @param {ComputerView[]} computers
 * @returns {{ computers: number, sessions: number, needYou: number }}
 */
export const sessionCounts = (computers) => {
  let sessions = 0;
  let needYou = 0;
  for (const computer of computers) {
    sessions += computer.sessions.length;
    needYou += computer.sessions.filter((session) => sessionWaiting(session, computer.requests)).length;
  }
  return { computers: computers.length, sessions, needYou };
};

/**
 * The header's counts line: `"2 computers · 5 sessions · 2 need you"`.
 * @param {{ computers: number, sessions: number, needYou: number }} counts
 * @returns {string}
 */
export const countsLabel = (counts) =>
  counts.computers +
  (counts.computers === 1 ? " computer" : " computers") +
  " · " +
  String(counts.sessions) +
  (counts.sessions === 1 ? " session" : " sessions") +
  " · " +
  String(counts.needYou) +
  " need you";

/**
 * A local 24-hour clock time, HH:MM.
 * @param {number} ms
 * @returns {string}
 */
export const clockLabel = (ms) => {
  if (!Number.isFinite(ms) || ms <= 0) return "";
  const date = new Date(ms);
  return String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0");
};

/**
 * The list's sync line: "synced now" just after a good answer, else "synced HH:MM", or never.
 * @param {number} syncedAt
 * @param {number} [now]
 * @returns {string}
 */
export const syncedLabel = (syncedAt, now = Date.now()) => {
  if (!Number.isFinite(syncedAt) || syncedAt <= 0) return "not synced yet";
  if (now - syncedAt < 60_000) return "synced now";
  return "synced " + clockLabel(syncedAt);
};

/**
 * The last-seen label for an out-of-reach computer: "last seen HH:MM", or "" when never seen.
 * @param {number} lastSeenMs
 * @returns {string}
 */
export const lastSeenLabel = (lastSeenMs) => {
  const clock = clockLabel(lastSeenMs);
  return clock.length > 0 ? "last seen " + clock : "";
};

/**
 * A computer's state line: out of reach with its last-seen time when offline, else its sync line.
 * @param {{ online: boolean, lastSeenMs: number, error?: string }} computer
 * @param {number} [now]
 * @returns {string}
 */
export const computerStateLabel = (computer, now = Date.now()) => {
  if (computer.online) return syncedLabel(computer.lastSeenMs, now);
  const seen = lastSeenLabel(computer.lastSeenMs);
  return seen.length > 0 ? "Out of reach · " + seen : "Out of reach";
};

/**
 * An agent's display name.
 * @param {string} agent
 * @returns {string}
 */
export const agentLabel = (agent) => {
  const name = agent.trim().toLowerCase();
  if (name === "claude") return "Claude Code";
  if (name === "opencode") return "opencode";
  if (name === "codex") return "Codex";
  if (name === "light") return "light";
  return agent.trim().length > 0 ? agent.trim() : "Agent";
};

/**
 * A model's display label, trimmed; empty when the session did not name one.
 * @param {string} model
 * @returns {string}
 */
export const modelLabel = (model) => model.trim();

/**
 * The session's byline: the agent and its model, without repeating the agent when the model
 * label already starts with it (the hub's model label may be `Claude Code · Opus 4.5`).
 * @param {{ agent: string, model: string }} session
 * @returns {string}
 */
export const sessionByline = (session) => {
  const agent = agentLabel(session.agent);
  const model = modelLabel(session.model);
  if (model.length === 0) return agent;
  return model.toLowerCase().startsWith(agent.toLowerCase()) ? model : agent + " · " + model;
};

/**
 * A session's state as the list shows it, with an open request saying the person is needed.
 * @param {ComputerSession} session
 * @param {ComputerRequest[]} [requests]
 * @returns {string}
 */
export const sessionStateLabel = (session, requests = []) => {
  if (sessionWaiting(session, requests)) return "Waiting for you";
  if (session.ended || !session.live) return "Ended";
  const state = session.state.trim().toLowerCase();
  if (state === "working" || state === "running") return "Working";
  if (state === "waiting") return "Waiting";
  if (state === "idle") return "Idle";
  if (state === "failed") return "Failed";
  if (state === "limited") return "Limited";
  if (state === "stopped") return "Stopped";
  return state.length > 0 ? state : "Idle";
};

/**
 * The board state a transcript row maps to: a waiting request, a running/errored/diff/plan/
 * subagent tool, a user or agent message, a notice, or plain info.
 * @param {HostRow} row
 * @returns {"waiting" | "running" | "error" | "diff" | "plan" | "subagent" | "done" | "user" | "agent" | "notice" | "info"}
 */
export const rowBoardState = (row) => {
  if (row.kind === "request") return "waiting";
  if (row.kind === "notice") return "notice";
  if (row.kind === "plan") return "plan";
  if (row.kind === "subagent") return "subagent";
  if (row.kind === "message") return row.role === "user" ? "user" : "agent";
  if (row.kind === "tool") {
    if (row.status === "running") return "running";
    if (row.status === "error" || row.result?.isError === true) return "error";
    if (row.patch.length > 0) return "diff";
    if (row.subagent !== null) return "subagent";
    if (row.todos.length > 0 || row.steps.length > 0) return "plan";
    return "done";
  }
  return "info";
};

/**
 * A short error line for a failed host call, or "" when there is none.
 * @param {unknown} error
 * @returns {string}
 */
export const errorLabel = (error) => messageOf(error);

/**
 * The question a notification's text asks: a permission's command, a question, a plan or an
 * access request, in the list's plain words.
 * @param {HostRequest} request
 * @returns {string}
 */
export const requestNoticeText = (request) => {
  const category = request.category.trim().toLowerCase();
  const summary = request.summary.trim();
  const name = request.name.trim();
  if (category === "permission") {
    if (summary.length === 0) return name.length > 0 ? "Wants to run " + name : "Wants to run a command";
    return /^wants to/i.test(summary) ? summary : "Wants to run " + summary;
  }
  if (category === "question") {
    if (summary.length === 0) return "Asks a question";
    return /^asks:/i.test(summary) ? summary : "Asks: " + summary;
  }
  if (category === "plan") return summary.length > 0 ? "Plan: " + summary : "Wants you to approve a plan";
  if (category === "access") {
    if (summary.length === 0) return "Asks for access";
    return /^asks:/i.test(summary) ? summary : "Asks for access: " + summary;
  }
  if (summary.length > 0) return summary;
  if (name.length > 0) return name;
  return "Needs your answer";
};

/**
 * The title every notice for a session carries: the agent and the project, never the computer's
 * address or the session's key.
 * @param {{ agent: string }} session
 * @returns {string}
 */
export const sessionNoticeTitle = (session) => agentLabel(session.agent) + " · " + projectLabel(/** @type {ComputerSession} */ (session));

/**
 * A new open request waiting for the person on a session.
 * @param {ComputerSession} session
 * @param {HostRequest} request
 * @returns {{ title: string, text: string }}
 */
export const waitingNotice = (session, request) => ({
  title: sessionNoticeTitle(session),
  text: requestNoticeText(request),
});

/**
 * A turn that failed on a session.
 * @param {ComputerSession} session
 * @returns {{ title: string, text: string }}
 */
export const failedNotice = (session) => {
  const title = session.title.trim();
  const outcome = session.outcome.trim();
  const what = title.length > 0 ? title : outcome;
  return {
    title: sessionNoticeTitle(session),
    text: what.length > 0 ? "Turn failed: " + what : "The turn failed.",
  };
};

/**
 * A turn that finished on a session.
 * @param {ComputerSession} session
 * @returns {{ title: string, text: string }}
 */
export const finishedNotice = (session) => {
  const title = session.title.trim();
  return {
    title: sessionNoticeTitle(session),
    text: title.length > 0 ? "Finished: " + title : "The turn finished.",
  };
};

/**
 * The deduplication key for a request: one notice per computer and request id.
 * @param {string} computer
 * @param {{ id: string }} request
 * @returns {string}
 */
export const requestNoticeKey = (computer, request) => computer + ":request:" + request.id;

/**
 * The deduplication key for a failed turn: one notice per computer, session and turn.
 * @param {string} computer
 * @param {{ key: string, turns: number }} session
 * @returns {string}
 */
export const failedNoticeKey = (computer, session) => computer + ":failed:" + session.key + ":" + String(session.turns || 0);

/**
 * The deduplication key for a finished turn: one notice per computer, session and turn.
 * @param {string} computer
 * @param {{ key: string, turns: number }} session
 * @returns {string}
 */
export const finishedNoticeKey = (computer, session) => computer + ":finished:" + session.key + ":" + String(session.turns || 0);

/**
 * Whether a session state is one where a turn is running.
 * @param {string} state
 * @returns {boolean}
 */
export const isWorkingState = (state) => {
  const word = state.trim().toLowerCase();
  return word === "working" || word === "running";
};

/**
 * Whether a session state is one where a turn has finished.
 * @param {string} state
 * @returns {boolean}
 */
export const isFinishedState = (state) => {
  const word = state.trim().toLowerCase();
  return word === "idle" || word === "done" || word === "completed";
};

/**
 * Whether `next` is a turn that finished after `previous` was working.
 * @param {{ state: string }} previous
 * @param {{ state: string }} next
 * @returns {boolean}
 */
export const finishedTurnBetween = (previous, next) => isWorkingState(previous.state) && isFinishedState(next.state);

/**
 * The app route a notice opens: the session view on that computer.
 * @param {string} computer
 * @param {string} key
 * @returns {string}
 */
export const noticeRoute = (computer, key) => "/session/" + encodeURIComponent(computer) + "/" + encodeURIComponent(key);

/** The most notification deduplication keys the shell keeps. */
export const MAX_NOTIFIED = 400;
/** The shell's localStorage key holding the notification deduplication keys. */
export const NOTIFIED_STORAGE = "carlos.computerSessions.notified";
/** The shell's localStorage key for the finished-turn notification setting. */
export const NOTIFY_FINISHED_KEY = "carlos.notifyFinished";
