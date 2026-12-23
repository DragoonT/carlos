/**
 * @file The phone's control client over the paired AI host: one sealed session that only listens and
 * one that only reports, each one request at a time because a Noise counter cannot take answers out
 * of order. Answers are checked and every job is parsed defensively; a malformed job is dropped.
 */
import { PairedSession } from "./session.ts";
import type { PairedSessionOptions } from "./session.ts";

/** Which address the phone may use to listen. */
export type HostControlMode = "home" | "anywhere";

/** One command the host hands to the phone. */
export interface HostControlJob {
  id: string;
  command: string;
  /** Base64. */
  stdin: string;
  timeoutMs: number;
}

/** What the phone tells the host on each listen. */
export interface HostControlListenRequest {
  mode: HostControlMode;
  /** When Anywhere ends, ms since the epoch; 0 for At home. */
  until: number;
  allowed: boolean;
  asked: boolean;
}

/** What the host answers to a listen: whether it wants control, why, the jobs and the cancels. */
export interface HostControlListenAnswer {
  wants: boolean;
  reason: string;
  jobs: HostControlJob[];
  cancel: string[];
}

/** The kinds of events a command reports. */
export type HostControlEventKind = "start" | "out" | "err" | "exit";

/** Why a command ended, or "" when it ended by itself. */
export type HostControlReason = "" | "timeout" | "stopped" | "too-much" | "failed";

/** One event about a command. */
export interface HostControlEvent {
  id: string;
  kind: HostControlEventKind;
  /** Base64 output, "" for start and exit. */
  data: string;
  /** The exit code for exit, 0 otherwise. */
  code: number;
  reason: HostControlReason;
}

/** The phone's control client: listen, report events, refuse and stop. */
export interface HostControl {
  listen(request: HostControlListenRequest, signal?: AbortSignal): Promise<HostControlListenAnswer>;
  /** `batch` names this report: the same one sent again is not taken twice. Answers the unknown jobs. */
  report(events: HostControlEvent[], batch: string): Promise<string[]>;
  refuse(): Promise<void>;
  stop(): Promise<void>;
  close(): Promise<void>;
}

const BASE64 = /^[A-Za-z0-9+/]*={0,2}$/;

const recordOf = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const stringOf = (value: unknown): string => (typeof value === "string" ? value : "");

const rowsOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const parseJob = (value: unknown): HostControlJob | null => {
  const record = recordOf(value);
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  if (typeof record["command"] !== "string") return null;
  const stdin = record["stdin"];
  if (typeof stdin !== "string" || stdin.length % 4 !== 0 || !BASE64.test(stdin)) return null;
  const timeoutMs = record["timeoutMs"];
  if (typeof timeoutMs !== "number" || !Number.isFinite(timeoutMs) || timeoutMs <= 0) return null;
  return { id, command: record["command"], stdin, timeoutMs };
};

const checkAnswer = (value: unknown): Record<string, unknown> => {
  const answer = recordOf(value);
  if (answer["ok"] !== true) {
    const message = stringOf(answer["message"]);
    throw new Error(message.length > 0 ? message : "The AI host refused the control request.");
  }
  return answer;
};

const parseListen = (value: unknown): HostControlListenAnswer => {
  const answer = checkAnswer(value);
  const jobs: HostControlJob[] = [];
  for (const row of rowsOf(answer["jobs"])) {
    const job = parseJob(row);
    if (job !== null) jobs.push(job);
  }
  const cancel: string[] = [];
  for (const row of rowsOf(answer["cancel"])) {
    if (typeof row === "string" && row.length > 0) cancel.push(row);
  }
  return {
    wants: answer["wants"] === true,
    reason: stringOf(answer["reason"]),
    jobs,
    cancel,
  };
};

const parseReport = (value: unknown): string[] => {
  const answer = checkAnswer(value);
  const unknown: string[] = [];
  for (const row of rowsOf(answer["unknown"])) {
    if (typeof row === "string" && row.length > 0) unknown.push(row);
  }
  return unknown;
};

/** How long a listen may take: the host answers within 20 seconds, so later means the way is gone. */
export const LISTEN_LIMIT_MS = 35_000;
/** How long any other request may take. */
export const REQUEST_LIMIT_MS = 20_000;

/** What `hostControl` takes besides the pairing. */
export interface HostControlOptions {
  /**
   * An answer to a listen that was given up on before it came. The host hands a command over once,
   * so one in a late answer is run from here or never.
   */
  onLate?: (answer: HostControlListenAnswer) => void;
  listenLimitMs?: number;
  requestLimitMs?: number;
}

/** The phone's control client over a paired AI host, with two sealed sessions. */
export const hostControl = (options: PairedSessionOptions, control: HostControlOptions = {}): HostControl => {
  const listenLimitMs = control.listenLimitMs ?? LISTEN_LIMIT_MS;
  const requestLimitMs = control.requestLimitMs ?? REQUEST_LIMIT_MS;
  const ending = new AbortController();

  /** One sealed session carrying one request at a time, replaced after any failure. */
  const lane = () => {
    let session = new PairedSession(options);
    let chain: Promise<unknown> = Promise.resolve();
    const send = async (
      value: unknown,
      limitMs: number,
      signal: AbortSignal | undefined,
      late: ((answer: unknown) => void) | undefined,
    ): Promise<unknown> => {
      if (ending.signal.aborted) throw new Error("The control client is closed.");
      if (signal?.aborted === true) throw new Error("The control request was aborted.");
      const used = session;
      const work = used.request("/v2/control", value);
      let giveUp: (error: Error) => void = () => undefined;
      const givenUp = new Promise<never>((_resolve, reject) => {
        giveUp = reject;
      });
      const aborted = () => giveUp(new Error("The control request was aborted."));
      signal?.addEventListener("abort", aborted, { once: true });
      ending.signal.addEventListener("abort", aborted, { once: true });
      const timer = setTimeout(() => giveUp(new Error("The AI host could not be reached: timed out")), limitMs);
      try {
        return await Promise.race([work, givenUp]);
      } catch (error) {
        // The answer may still come and move the session's counter: nothing else may use it.
        session = new PairedSession(options);
        void work.then(late ?? (() => undefined), () => undefined);
        throw error;
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener("abort", aborted);
        ending.signal.removeEventListener("abort", aborted);
      }
    };
    return {
      request(value: unknown, limitMs: number, signal?: AbortSignal, late?: (answer: unknown) => void): Promise<unknown> {
        const run = () => send(value, limitMs, signal, late);
        const next = chain.then(run, run);
        chain = next.catch(() => undefined);
        return next;
      },
      async close(): Promise<void> {
        await chain;
        await session.close();
      },
    };
  };

  const listening = lane();
  const reporting = lane();
  const late = (answer: unknown): void => {
    try {
      control.onLate?.(parseListen(answer));
    } catch {
      // A late answer that says nothing usable is dropped.
    }
  };

  return {
    async listen(request, signal) {
      return parseListen(await listening.request({ op: "listen", ...request }, listenLimitMs, signal, late));
    },
    async report(events, batch) {
      return parseReport(await reporting.request({ op: "report", batch, events }, requestLimitMs));
    },
    async refuse() {
      checkAnswer(await reporting.request({ op: "refuse" }, requestLimitMs));
    },
    async stop() {
      checkAnswer(await reporting.request({ op: "stop" }, requestLimitMs));
    },
    async close() {
      ending.abort();
      await Promise.allSettled([listening.close(), reporting.close()]);
    },
  };
};
