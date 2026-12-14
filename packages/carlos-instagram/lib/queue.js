/**
 * The rules of the publish queue, apart from the controller that runs them:
 * which jobs are due, how long a failed job waits before the next try, what
 * each outcome makes of a job, when its hosted media has outlived the worker,
 * and the lock that lets one tab at a time run the queue.
 */

import { classifyError } from "../errors.js";

/** @import { InstagramErrorKind, PublishFailure, PublishLock, PublishLockOptions, QueueJob, QueueOutcome } from "../types.ts" */

/** How many times a job is tried before it fails for good. */
export const MAX_ATTEMPTS = 5;

const MINUTE = 60000;
export const HOUR = 60 * MINUTE;

/** How long a job may wait with hosted media: the worker keeps an upload 48 hours, and a job older than this fails first. */
export const STALE_AFTER_MS = 46 * HOUR;

const LADDER = Object.freeze([1, 5, 15, 60].map((minutes) => minutes * MINUTE));

/** The failure a job takes when its hosted media outlived the worker's TTL. */
export const EXPIRED_MEDIA = Object.freeze(
  /** @type {PublishFailure} */ ({
    kind: "expired-media",
    message: "The hosted media expired before the post was published.",
    retryable: false,
  }),
);

/** The failure a job takes when it was publishing and the tab running it went away. */
export const INTERRUPTED = Object.freeze(
  /** @type {PublishFailure} */ ({
    kind: "unknown",
    message: "Publishing stopped before Instagram confirmed the post. Check the account before trying again.",
    retryable: false,
  }),
);

/** @param {number} ms @returns {string} */
const iso = (ms) => new Date(ms).toISOString();

/**
 * The queued jobs whose time has come, earliest first.
 * @param {readonly QueueJob[]} queue
 * @param {number} now
 * @returns {QueueJob[]}
 */
export const dueJobs = (queue, now) =>
  queue
    .filter((job) => job.status === "queued" && Date.parse(job.dueAt) <= now)
    .sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt));

/**
 * How long a job waits after its `attempts`-th failed try: 1, 5, 15, then 60
 * minutes. A spent publishing quota waits for the next UTC day (plus five
 * minutes), a rate limit an hour.
 * @param {number} attempts
 * @param {InstagramErrorKind} kind
 * @param {number} [now]
 * @returns {number}
 */
export const backoffMs = (attempts, kind, now = Date.now()) => {
  if (kind === "quota") {
    const day = new Date(now);
    return Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate() + 1, 0, 5) - now;
  }
  if (kind === "rate-limit") return HOUR;
  return LADDER[Math.min(Math.max(attempts, 1), LADDER.length) - 1];
};

/**
 * The job after an outcome. `started` marks it publishing; `published` stores
 * the result; `failed` counts the attempt and puts the job back in the queue
 * after `backoffMs` while the error is retryable and attempts remain, else
 * fails it for good; `cancelled` stops it; `retried` makes it due now.
 * @param {QueueJob} job
 * @param {QueueOutcome} outcome
 * @param {number} [now]
 * @returns {QueueJob}
 */
export const transition = (job, outcome, now = Date.now()) => {
  const updatedAt = iso(now);
  if (outcome.type === "started") return { ...job, status: "publishing", updatedAt };
  if (outcome.type === "published")
    return { ...job, status: "published", attempts: job.attempts + 1, lastError: null, result: outcome.result, updatedAt };
  if (outcome.type === "cancelled") return { ...job, status: "cancelled", updatedAt };
  if (outcome.type === "retried") return { ...job, status: "queued", dueAt: iso(now), updatedAt };
  const { error } = outcome;
  const attempts = job.attempts + 1;
  const again = error.retryable && attempts < MAX_ATTEMPTS;
  return {
    ...job,
    status: again ? "queued" : "failed",
    attempts,
    lastError: error,
    dueAt: again ? iso(now + backoffMs(attempts, error.kind, now)) : job.dueAt,
    updatedAt,
  };
};

