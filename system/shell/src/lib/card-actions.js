/**
 * @file What the card offers for what was pointed at with the tools there are today: Carlos's own
 * requests about a thing, each asked at once in fixed words or begun in the field for the person
 * to finish, and what he offers with nothing pointed at. Pure: the words come from the caller.
 */
import { actionsFor } from "./quick-actions.js";

/** @import { Thing } from "@carlos/ai" */
/** @import { Offer, QuickAction } from "./quick-actions.js" */
/** @typedef {{ id: string, takes: readonly string[], how: "ask" | "begin", long?: boolean }} OwnAction */
/** @typedef {{ how: "ask" | "begin", words: string }} CardRequest */

/** The text under which a summary is no shorter than the thing, in characters. */
export const SUMMARY_MIN = 280;

/**
 * Carlos's own actions on a thing, in the order they are offered. "ask" sends its words as they
 * are; "begin" puts them in the field, for a request that needs the person's own.
 * @type {readonly OwnAction[]}
 */
export const OWN_ACTIONS = [
  { id: "reply", takes: ["message", "conversation"], how: "begin" },
  { id: "remind", takes: ["message", "conversation", "task", "link", "text", "page", "app"], how: "begin" },
  { id: "summarize", takes: ["conversation", "text"], how: "ask", long: true },
  { id: "explain", takes: ["text", "link"], how: "ask" },
  { id: "translate", takes: ["text"], how: "ask" },
  { id: "send", takes: ["text", "link", "contact", "person"], how: "begin" },
];

/** What is offered with nothing pointed at: each begins a request. @type {readonly string[]} */
export const HOME_ACTIONS = ["text", "newReminder", "openApp", "setting"];

/**
 * The actions for a chain, or what is offered with nothing pointed at when it is empty. `word`
 * answers an action's title.
 * @param {readonly Thing[]} chain
 * @param {(id: string) => string} word
 * @returns {QuickAction[]}
 */
export const cardActions = (chain, word) => {
  if (chain.length === 0) return HOME_ACTIONS.map((id) => ({ id, title: word(id), app: "", appName: "", level: -1, front: false, own: true }));
  /** @type {Offer[]} */
  const offers = OWN_ACTIONS.map((action) => ({ id: action.id, title: word(action.id), app: "", appName: "", takes: action.takes, own: true }));
  return actionsFor(chain, offers, null).filter((action) => {
    const own = OWN_ACTIONS.find((entry) => entry.id === action.id);
    const level = chain[action.level];
    return own?.long !== true || level === undefined || level.type === "conversation" || (level.text ?? "").length >= SUMMARY_MIN;
  });
};

/**
 * What choosing an action does: the words asked at once, or the words the field starts with.
 * @param {string} id
 * @param {(id: string) => string} words
 * @returns {CardRequest}
 */
export const cardRequest = (id, words) => ({
  how: OWN_ACTIONS.find((entry) => entry.id === id)?.how ?? "begin",
  words: words(id),
});
