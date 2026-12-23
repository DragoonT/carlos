/**
 * @file The computer's side of phone control, without HTTP: per phone, the last listen state,
 * the held listen, and the jobs it runs. A job is handed over at most once, ends with exactly
 * one `exit` or `error` event, and every field from the phone or `/v1` is checked by type and
 * size. The clock and timings are injected so tests take milliseconds.
 */
import { randomUUID } from "node:crypto";
import { decodeBase64, encodeBase64, type Bytes } from "@carlos/pair";
import { recordOf } from "@lightstart/lib/json.ts";
import type { PhoneStore } from "./pairing.ts";

/** The limits from `docs/phone-control.md`. */
export const CONTROL_LIMITS = Object.freeze({
  commandBytes: 64 * 1024,
  stdinBytes: 512 * 1024,
  outputBytes: 4 * 1024 * 1024,
  jobs: 4,
  minTimeoutMs: 1000,
  maxTimeoutMs: 600_000,
  defaultTimeoutMs: 60_000,
});

const REASONS = ["", "timeout", "stopped", "too-much", "failed"] as const;
/** The reason an `exit` event carries. */
export type StopReason = (typeof REASONS)[number];
const MODES = ["home", "anywhere"] as const;
/** The mode a listen reports. */
export type ControlMode = (typeof MODES)[number];

/** One job as handed to the phone. */
export interface ControlJob {
  id: string;
  command: string;
  stdin: string;
  timeoutMs: number;
}

/** The answer to a listen. */
export type ListenAnswer =
  | { ok: true; wants: boolean; reason: string; jobs: ControlJob[]; cancel: string[] }
  | { ok: false; message: string };

/** The answer to a report. */
export type ReportAnswer = { ok: true; unknown: string[] } | { ok: false; message: string };

/** The answer to refuse or stop. */
export type ControlAnswer = { ok: true } | { ok: false; message: string };

/** One event a run streams to its caller. The last is always `exit` or `error`. */
export type RunEvent =
  | { type: "waiting" }
  | { type: "asking" }
  | { type: "start" }
  | { type: "out"; data: string }
  | { type: "err"; data: string }
  | { type: "exit"; code: number; reason: string }
  | { type: "error"; message: string };

/** One listening phone as `/v1/control` lists it. */
export interface PhoneSummary {
  id: string;
  name: string;
  mode: ControlMode;
  until: number;
  allowed: boolean;
}

/** What `PhoneControl` takes. */
export interface ControlOptions {
  /** The paired phones, for names and to tell a removed phone from a known one. */
  phones?: PhoneStore;
  holdMs?: number;
  listeningMs?: number;
  lostMs?: number;
  askMs?: number;
  maxCommandBytes?: number;
  maxStdinBytes?: number;
  maxOutputBytes?: number;
  maxJobs?: number;
  minTimeoutMs?: number;
  maxTimeoutMs?: number;
  defaultTimeoutMs?: number;
  now?: () => number;
}

/** What `run` returns: the client's way to cancel the job. */
export interface RunHandle {
  cancel(): void;
}

interface ParsedRun {
  command: string;
  stdin: string;
  timeoutMs: number;
  reason: string;
  phone?: string;
}

interface ListenRequest {
  mode: ControlMode;
  until: number;
  allowed: boolean;
  asked: boolean;
}

interface HeldListen {
  request: ListenRequest;
  resolve(answer: ListenAnswer): void;
  timer: ReturnType<typeof setTimeout>;
}

interface Job {
  id: string;
  phoneId: string;
  command: string;
  stdin: string;
  timeoutMs: number;
  reason: string;
  onEvent(event: RunEvent): void;
  askTimer: ReturnType<typeof setTimeout> | null;
  /** Ends a job whose phone still listens but never says how it went. */
  endTimer: ReturnType<typeof setTimeout> | null;
  lastActivity: number;
  outputBytes: number;
  started: boolean;
  ended: boolean;
  askingSent: boolean;
}

