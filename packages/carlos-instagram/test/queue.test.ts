// node-only
/**
 * @file The queue rules over a fake clock: due order, backoff, the terminal
 * failures, a stale upload, and the failure shape a thrown error becomes.
 */

import { done, eq, eqn, ok } from "./support.js";
import { InstagramError } from "../errors.js";
import {
  EXPIRED_MEDIA,
  MAX_ATTEMPTS,
  STALE_AFTER_MS,
  backoffMs,
  dueJobs,
  isStale,
  toFailure,
  transition,
} from "../lib/queue.js";

const NOW = Date.parse("2026-09-25T18:30:00.000Z");
const MINUTE = 60000;
const ACCOUNT = "17841400000000001";

/** @param {Record<string, unknown>} [overrides] */
const job = (overrides = {}) => ({
  id: "j1",
  accountId: ACCOUNT,
  request: { accountId: ACCOUNT, kind: "image", items: [{ url: "https://media.test/media/a.jpg", mime: "image/jpeg" }] },
  hosted: [{ key: `${ACCOUNT}/a.jpg` }],
  dueAt: "2026-09-25T18:00:00.000Z",
  attempts: 0,
  lastError: null,
  status: "queued",
  createdAt: "2026-09-25T12:00:00.000Z",
  updatedAt: "2026-09-25T12:00:00.000Z",
  ...overrides,
});

const transient = { kind: "transient", message: "An unexpected error has occurred.", retryable: true, code: 1 };
const aspect = { kind: "aspect-ratio", message: "The aspect ratio is not supported.", retryable: false, code: 36003, subcode: 2207009 };

const main = async () => {
  {
    const queue = [
      job({ id: "late", dueAt: "2026-09-25T18:20:00.000Z" }),
      job({ id: "future", dueAt: "2026-09-25T19:00:00.000Z" }),
      job({ id: "early", dueAt: "2026-09-25T17:00:00.000Z" }),
      job({ id: "done", status: "published" }),
      job({ id: "running", status: "publishing" }),
      job({ id: "now", dueAt: "2026-09-25T18:30:00.000Z" }),
    ];
    eq("due jobs are queued and due, earliest first", JSON.stringify(dueJobs(queue, NOW).map((entry) => entry.id)), JSON.stringify(["early", "late", "now"]));
  }

  {
    eq("backoff climbs 1, 5, 15, 60 minutes", JSON.stringify([1, 2, 3, 4, 9].map((attempts) => backoffMs(attempts, "transient", NOW) / MINUTE)), JSON.stringify([1, 5, 15, 60, 60]));
    eq("quota waits for the next UTC day, five minutes in", new Date(NOW + backoffMs(1, "quota", NOW)).toISOString(), "2026-09-26T00:05:00.000Z");
    eq("a rate limit waits an hour", String(backoffMs(3, "rate-limit", NOW)), String(60 * MINUTE));
  }

  {
    const started = transition(job(), { type: "started" }, NOW);
    eq("started marks it publishing", started.status, "publishing");
    const result = { mediaId: "m1", permalink: "https://www.instagram.com/p/m1/", containerId: "c1", hostedUrls: [] };
    const published = transition(started, { type: "published", result }, NOW);
    eq("published keeps the result", JSON.stringify(published.result), JSON.stringify(result));
    eqn("and counts an attempt", published.attempts, 1);
    const retried = transition(job({ status: "publishing" }), { type: "failed", error: transient }, NOW);
    eq("a retryable failure queues it again", retried.status, "queued");
    eq("with the one-minute backoff", retried.dueAt, new Date(NOW + MINUTE).toISOString());
    const last = transition(job({ attempts: MAX_ATTEMPTS - 1 }), { type: "failed", error: transient }, NOW);
    eq("the last attempt fails for good even when retryable", last.status, "failed");
    eq("a final failure fails on the first try", transition(job(), { type: "failed", error: aspect }, NOW).status, "failed");
    eq("cancelled stops it", transition(job(), { type: "cancelled" }, NOW).status, "cancelled");
    eq("retried makes it due now", transition(job({ status: "failed" }), { type: "retried" }, NOW).dueAt, new Date(NOW).toISOString());
    const before = job();
    const copy = structuredClone(before);
    transition(before, { type: "failed", error: transient }, NOW);
    eq("transition never changes its argument", JSON.stringify(before), JSON.stringify(copy));
  }

  {
    eq("a 47-hour-old queued job with hosted media is stale", String(isStale(job({ createdAt: new Date(NOW - STALE_AFTER_MS - 1).toISOString() }), NOW)), "true");
    eq("a published job never goes stale", String(isStale(job({ createdAt: new Date(NOW - 3 * STALE_AFTER_MS).toISOString(), status: "published" }), NOW)), "false");
    eq("a URL-only job never goes stale", String(isStale(job({ createdAt: new Date(NOW - 3 * STALE_AFTER_MS).toISOString(), hosted: [] }), NOW)), "false");
    eq("the expired-media failure is final", String(EXPIRED_MEDIA.retryable), "false");
    const failure = toFailure(new InstagramError("The aspect ratio is not supported.", { code: 36003, subcode: 2207009 }));
    eq("an aspect-ratio error keeps its code", String(failure.code), "36003");
    eq("and its subcode", String(failure.subcode), "2207009");
    eq("and its kind", failure.kind, "aspect-ratio");
    eq("and is final", String(failure.retryable), "false");
    eq("a network failure is transient", JSON.stringify(toFailure(new TypeError("Failed to fetch"))), JSON.stringify({ message: "Failed to fetch", kind: "transient", retryable: true }));
  }

  done();
};

await main();
