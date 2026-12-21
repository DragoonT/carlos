import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  agentLabel,
  clockLabel,
  computerSessionGroups,
  failedNotice,
  failedNoticeKey,
  finishedNotice,
  finishedNoticeKey,
  finishedTurnBetween,
  noticeRoute,
  requestNoticeKey,
  requestNoticeText,
  waitingNotice,
  computerStateLabel,
  countsLabel,
  lastSeenLabel,
  modelLabel,
  projectGroups,
  projectLabel,
  requestMatchesSession,
  rowBoardState,
  sessionActivityMs,
  sessionByline,
  sessionCounts,
  sessionStateLabel,
  sessionWaiting,
  sortSessions,
  syncedLabel,
} from "../src/lib/computer-sessions.js";

/** @import { HostRow, HostSessionSummary } from "@carlos/ai" */

/** @param {Partial<HostSessionSummary>} patch @returns {HostSessionSummary} */
const session = (patch) => ({
  key: "claude-s1",
  live: true,
  pid: 1,
  folder: "/home/me/projects/app",
  project: "p1",
  projectName: "App",
  agent: "claude",
  harness: "",
  session: "s1",
  device: "",
  state: "working",
  title: "Fix the tests",
  task: "",
  turns: 1,
  outcome: "",
  assistant: false,
  model: "Claude Code · Opus 4.5",
  costUsd: 0.42,
  contextUsed: 38,
  contextSize: 100,
  activity: "",
  activitySince: 0,
  lastActivity: "",
  startedMs: 0,
  updatedMs: 0,
  endedMs: 0,
  ended: false,
  approval: "ask",
  ...patch,
});

const request = (patch = {}) => ({
  session: "claude-s1",
  id: "r1",
  category: "permission",
  name: "Bash",
  summary: "Run tests",
  detail: "{}",
  questions: "[]",
  choices: ["Allow once", "Deny"],
  openedMs: 10,
  ...patch,
});

/** @type {HostSessionSummary} */
const base = session({});

describe("sorting, grouping and counts", () => {
  it("puts waiting sessions first, then by activity and update time", () => {
    const waiting = session({ key: "claude-wait", updatedMs: 10, activitySince: 10 });
    const busy = session({ key: "claude-busy", updatedMs: 100, activitySince: 200 });
    const idle = session({ key: "claude-idle", updatedMs: 50 });
    const sorted = sortSessions([idle, busy, waiting], [request({ session: "claude-wait" })]);
    assert.deepEqual(sorted.map((entry) => entry.key), ["claude-wait", "claude-busy", "claude-idle"]);
    assert.equal(sortSessions([base], [request({ session: "other" })]).length, 1);
    assert.equal(sessionActivityMs(busy), 200);
  });

  it("matches requests by session key and computer tag", () => {
    const entry = { ...session({}), computer: "c1" };
    assert.equal(requestMatchesSession({ ...request(), computer: "c1" }, entry), true);
    assert.equal(requestMatchesSession({ ...request(), computer: "c2" }, entry), false);
    assert.equal(requestMatchesSession(request({ session: "claude-other" }), entry), false);
    assert.equal(sessionWaiting(entry, [{ ...request(), computer: "c1" }]), true);
    assert.equal(sessionWaiting(entry, [request({ session: "other" })]), false);
  });

  it("groups sessions by computer then project, waiting first, with project and computer names", () => {
    const computers = [
      {
        id: "c1",
        name: "Studio",
        online: true,
        lastSeenMs: 1000,
        error: "",
        sessions: [
          { ...session({ key: "claude-b", project: "p2", projectName: "Beta", updatedMs: 50 }), computer: "c1" },
          { ...session({ key: "claude-a", project: "p1", projectName: "", folder: "/x/Alpha", updatedMs: 10 }), computer: "c1" },
          { ...session({ key: "claude-w", project: "p1", projectName: "Alpha", updatedMs: 5 }), computer: "c1" },
        ],
        requests: [{ ...request({ session: "claude-w" }), computer: "c1" }],
        limits: [],
      },
    ];
    const groups = computerSessionGroups(computers);
    assert.equal(groups.length, 1);
    assert.deepEqual(groups[0].projects.map((group) => group.name), ["Alpha", "Beta"]);
    assert.deepEqual(groups[0].projects[0].sessions.map((entry) => entry.key), ["claude-w", "claude-a"]);
    assert.equal(groups[0].waiting, 1);
    assert.equal(sessionWaiting(groups[0].sessions[0], computers[0].requests), true);
    assert.equal(projectLabel(session({ projectName: "", folder: "/home/me/handle" })), "handle");
    assert.equal(projectLabel(session({ projectName: "", folder: "", project: "p9" })), "p9");
    assert.equal(projectGroups(computers[0])[0].sessions.length, 2);
  });

  it("counts computers, sessions and those needing the person", () => {
    const computers = [
      {
        id: "c1",
        name: "Studio",
        online: true,
        lastSeenMs: 0,
        error: "",
        sessions: [{ ...session({ key: "claude-1" }), computer: "c1" }, { ...session({ key: "claude-2" }), computer: "c1" }],
        requests: [{ ...request({ session: "claude-1" }), computer: "c1" }],
        limits: [],
      },
      { id: "c2", name: "Mac", online: false, lastSeenMs: 0, error: "offline", sessions: [{ ...session({ key: "claude-3" }), computer: "c2" }], requests: [], limits: [] },
    ];
    const counts = sessionCounts(computers);
    assert.deepEqual(counts, { computers: 2, sessions: 3, needYou: 1 });
    assert.equal(countsLabel(counts), "2 computers · 3 sessions · 1 need you");
    assert.equal(countsLabel({ computers: 1, sessions: 1, needYou: 0 }), "1 computer · 1 session · 0 need you");
  });
});

