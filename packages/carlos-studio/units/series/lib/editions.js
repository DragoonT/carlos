/**
 * An edition's life: listed until its inputs are complete, rendering while
 * the pipeline fills and draws it, rendered for review or approved to go out,
 * then published. Every move goes through `transition`, which throws on an
 * edge the table does not have. Pure.
 */

/** @import { SeriesEdition, SeriesEditionEvent, SeriesEditionStatus } from "../../../types.ts" */

/** @type {Record<SeriesEditionEvent, { from: SeriesEditionStatus[], to: SeriesEditionStatus }>} */
export const EDGES = {
  complete: { from: ["listed"], to: "filled" },
  incomplete: { from: ["filled"], to: "listed" },
  start: { from: ["listed", "filled"], to: "rendering" },
  defer: { from: ["rendering"], to: "listed" },
  render: { from: ["rendering"], to: "rendered" },
  auto: { from: ["rendering"], to: "approved" },
  approve: { from: ["rendered"], to: "approved" },
  unapprove: { from: ["approved"], to: "rendered" },
  publish: { from: ["approved"], to: "published" },
  skip: { from: ["listed", "filled"], to: "skipped" },
  fail: { from: ["rendering"], to: "failed" },
  retry: { from: ["failed"], to: "rendering" },
  refill: { from: ["rendered", "approved"], to: "rendering" },
};

/** @type {SeriesEditionStatus[]} */
export const STATUSES = ["listed", "filled", "rendering", "rendered", "approved", "published", "skipped", "failed"];

/** @param {SeriesEditionStatus} status @param {SeriesEditionEvent} event */
export const canTransition = (status, event) => !!EDGES[event]?.from.includes(status);

/**
 * The edition after `event`, with `patch` laid over it.
 * @param {SeriesEdition} edition
 * @param {SeriesEditionEvent} event
 * @param {Partial<SeriesEdition>} [patch]
 * @returns {SeriesEdition}
 */
export const transition = (edition, event, patch = {}) => {
  const edge = EDGES[event];
  if (!edge) throw new Error(`unknown edition event "${event}"`);
  if (!edge.from.includes(edition.status)) throw new Error(`an edition that is ${edition.status} cannot ${event}`);
  return { ...edition, ...patch, status: edge.to, updatedAt: patch.updatedAt || new Date().toISOString() };
};

/**
 * A fresh edition for the run at `at`.
 * @param {string} at
 * @param {Partial<SeriesEdition>} [init]
 * @returns {SeriesEdition}
 */
export const newEdition = (at, init = {}) => ({
  at,
  ideaId: init.ideaId ?? null,
  inputs: init.inputs ?? {},
  projects: [],
  renders: {},
  postId: null,
  status: "listed",
  startedAt: null,
  notifiedAt: null,
  error: null,
  updatedAt: init.updatedAt || new Date().toISOString(),
});

/** @param {SeriesEditionStatus} status */
export const isOpen = (status) => status !== "published" && status !== "skipped";

/** @param {SeriesEdition} edition */
export const waitsOnYou = (edition) => edition.status === "rendered" || edition.status === "failed" || (edition.status === "listed" && !!edition.notifiedAt);

export const STATUS_META = /** @type {Record<SeriesEditionStatus, { label: string, variant: string }>} */ ({
  listed: { label: "Listed", variant: "default" },
  filled: { label: "Ready", variant: "info" },
  rendering: { label: "Rendering", variant: "info" },
  rendered: { label: "To review", variant: "warning" },
  approved: { label: "Approved", variant: "success" },
  published: { label: "Published", variant: "success" },
  skipped: { label: "Skipped", variant: "default" },
  failed: { label: "Failed", variant: "danger" },
});