/**
 * Whether a queued job's hosted media is about to expire on the worker: it
 * was hosted when the job was created, more than `maxAgeMs` ago. A job whose
 * items were public URLs from the start never goes stale.
 * @param {QueueJob} job
 * @param {number} now
 * @param {number} [maxAgeMs]
 * @returns {boolean}
 */
export const isStale = (job, now, maxAgeMs = STALE_AFTER_MS) =>
  job.status === "queued" && job.hosted.length > 0 && now - Date.parse(job.createdAt) > maxAgeMs;

/**
 * A thrown error as the queue stores it and the events carry it.
 * @param {unknown} err
 * @returns {PublishFailure}
 */
export const toFailure = (err) => {
  const { kind, retryable } = classifyError(err);
  const { code, subcode, message } = /** @type {{ code?: unknown, subcode?: unknown, message?: unknown }} */ (
    err && typeof err === "object" ? err : {}
  );
  return {
    ...(typeof code === "number" ? { code } : {}),
    ...(typeof subcode === "number" ? { subcode } : {}),
    message: typeof message === "string" && message ? message : String(err),
    kind,
    retryable,
  };
};

/**
 * @param {string} name
 * @param {{ Channel: typeof BroadcastChannel | null, waitMs: number, heartbeatMs: number }} options
 * @returns {PublishLock}
 */
const channelLock = (name, { Channel, waitMs, heartbeatMs }) => {
  const id = crypto.randomUUID();
  const channel = Channel ? new Channel(name) : null;
  /** @type {{ unref?: () => void } | null} */ (/** @type {unknown} */ (channel))?.unref?.();
  let holding = false;
  let claiming = false;
  let beaten = false;
  /** @type {{ id: string, at: number } | null} */
  let heldBy = null;
  /** @param {"claim" | "held" | "released"} type */
  const post = (type) => channel?.postMessage({ type, id });
  if (channel)
    channel.onmessage = ({ data }) => {
      if (!data || typeof data !== "object" || data.id === id) return;
      if (data.type === "claim" && holding) post("held");
      else if (data.type === "claim" && claiming && data.id < id) beaten = true;
      else if (data.type === "held") heldBy = { id: data.id, at: Date.now() };
      else if (data.type === "released" && heldBy?.id === data.id) heldBy = null;
    };
  return {
    async acquire(fn) {
      if (holding || claiming) return false;
      if (heldBy && Date.now() - heldBy.at < heartbeatMs + waitMs) return false;
      heldBy = null;
      if (channel) {
        claiming = true;
        beaten = false;
        post("claim");
        await new Promise((resolve) => setTimeout(resolve, waitMs));
        claiming = false;
        if (beaten || heldBy) return false;
      }
      holding = true;
      const heartbeat = channel ? setInterval(() => post("held"), heartbeatMs) : null;
      try {
        await fn();
        return true;
      } finally {
        if (heartbeat) clearInterval(heartbeat);
        holding = false;
        post("released");
      }
    },
    close() {
      channel?.close();
    },
  };
};

/**
 * The lock one tab holds while it runs the queue, so two open tabs never
 * publish the same job. Web Locks (`navigator.locks`, asked `ifAvailable`)
 * where the browser has them; elsewhere a claim on a `BroadcastChannel`: the
 * tab posts `claim`, waits `waitMs` and yields when a holder answered (a
 * holder repeats itself every `heartbeatMs`, so a tab that went away stops
 * blocking the others), and the lower id wins two claims made at once.
 * `acquire` answers whether `fn` ran.
 * @param {string} name
 * @param {PublishLockOptions} [options]
 * @returns {PublishLock}
 */
export const createPublishLock = (
  name,
  {
    locks = globalThis.navigator?.locks ?? null,
    Channel = globalThis.BroadcastChannel ?? null,
    waitMs = 1000,
    heartbeatMs = 30000,
  } = {},
) => {
  if (!locks) return channelLock(name, { Channel, waitMs, heartbeatMs });
  return {
    acquire: async (fn) =>
      await locks.request(name, { ifAvailable: true }, async (lock) => {
        if (!lock) return false;
        await fn();
        return true;
      }),
    close() {},
  };
};