describe("labels and row states", () => {
  it("names agents and models without repeating the agent", () => {
    assert.equal(agentLabel("claude"), "Claude Code");
    assert.equal(agentLabel("opencode"), "opencode");
    assert.equal(agentLabel("codex"), "Codex");
    assert.equal(agentLabel("light"), "light");
    assert.equal(agentLabel("other"), "other");
    assert.equal(agentLabel(""), "Agent");
    assert.equal(modelLabel(" Opus 4 "), "Opus 4");
    assert.equal(sessionByline(session({ agent: "claude", model: "Claude Code · Opus 4.5" })), "Claude Code · Opus 4.5");
    assert.equal(sessionByline(session({ agent: "claude", model: "Opus 4.5" })), "Claude Code · Opus 4.5");
    assert.equal(sessionByline(session({ agent: "opencode", model: "" })), "opencode");
  });

  it("labels synced and last seen times", () => {
    const at = new Date(2026, 11, 20, 10, 5).getTime();
    assert.equal(clockLabel(at), "10:05");
    assert.equal(clockLabel(0), "");
    assert.equal(syncedLabel(at, at + 1000), "synced now");
    assert.equal(syncedLabel(at, at + 120_000), "synced 10:05");
    assert.equal(syncedLabel(0), "not synced yet");
    assert.equal(lastSeenLabel(at), "last seen 10:05");
    assert.equal(lastSeenLabel(0), "");
    assert.equal(computerStateLabel({ online: true, lastSeenMs: at }, at + 1000), "synced now");
    assert.equal(computerStateLabel({ online: false, lastSeenMs: at }), "Out of reach · last seen 10:05");
    assert.equal(computerStateLabel({ online: false, lastSeenMs: 0 }), "Out of reach");
  });

  it("maps a session's state with waiting first and ended when recorded", () => {
    assert.equal(sessionStateLabel(session({ state: "idle" }), [request()]), "Waiting for you");
    assert.equal(sessionStateLabel(session({ state: "working" }), []), "Working");
    assert.equal(sessionStateLabel(session({ state: "failed", live: true }), []), "Failed");
    assert.equal(sessionStateLabel(session({ live: false, ended: true, state: "idle" }), []), "Ended");
    assert.equal(sessionStateLabel(session({ state: "" }), []), "Idle");
  });

  it("maps row kinds and tool status to board states", () => {
    /** @param {Partial<HostRow>} patch @returns {HostRow} */
    const row = (patch) => ({
      id: "r",
      kind: "tool",
      at: 0,
      role: "",
      text: "",
      done: false,
      call: "",
      name: "",
      category: "",
      summary: "",
      status: "done",
      input: null,
      result: null,
      patch: [],
      todos: [],
      steps: [],
      state: "",
      subagent: null,
      children: [],
      request: null,
      ...patch,
    });
    assert.equal(rowBoardState(row({ kind: "message", role: "user" })), "user");
    assert.equal(rowBoardState(row({ kind: "message", role: "agent" })), "agent");
    assert.equal(rowBoardState(row({ kind: "notice" })), "notice");
    assert.equal(rowBoardState(row({ kind: "plan" })), "plan");
    assert.equal(rowBoardState(row({ kind: "request" })), "waiting");
    assert.equal(rowBoardState(row({ kind: "subagent" })), "subagent");
    assert.equal(rowBoardState(row({ status: "running" })), "running");
    assert.equal(rowBoardState(row({ status: "error" })), "error");
    assert.equal(rowBoardState(row({ result: { text: "", isError: true, truncated: false } })), "error");
    assert.equal(rowBoardState(row({ patch: [{ oldStart: 1, newStart: 1, lines: [] }] })), "diff");
    assert.equal(rowBoardState(row({ subagent: { agent: "a", model: "", calls: 1, durationMs: 1, status: "done", rows: [] } })), "subagent");
    assert.equal(rowBoardState(row({ todos: [{ text: "a", state: "todo" }] })), "plan");
    assert.equal(rowBoardState(row({ kind: "tool", status: "done" })), "done");
    assert.equal(rowBoardState(row({ kind: "other" })), "info");
  });
});

