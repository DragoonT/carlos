/**
 * @file Coach's WebMCP tools: progress, the takes and one take's metrics, and opening a drill to
 * practise, over the delivery controller's live takes and its drill lookup.
 */
import T from "@lightstart/light/types";

/** @import { Take, Drill } from "@carlos/studio/units/delivery/types.ts" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ takes: Take[], getTake: (id: string) => Promise<Take | null>, drill: (id: string) => Promise<Drill | null> }} DeliverySource */
/** @typedef {{ openDrill: (id: string) => void | Promise<void> }} CoachHost */

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {Take} take @returns {{ id: string, drillId: string, drillTitle: string, category: string, durationSec: number, createdAt: string, score: number | null, wpm: number | null, fillerRate: number | null }} */
const takeRow = (take) => ({
  id: take.id,
  drillId: take.drillId,
  drillTitle: take.drillTitle,
  category: take.category,
  durationSec: take.durationSec,
  createdAt: take.createdAt,
  score: typeof take.feedback?.score === "number" ? take.feedback.score : null,
  wpm: take.metrics?.wpm ?? null,
  fillerRate: take.metrics?.fillerRate ?? null,
});

/**
 * Coach's tools: progress, takes and starting a drill.
 * @param {DeliverySource} delivery
 * @param {CoachHost} coach
 * @returns {Tool[]}
 */
export const coachTools = (delivery, coach) => [
  {
    name: "progress",
    title: "Practice progress",
    description: "Report speaking practice progress: how many takes were analysed, the latest score, pace and fillers, and the best take per category.",
    input: {},
    annotations: { readOnly: true },
    execute: () => {
      const analyzed = delivery.takes.filter((take) => take.metrics !== null).sort((left, right) => (left.createdAt < right.createdAt ? -1 : 1));
      const latest = analyzed[analyzed.length - 1] ?? null;
      /** @type {Record<string, ReturnType<typeof takeRow>>} */
      const best = {};
      for (const take of analyzed) {
        const row = takeRow(take);
        if (row.score === null) continue;
        const current = best[take.category];
        if (current === undefined || row.score > (current.score ?? 0)) best[take.category] = row;
      }
      return {
        takes: analyzed.length,
        total: delivery.takes.length,
        latest: latest === null ? null : takeRow(latest),
        best,
      };
    },
  },
  {
    name: "list_takes",
    title: "List takes",
    description: "List the person's practice takes, newest first, with their score, pace and fillers.",
    input: {},
    annotations: { readOnly: true },
    execute: () => ({ takes: delivery.takes.map(takeRow) }),
  },
  {
    name: "describe_take",
    title: "Describe a take",
    description: "Read a take's metrics, feedback and transcript by its id.",
    input: { id: T.string({ required: true }) },
    annotations: { readOnly: true, untrustedContent: true },
    execute: async (input) => {
      const id = stringAt(fieldsOf(input), "id").trim();
      const take = await delivery.getTake(id);
      if (take === null) throw new Error(`Coach has no take "${id}".`);
      return {
        ...takeRow(take),
        metrics: take.metrics,
        alignment: take.alignment,
        feedback: take.feedback,
        transcript: take.transcript,
      };
    },
  },
  {
    name: "start_drill",
    title: "Start a drill",
    description: "Open a practice drill in Coach. It does not record: the person presses Record.",
    input: { id: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const id = stringAt(fieldsOf(input), "id").trim();
      const drill = await delivery.drill(id);
      if (drill === null) throw new Error(`Coach has no drill "${id}".`);
      await coach.openDrill(drill.id);
      return { id: drill.id, title: drill.title, opened: true };
    },
  },
];
