/**
 * @file Deals' WebMCP tools: the deals, one deal, adding one, moving its stage and setting its next
 * step, over the crm controller's live records and its save path.
 */
import T from "@lightstart/light/types";

/** @import { Deal, DealStage } from "@carlos/studio/units/crm/types.ts" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ deals: Deal[], newDeal: (init: Partial<Deal>) => Deal, saveDeal: (deal: Deal) => Promise<Deal>, getDeal: (id: string) => Promise<Deal | null>, moveDeal: (id: string, stage: DealStage) => Promise<Deal> }} CrmSource */

const STAGES = ["lead", "contacted", "negotiating", "active", "done"];

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {unknown} value @param {DealStage} fallback @returns {DealStage} */
const stageOf = (value, fallback) => {
  const stage = typeof value === "string" ? value : "";
  return STAGES.includes(stage) ? /** @type {DealStage} */ (stage) : fallback;
};

/** @param {Deal} deal @returns {{ id: string, title: string, brand: string, stage: DealStage, value: number, currency: string, next: Deal["next"] }} */
const rowOf = (deal) => ({
  id: deal.id,
  title: deal.title,
  brand: deal.brand,
  stage: deal.stage,
  value: deal.value,
  currency: deal.currency,
  next: deal.next,
});

/**
 * Deals' tools: list, describe, add, move and set a next step.
 * @param {CrmSource} crm
 * @returns {Tool[]}
 */
export const dealsTools = (crm) => [
  {
    name: "list_deals",
    title: "List deals",
    description: "List the person's brand deals with their stages and values.",
    input: {},
    annotations: { readOnly: true },
    execute: () => ({ deals: crm.deals.map(rowOf) }),
  },
  {
    name: "describe_deal",
    title: "Describe a deal",
    description: "Read a deal's stage, value, brief and next step by its id.",
    input: { id: T.string({ required: true }) },
    annotations: { readOnly: true },
    execute: async (input) => {
      const id = stringAt(fieldsOf(input), "id").trim();
      const deal = await crm.getDeal(id);
      if (deal === null) throw new Error(`Deals has no deal "${id}".`);
      return { ...rowOf(deal), contact: deal.contact, format: deal.format, brief: deal.brief, proposalStatus: deal.proposalStatus };
    },
  },
  {
    name: "add_deal",
    title: "Add a deal",
    description: "Add a brand deal, at a stage and with an optional amount.",
    input: { brand: T.string({ required: true }), stage: T.string({ enum: STAGES, defaultValue: "lead" }), amount: T.number() },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const amount = typeof fields["amount"] === "number" && Number.isFinite(fields["amount"]) ? fields["amount"] : 0;
      const made = crm.newDeal({ brand: stringAt(fields, "brand").trim(), stage: stageOf(fields["stage"], "lead"), value: amount });
      const saved = await crm.saveDeal(made);
      return rowOf(saved);
    },
  },
  {
    name: "move_deal",
    title: "Move a deal",
    description: "Move a deal to another stage.",
    input: { id: T.string({ required: true }), stage: T.string({ required: true, enum: STAGES }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const id = stringAt(fields, "id").trim();
      const stage = stageOf(fields["stage"], "lead");
      const moved = await crm.moveDeal(id, stage);
      return { id: moved.id, stage: moved.stage };
    },
  },
  {
    name: "set_next_step",
    title: "Set a deal's next step",
    description: "Set a deal's next step: a day and what to do.",
    input: { id: T.string({ required: true }), date: T.string({ required: true }), text: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const id = stringAt(fields, "id").trim();
      const deal = await crm.getDeal(id);
      if (deal === null) throw new Error(`Deals has no deal "${id}".`);
      const saved = await crm.saveDeal({ ...deal, next: { date: stringAt(fields, "date").trim(), text: stringAt(fields, "text").trim() } });
      return { id: saved.id, next: saved.next };
    },
  },
];