describe("notifications", () => {
  it("names the agent, project and what is asked for a waiting request", () => {
    const s = session({ key: "claude-live", agent: "claude", projectName: "App", title: "Fix tests" });
    assert.deepEqual(waitingNotice(s, request({ category: "permission", summary: "git push", name: "Bash" })), {
      title: "Claude Code · App",
      text: "Wants to run git push",
    });
    assert.deepEqual(waitingNotice(s, request({ category: "permission", summary: "", name: "Bash" })), {
      title: "Claude Code · App",
      text: "Wants to run Bash",
    });
    assert.equal(requestNoticeText(request({ category: "question", summary: "Which sensor?" })), "Asks: Which sensor?");
    assert.equal(requestNoticeText(request({ category: "question", summary: "Asks: already" })), "Asks: already");
    assert.equal(requestNoticeText(request({ category: "plan", summary: "Write notes" })), "Plan: Write notes");
    assert.equal(requestNoticeText(request({ category: "access", summary: "Grant write" })), "Asks for access: Grant write");
    assert.equal(requestNoticeText(request({ category: "other", summary: "", name: "" })), "Needs your answer");
  });

  it("names a failed or finished turn", () => {
    const s = session({ agent: "opencode", projectName: "Beta", title: "Build the site" });
    assert.deepEqual(failedNotice(s), { title: "opencode · Beta", text: "Turn failed: Build the site" });
    assert.deepEqual(finishedNotice(s), { title: "opencode · Beta", text: "Finished: Build the site" });
    assert.deepEqual(failedNotice(session({ agent: "claude", projectName: "App", title: "", outcome: "exit 1" })), {
      title: "Claude Code · App",
      text: "Turn failed: exit 1",
    });
    assert.deepEqual(finishedNotice(session({ agent: "claude", projectName: "App", title: "" })), {
      title: "Claude Code · App",
      text: "The turn finished.",
    });
  });

  it("deduplicates by request id and by turn, and only counts working to finished", () => {
    assert.equal(requestNoticeKey("c1", request({ id: "r1" })), "c1:request:r1");
    assert.equal(failedNoticeKey("c1", session({ key: "s", turns: 3 })), "c1:failed:s:3");
    assert.equal(finishedNoticeKey("c1", session({ key: "s", turns: 4 })), "c1:finished:s:4");
    assert.equal(finishedTurnBetween(session({ state: "working" }), session({ state: "idle" })), true);
    assert.equal(finishedTurnBetween(session({ state: "running" }), session({ state: "done" })), true);
    assert.equal(finishedTurnBetween(session({ state: "idle" }), session({ state: "idle" })), false);
    assert.equal(finishedTurnBetween(session({ state: "working" }), session({ state: "failed" })), false);
  });

  it("routes an Open action to the session view", () => {
    assert.equal(noticeRoute("c1", "claude-live"), "/session/c1/claude-live");
    assert.equal(noticeRoute("c 1", "a/b"), "/session/c%201/a%2Fb");
  });
});