interface PhoneState {
  lastListen: { mode: ControlMode; until: number; allowed: boolean } | null;
  asked: boolean;
  held: HeldListen | null;
  endedAt: number | null;
  waiting: Map<string, Job>;
  handed: Map<string, Job>;
  cancelled: Set<string>;
  cancelNews: boolean;
  lostTimer: ReturnType<typeof setTimeout> | null;
  /** The last report taken and its answer: the phone sends it again when the answer was lost. */
  lastBatch: { id: string; answer: ReportAnswer } | null;
}

interface ParsedEvent {
  id: string;
  kind: "start" | "out" | "err" | "exit";
  bytes: Bytes | null;
  code: number | null;
  reason: StopReason;
}

const emptyAnswer: ListenAnswer = { ok: true, wants: false, reason: "", jobs: [], cancel: [] };
const MAX_EVENT_DATA = 8 * 1024 * 1024;
const MAX_EVENT_COUNT = 10_000;
const MAX_ID = 300;
const MAX_REASON = 2000;

const isInteger = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value);
const bad = (message: string): { ok: false; message: string } => ({ ok: false, message });

const parseMode = (value: unknown): ControlMode | null =>
  value === "home" || value === "anywhere" ? value : null;

const parseListen = (record: Record<string, unknown>): ListenRequest | string => {
  if (record["op"] !== undefined && record["op"] !== "listen") return "op must be listen";
  const mode = parseMode(record["mode"]);
  if (mode === null) return "mode must be home or anywhere";
  const until = record["until"];
  if (!isInteger(until) || until < 0 || !Number.isSafeInteger(until)) {
    return "until must be a whole number of milliseconds";
  }
  const allowed = record["allowed"];
  if (typeof allowed !== "boolean") return "allowed must be a boolean";
  const asked = record["asked"];
  if (typeof asked !== "boolean") return "asked must be a boolean";
  return { mode, until, allowed, asked };
};

const parseEvent = (value: unknown, index: number): ParsedEvent | string => {
  const record = recordOf(value);
  if (record === null) return "event " + String(index) + " is not an object";
  const id = record["id"];
  if (typeof id !== "string" || id.length === 0 || id.length > MAX_ID) {
    return "event " + String(index) + " needs an id";
  }
  const kind = record["kind"];
  if (kind !== "start" && kind !== "out" && kind !== "err" && kind !== "exit") {
    return "event " + String(index) + " has an unknown kind";
  }
  let bytes: Bytes | null = null;
  const data = record["data"];
  if (data !== undefined) {
    if (typeof data !== "string") return "event " + String(index) + " data must be a string";
    if (data.length > Math.ceil(MAX_EVENT_DATA / 3) * 4 + 4) {
      return "event " + String(index) + " data is too large";
    }
    let decoded: Bytes;
    try {
      decoded = decodeBase64(data);
    } catch {
      return "event " + String(index) + " data is not base64";
    }
    if (decoded.length > MAX_EVENT_DATA) return "event " + String(index) + " data is too large";
    if (kind === "out" || kind === "err") bytes = decoded;
  } else if (kind === "out" || kind === "err") {
    return "event " + String(index) + " needs data";
  }
  let code: number | null = null;
  const rawCode = record["code"];
  if (rawCode !== undefined) {
    if (!isInteger(rawCode) || !Number.isSafeInteger(rawCode)) {
      return "event " + String(index) + " code must be a whole number";
    }
    code = rawCode;
  }
  let reason: StopReason = "";
  const rawReason = record["reason"];
  if (rawReason !== undefined) {
    if (typeof rawReason !== "string" || !(REASONS as readonly string[]).includes(rawReason)) {
      return "event " + String(index) + " reason is not known";
    }
    reason = rawReason as StopReason;
  }
  if (kind === "exit" && code === null) return "event " + String(index) + " exit needs code";
  return { id, kind, bytes, code, reason };
};

const parseEvents = (value: unknown): ParsedEvent[] | string => {
  if (!Array.isArray(value)) return "events must be an array";
  if (value.length > MAX_EVENT_COUNT) return "too many events in one report";
  const events: ParsedEvent[] = [];
  for (let index = 0; index < value.length; index += 1) {
    const event = parseEvent(value[index], index);
    if (typeof event === "string") return event;
    events.push(event);
  }
  return events;
};

