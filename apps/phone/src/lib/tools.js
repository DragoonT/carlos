/**
 * @file Phone's WebMCP tools: the recent calls and placing one, over the controller's live call
 * log, its people and records and its existing place path.
 */
import T from "@lightstart/light/types";
import { groupRecents } from "./phone.js";

/** @import { CallEntry, PersonEntry, RecordEntry } from "./phone.js" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ calls: { value: CallEntry[] }, people: { value: PersonEntry[] }, records: { value: RecordEntry[] }, place: (number: string) => Promise<void> }} PhoneSource */

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {unknown} value @param {number} fallback @returns {number} */
const limitOf = (value, fallback) => {
  const limit = fieldsOf(value)["limit"];
  if (typeof limit !== "number" || !Number.isFinite(limit) || limit < 1) return fallback;
  return Math.min(Math.floor(limit), MAX_LIMIT);
};

/**
 * Phone's tools: the recent calls and placing one.
 * @param {PhoneSource} phone
 * @returns {Tool[]}
 */
export const phoneTools = (phone) => [
  {
    name: "recent_calls",
    title: "Recent calls",
    description: "List the phone's recent calls, newest first, with who, number, direction, whether it was missed and when.",
    input: { limit: T.number() },
    annotations: { readOnly: true },
    execute: (input) => {
      const limit = limitOf(input, DEFAULT_LIMIT);
      const groups = groupRecents(phone.calls.value, phone.people.value, phone.records.value).slice(0, limit);
      return {
        calls: groups.map((group) => ({
          name: group.name,
          number: group.number,
          direction: group.direction,
          missed: group.missed,
          at: new Date(group.at).toISOString(),
          count: group.count,
        })),
      };
    },
  },
  {
    name: "place_call",
    title: "Place a call",
    description: "Call a phone number.",
    input: { number: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: true },
    execute: async (input) => {
      const number = stringAt(fieldsOf(input), "number").trim();
      await phone.place(number);
      return { number };
    },
  },
];
