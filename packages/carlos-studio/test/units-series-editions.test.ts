// node-only
import { done, eq, ok, throws } from "@lightstart/test/assert.ts";
import { EDGES, STATUSES, canTransition, newEdition, transition, waitsOnYou } from "../units/series/lib/editions.js";

/** @import { SeriesEdition, SeriesEditionEvent, SeriesEditionStatus } from "../types.ts" */

const at = "2026-10-02T19:00:00.000Z";
/** @param {SeriesEditionStatus} status */
const inState = (status) => /** @type {SeriesEdition} */ ({ ...newEdition(at), status });

/** @type {Array<[SeriesEditionStatus, SeriesEditionEvent, SeriesEditionStatus]>} */
const LEGAL = [
  ["listed", "complete", "filled"],
  ["filled", "incomplete", "listed"],
  ["listed", "start", "rendering"],
  ["filled", "start", "rendering"],
  ["rendering", "defer", "listed"],
  ["rendering", "render", "rendered"],
  ["rendering", "auto", "approved"],
  ["rendered", "approve", "approved"],
  ["approved", "unapprove", "rendered"],
  ["approved", "publish", "published"],
  ["listed", "skip", "skipped"],
  ["filled", "skip", "skipped"],
  ["rendering", "fail", "failed"],
  ["failed", "retry", "rendering"],
  ["rendered", "refill", "rendering"],
  ["approved", "refill", "rendering"],
];

const main = (): void => {
  const fresh = newEdition(at, { inputs: { title: "Five bars" } });
  eq("an edition starts listed with nothing made: status", fresh.status, "listed");
  eq("an edition starts listed with nothing made: projects", JSON.stringify(fresh.projects), "[]");
  eq("an edition starts listed with nothing made: post", String(fresh.postId), "null");
  eq("an edition starts listed with nothing made: inputs", JSON.stringify(fresh.inputs), JSON.stringify({ title: "Five bars" }));

  for (const [from, event, to] of LEGAL) {
    const next = transition(inState(from), event, { error: null, updatedAt: "2026-10-01T00:00:00.000Z" });
    eq(`${from} --${event}--> ${to}: status`, next.status, to);
    eq(`${from} --${event}--> ${to}: updatedAt`, next.updatedAt, "2026-10-01T00:00:00.000Z");
    eq(`${from} --${event}--> ${to}: at`, next.at, at);
  }

  const legal = new Set(LEGAL.map(([from, event]) => `${from}:${event}`));
  const table = new Set(Object.entries(EDGES).flatMap(([event, edge]) => edge.from.map((from) => `${from}:${event}`)));
  eq("covers every edge of the table and nothing else", JSON.stringify([...table].sort()), JSON.stringify([...legal].sort()));

  let checked = 0;
  let legalEdgesThrow = 0;
  for (const status of STATUSES)
    for (const event of Object.keys(EDGES)) {
      if (legal.has(`${status}:${event}`)) continue;
      if (canTransition(status, /** @type {SeriesEditionEvent} */ (event))) legalEdgesThrow++;
      try {
        transition(inState(status), /** @type {SeriesEditionEvent} */ (event));
      } catch {
        checked++;
      }
    }
  eq("every illegal edge is reported and throws", String(legalEdgesThrow), "0");
  ok("more than sixty illegal edges are checked", checked > 60);

  throws("throws on an unknown event", () => transition(inState("listed"), /** @type {SeriesEditionEvent} */ ("explode")), "unknown edition event");

  const failed = transition(inState("rendering"), "fail", { error: "no photos" });
  eq("carries the patch", failed.error, "no photos");
  const retried = transition(failed, "retry", { error: null, startedAt: "2026-10-01T10:00:00.000Z" });
  eq("keeps the rest", String(retried.error), "null");
  eq("and the new patch", retried.startedAt, "2026-10-01T10:00:00.000Z");

  eq("rendered waits on you", String(waitsOnYou(inState("rendered"))), "true");
  eq("failed waits on you", String(waitsOnYou(inState("failed"))), "true");
  eq("listed does not", String(waitsOnYou(inState("listed"))), "false");
  eq("notified listed does", String(waitsOnYou({ ...inState("listed"), notifiedAt: at })), "true");
  eq("approved does not", String(waitsOnYou(inState("approved"))), "false");
};

main();
done();