/** The computer's jobs, their phone's listen states, and the timers that end them. */
export class PhoneControl {
  private readonly phoneStore: PhoneStore | undefined;
  private readonly holdMs: number;
  private readonly listeningMs: number;
  private readonly lostMs: number;
  private readonly askMs: number;
  private readonly maxCommandBytes: number;
  private readonly maxStdinBytes: number;
  private readonly maxOutputBytes: number;
  private readonly maxJobs: number;
  private readonly minTimeoutMs: number;
  private readonly maxTimeoutMs: number;
  private readonly defaultTimeoutMs: number;
  private readonly now: () => number;
  private readonly states = new Map<string, PhoneState>();

  constructor(options: ControlOptions = {}) {
    this.phoneStore = options.phones;
    this.holdMs = options.holdMs ?? 20_000;
    this.listeningMs = options.listeningMs ?? 10_000;
    this.lostMs = options.lostMs ?? 60_000;
    this.askMs = options.askMs ?? 120_000;
    this.maxCommandBytes = options.maxCommandBytes ?? CONTROL_LIMITS.commandBytes;
    this.maxStdinBytes = options.maxStdinBytes ?? CONTROL_LIMITS.stdinBytes;
    this.maxOutputBytes = options.maxOutputBytes ?? CONTROL_LIMITS.outputBytes;
    this.maxJobs = options.maxJobs ?? CONTROL_LIMITS.jobs;
    this.minTimeoutMs = options.minTimeoutMs ?? CONTROL_LIMITS.minTimeoutMs;
    this.maxTimeoutMs = options.maxTimeoutMs ?? CONTROL_LIMITS.maxTimeoutMs;
    this.defaultTimeoutMs = options.defaultTimeoutMs ?? CONTROL_LIMITS.defaultTimeoutMs;
    this.now = options.now ?? Date.now;
  }

  /**
   * Answer a phone's listen: at once when there is news (wants while not asked, jobs when
   * allowed, or a new cancellation), else held up to `holdMs`. A newer listen answers an
   * older one at once with nothing.
   */
  listen(phoneId: string, request: Record<string, unknown>): Promise<ListenAnswer> {
    const parsed = parseListen(request);
    if (typeof parsed === "string") return Promise.resolve(bad(parsed));
    const state = this.stateOf(phoneId);
    state.lastListen = { mode: parsed.mode, until: parsed.until, allowed: parsed.allowed };
    state.asked = parsed.asked;
    if (parsed.asked && !parsed.allowed) {
      for (const waiting of state.waiting.values()) {
        if (!waiting.askingSent) {
          waiting.askingSent = true;
          waiting.onEvent({ type: "asking" });
        }
      }
    }
    if (state.held !== null) this.resolveHeld(state, emptyAnswer, false);
    const immediate = this.hasNews(state, parsed);
    if (immediate) {
      const answer = this.buildAnswer(state, parsed);
      state.endedAt = this.now();
      this.scheduleLost(state);
      return Promise.resolve(answer);
    }
    return new Promise<ListenAnswer>((resolve) => {
      const timer = setTimeout(() => {
        if (state.held === null) return;
        const held = state.held;
        state.held = null;
        const answer = this.buildAnswer(state, held.request);
        state.endedAt = this.now();
        this.scheduleLost(state);
        held.resolve(answer);
      }, this.holdMs);
      state.held = { request: parsed, resolve, timer };
      this.scheduleLost(state);
    });
  }

  /** Take one batch of events from the phone; report the ids it does not have. */
  report(phoneId: string, request: Record<string, unknown>): ReportAnswer {
    if (request["op"] !== undefined && request["op"] !== "report") return bad("op must be report");
    const batch = request["batch"];
    if (typeof batch !== "string" || batch.length === 0 || batch.length > MAX_ID) return bad("a report needs a batch id");
    const events = parseEvents(request["events"]);
    if (typeof events === "string") return bad(events);
    const state = this.states.get(phoneId);
    if (state !== undefined && state.lastBatch !== null && state.lastBatch.id === batch) return state.lastBatch.answer;
    const unknown: string[] = [];
    const seenUnknown = new Set<string>();
    const now = this.now();
    const markUnknown = (id: string): void => {
      if (!seenUnknown.has(id)) {
        seenUnknown.add(id);
        unknown.push(id);
      }
      state?.cancelled.delete(id);
    };
    for (const event of events) {
      const job = state?.handed.get(event.id);
      if (job === undefined || job.phoneId !== phoneId || job.ended) {
        markUnknown(event.id);
        continue;
      }
      job.lastActivity = now;
      if (event.kind === "start") {
        if (!job.started) {
          job.started = true;
          job.onEvent({ type: "start" });
        }
      } else if (event.kind === "out" || event.kind === "err") {
        const bytes = event.bytes ?? new Uint8Array(0);
        if (job.outputBytes + bytes.length > this.maxOutputBytes) {
          const wasHanded = state !== undefined && state.handed.has(job.id);
          this.finish(job, { type: "exit", code: -1, reason: "too-much" });
          if (wasHanded && state !== undefined) {
            state.cancelled.add(job.id);
            state.cancelNews = true;
            this.wake(state);
          }
          markUnknown(event.id);
          continue;
        }
        job.outputBytes += bytes.length;
        job.onEvent({ type: event.kind, data: encodeBase64(bytes) });
      } else {
        this.finish(job, {
          type: "exit",
          code: event.code ?? 0,
          reason: event.reason,
        });
      }
    }
    const answer: ReportAnswer = { ok: true, unknown };
    if (state !== undefined) {
      state.lastBatch = { id: batch, answer };
      this.scheduleLost(state);
    }
    return answer;
  }

  /** The person said no: every waiting job fails and the next request asks again. */
  refuse(phoneId: string, request: Record<string, unknown> = {}): ControlAnswer {
    if (request["op"] !== undefined && request["op"] !== "refuse") return bad("op must be refuse");
    const state = this.states.get(phoneId);
    if (state === undefined) return { ok: true };
    state.asked = false;
    if (state.held !== null) state.held.request.asked = false;
    for (const job of [...state.waiting.values()]) {
      this.finish(job, { type: "error", message: "the person refused" });
    }
    if (state.held !== null) {
      const held = state.held;
      const answer = this.buildAnswer(state, held.request);
      this.resolveHeld(state, answer, true);
    }
    this.scheduleLost(state);
    return { ok: true };
  }

  /** Control was turned off on the phone: every job fails and a handed one is cancelled. */
  stop(phoneId: string, request: Record<string, unknown> = {}): ControlAnswer {
    if (request["op"] !== undefined && request["op"] !== "stop") return bad("op must be stop");
    const state = this.states.get(phoneId);
    if (state === undefined) return { ok: true };
    state.asked = false;
    if (state.held !== null) state.held.request.asked = false;
    let cancelledOne = false;
    for (const job of [...state.waiting.values()]) {
      this.finish(job, { type: "error", message: "control was stopped" });
    }
    for (const job of [...state.handed.values()]) {
      const wasHanded = state.handed.has(job.id);
      this.finish(job, { type: "error", message: "control was stopped" });
      if (wasHanded) {
        state.cancelled.add(job.id);
        cancelledOne = true;
      }
    }
    if (cancelledOne) state.cancelNews = true;
    if (state.held !== null) {
      const held = state.held;
      const answer = this.buildAnswer(state, held.request);
      this.resolveHeld(state, answer, true);
    }
    // Off means not listening from now on, until the phone listens again.
    state.lastListen = null;
    state.endedAt = null;
    this.scheduleLost(state);
    return { ok: true };
  }

  /** The listening phones, with their last listen state. */
  phones(): PhoneSummary[] {
    const names = new Map<string, string>();
    if (this.phoneStore !== undefined) {
      for (const phone of this.phoneStore.list()) names.set(phone.id, phone.name);
    }
    const now = this.now();
    const out: PhoneSummary[] = [];
    for (const [id, state] of this.states) {
      if (!this.isListening(state, now) || state.lastListen === null) continue;
      out.push({
        id,
        name: names.get(id) ?? "",
        mode: state.lastListen.mode,
        until: state.lastListen.until,
        allowed: state.lastListen.allowed,
      });
    }
    return out;
  }

  /**
   * Start one job for a listening phone. Events stream to `onEvent` and end with exactly one
   * `exit` or `error`; the returned `cancel` ends the job and tells the phone to stop it.
   */
  run(request: Record<string, unknown>, onEvent: (event: RunEvent) => void): RunHandle {
    const fail = (message: string): RunHandle => {
      onEvent({ type: "error", message });
      return { cancel: (): void => undefined };
    };
    const parsed = this.parseRun(request);
    if (typeof parsed === "string") return fail(parsed);
    const phoneId = this.pickPhone(parsed.phone);
    if (typeof phoneId !== "string") return fail(phoneId.message);
    const state = this.states.get(phoneId);
    if (state === undefined) return fail("the phone is not listening");
    if (state.waiting.size + state.handed.size >= this.maxJobs) {
      return fail("the phone already has " + String(this.maxJobs) + " jobs at once");
    }
    const job: Job = {
      id: randomUUID(),
      phoneId,
      command: parsed.command,
      stdin: parsed.stdin,
      timeoutMs: parsed.timeoutMs,
      reason: parsed.reason,
      onEvent,
      askTimer: null,
      endTimer: null,
      lastActivity: this.now(),
      outputBytes: 0,
      started: false,
      ended: false,
      askingSent: false,
    };
    state.waiting.set(job.id, job);
    onEvent({ type: "waiting" });
    if (state.asked && state.waiting.size > 0 && state.lastListen !== null && !state.lastListen.allowed) {
      for (const waiting of state.waiting.values()) {
        if (!waiting.askingSent) {
          waiting.askingSent = true;
          waiting.onEvent({ type: "asking" });
        }
      }
    }
    // Kept for an allowed phone too: one that goes out of reach never takes the job.
    job.askTimer = setTimeout(() => {
      job.askTimer = null;
      if (job.ended || state.waiting.get(job.id) === undefined) return;
      if (state.lastListen !== null && state.lastListen.allowed) {
        this.finish(job, { type: "error", message: "the phone did not take the job in time" });
        return;
      }
      state.asked = false;
      if (state.held !== null) state.held.request.asked = false;
      this.finish(job, { type: "error", message: "the person did not allow the job in time" });
      if (state.held !== null) {
        const held = state.held;
        const answer = this.buildAnswer(state, held.request);
        this.resolveHeld(state, answer, true);
      }
    }, this.askMs);
    this.wake(state);
    return {
      cancel: (): void => {
        this.cancelJob(job);
      },
    };
  }

  /** Forget one phone: its held listen ends and every job fails. */
  forget(phoneId: string): void {
    const state = this.states.get(phoneId);
    if (state === undefined) return;
    this.states.delete(phoneId);
    if (state.lostTimer !== null) {
      clearTimeout(state.lostTimer);
      state.lostTimer = null;
    }
    for (const job of [...state.waiting.values(), ...state.handed.values()]) {
      this.finish(job, { type: "error", message: "the phone is no longer paired" });
    }
    if (state.held !== null) {
      const held = state.held;
      clearTimeout(held.timer);
      state.held = null;
      held.resolve(emptyAnswer);
    }
  }

  /** Forget every phone and end every job. */
  close(): void {
    for (const id of [...this.states.keys()]) this.forget(id);
  }

  private stateOf(phoneId: string): PhoneState {
    let state = this.states.get(phoneId);
    if (state === undefined) {
      state = {
        lastListen: null,
        asked: false,
        held: null,
        endedAt: null,
        waiting: new Map(),
        handed: new Map(),
        cancelled: new Set(),
        cancelNews: false,
        lostTimer: null,
        lastBatch: null,
      };
      this.states.set(phoneId, state);
    }
    return state;
  }

  private isListening(state: PhoneState, now: number): boolean {
    if (state.held !== null) return true;
    return state.endedAt !== null && now - state.endedAt < this.listeningMs;
  }

  private hasNews(state: PhoneState, request: ListenRequest): boolean {
    if (request.allowed && state.waiting.size > 0) return true;
    if (!request.allowed && !request.asked && state.waiting.size > 0) return true;
    return state.cancelNews;
  }

  private buildAnswer(state: PhoneState, request: ListenRequest): ListenAnswer {
    const jobs: ControlJob[] = [];
    if (request.allowed) {
      for (const job of [...state.waiting.values()]) {
        state.waiting.delete(job.id);
        job.lastActivity = this.now();
        if (job.askTimer !== null) {
          clearTimeout(job.askTimer);
          job.askTimer = null;
        }
        state.handed.set(job.id, job);
        this.watchEnd(job, job.timeoutMs + this.lostMs);
        jobs.push({
          id: job.id,
          command: job.command,
          stdin: job.stdin,
          timeoutMs: job.timeoutMs,
        });
      }
    }
    const wants = !request.allowed && state.waiting.size > 0;
    const firstWaiting = state.waiting.values().next().value as Job | undefined;
    const cancel = [...state.cancelled];
    state.cancelNews = false;
    return {
      ok: true,
      wants,
      reason: wants ? (firstWaiting?.reason ?? "") : "",
      jobs,
      cancel,
    };
  }

  private resolveHeld(state: PhoneState, answer: ListenAnswer, force: boolean): void {
    const held = state.held;
    if (held === null) return;
    if (!force) {
      clearTimeout(held.timer);
      state.held = null;
      state.endedAt = this.now();
      held.resolve(emptyAnswer);
      return;
    }
    clearTimeout(held.timer);
    state.held = null;
    state.endedAt = this.now();
    held.resolve(answer);
    this.scheduleLost(state);
  }

  private wake(state: PhoneState): void {
    const held = state.held;
    if (held === null) return;
    const request = held.request;
    const deliver = request.allowed && state.waiting.size > 0;
    const wants = !request.allowed && !request.asked && state.waiting.size > 0;
    if (!deliver && !wants && !state.cancelNews) return;
    clearTimeout(held.timer);
    state.held = null;
    const answer = this.buildAnswer(state, request);
    state.endedAt = this.now();
    this.scheduleLost(state);
    held.resolve(answer);
  }

  private watchEnd(job: Job, ms: number): void {
    job.endTimer = setTimeout(() => {
      job.endTimer = null;
      if (job.ended) return;
      const quiet = this.now() - job.lastActivity;
      if (quiet >= this.lostMs) this.loseJob(job);
      else this.watchEnd(job, this.lostMs - quiet);
    }, ms);
  }

  private finish(job: Job, event: RunEvent): boolean {
    if (job.ended) return false;
    job.ended = true;
    if (job.endTimer !== null) {
      clearTimeout(job.endTimer);
      job.endTimer = null;
    }
    if (job.askTimer !== null) {
      clearTimeout(job.askTimer);
      job.askTimer = null;
    }
    const state = this.states.get(job.phoneId);
    if (state !== undefined) {
      state.waiting.delete(job.id);
      state.handed.delete(job.id);
    }
    job.onEvent(event);
    return true;
  }

  private cancelJob(job: Job): void {
    if (job.ended) return;
    const state = this.states.get(job.phoneId);
    const wasHanded = state !== undefined && state.handed.has(job.id);
    this.finish(job, { type: "error", message: "the client cancelled the job" });
    if (wasHanded && state !== undefined) {
      state.cancelled.add(job.id);
      state.cancelNews = true;
      this.wake(state);
    }
    if (state !== undefined) this.scheduleLost(state);
  }

  private scheduleLost(state: PhoneState): void {
    if (state.lostTimer !== null) {
      clearTimeout(state.lostTimer);
      state.lostTimer = null;
    }
    if (state.held !== null) return;
    const now = this.now();
    const listenEnd = state.endedAt === null ? 0 : state.endedAt + this.listeningMs;
    let earliest: number | null = null;
    for (const job of [...state.handed.values()]) {
      const deadline = job.lastActivity + this.lostMs;
      const checkAt = Math.max(deadline, listenEnd);
      if (checkAt <= now) {
        this.loseJob(job);
        continue;
      }
      if (earliest === null || checkAt < earliest) earliest = checkAt;
    }
    if (earliest === null) return;
    state.lostTimer = setTimeout(() => {
      state.lostTimer = null;
      this.scheduleLost(state);
    }, Math.max(0, earliest - now));
  }

  private loseJob(job: Job): void {
    const state = this.states.get(job.phoneId);
    const wasHanded = state !== undefined && state.handed.has(job.id);
    this.finish(job, { type: "error", message: "the job was lost" });
    if (wasHanded && state !== undefined) {
      state.cancelled.add(job.id);
      state.cancelNews = true;
      this.wake(state);
    }
  }

  private parseRun(record: Record<string, unknown>): ParsedRun | string {
    const command = record["command"];
    if (typeof command !== "string" || command.length === 0) return "command must be a non-empty string";
    if (Buffer.byteLength(command, "utf8") > this.maxCommandBytes) {
      return "command must be at most " + String(this.maxCommandBytes) + " bytes";
    }
    let stdin = "";
    if (record["stdin"] !== undefined) {
      const raw = record["stdin"];
      if (typeof raw !== "string") return "stdin must be base64";
      let bytes: Bytes;
      try {
        bytes = decodeBase64(raw);
      } catch {
        return "stdin is not base64";
      }
      if (bytes.length > this.maxStdinBytes) {
        return "stdin must be at most " + String(this.maxStdinBytes) + " bytes";
      }
      stdin = encodeBase64(bytes);
    }
    let timeoutMs = this.defaultTimeoutMs;
    if (record["timeoutMs"] !== undefined) {
      const value = record["timeoutMs"];
      if (!isInteger(value) || value < this.minTimeoutMs || value > this.maxTimeoutMs) {
        return (
          "timeoutMs must be a whole number from " +
          String(this.minTimeoutMs) +
          " to " +
          String(this.maxTimeoutMs)
        );
      }
      timeoutMs = value;
    }
    let reason = "";
    if (record["reason"] !== undefined) {
      const value = record["reason"];
      if (typeof value !== "string" || value.length > MAX_REASON) {
        return "reason must be a string of at most " + String(MAX_REASON) + " characters";
      }
      reason = value;
    }
    let phone: string | undefined;
    if (record["phone"] !== undefined) {
      const value = record["phone"];
      if (typeof value !== "string" || value.length === 0 || value.length > MAX_ID) {
        return "phone must be a phone id";
      }
      phone = value;
    }
    return { command, stdin, timeoutMs, reason, phone };
  }

  private pickPhone(requested: string | undefined): string | { message: string } {
    const known = new Set<string>();
    if (this.phoneStore !== undefined) {
      for (const phone of this.phoneStore.list()) known.add(phone.id);
    }
    const now = this.now();
    const listening = (id: string): boolean => {
      if (this.phoneStore !== undefined && !known.has(id)) return false;
      const state = this.states.get(id);
      return state !== undefined && this.isListening(state, now);
    };
    if (requested !== undefined) {
      if (this.phoneStore !== undefined && !known.has(requested)) return { message: "no such phone" };
      if (!listening(requested)) return { message: "the phone is not listening" };
      return requested;
    }
    const ids = this.phoneStore !== undefined ? [...known] : [...this.states.keys()];
    const onlyListening = ids.filter((id) => listening(id));
    if (onlyListening.length === 0) return { message: "no phone is listening" };
    if (onlyListening.length > 1) return { message: "more than one phone is listening; name one with phone" };
    return onlyListening[0] as string;
  }
}
