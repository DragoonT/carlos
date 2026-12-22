/**
 * @file The card's quick actions: which offers apply to what the person points at, in which order
 * they are offered, how the long list is grouped and how typing narrows it. Pure: no DOM, no
 * signals.
 */
import { levelTaking } from "@carlos/ai";

/** @import { Thing } from "@carlos/ai" */
/** @typedef {{ id: string, title: string, app: string, appName: string, takes: readonly string[], own?: boolean }} Offer */
/** @typedef {{ id: string, title: string, app: string, appName: string, level: number, front: boolean, own: boolean }} QuickAction */
/** @typedef {{ key: "level" | "apps", level: number | null, actions: QuickAction[] }} ActionGroup */

/** The most actions the card shows before the rest go behind More. @type {number} */
export const QUICK_MAX = 6;

/**
 * @param {QuickAction[]} actions
 * @returns {QuickAction[]}
 */
const byLevel = (actions) => [...actions].sort((a, b) => a.level - b.level);

/**
 * The offers that apply to the chain, each at the innermost level it takes, ordered for the quick
 * bar: the front app's actions by level, then other apps' by level, then Carlos's own; except that
 * when the front app offers nothing, Carlos's own come first.
 * @param {readonly Thing[]} chain
 * @param {readonly Offer[]} offers
 * @param {string | null} front
 * @returns {QuickAction[]}
 */
export const actionsFor = (chain, offers, front) => {
  /** @type {Set<string>} */
  const seen = new Set();
  /** @type {QuickAction[]} */
  const actions = [];
  for (const offer of offers) {
    if (seen.has(offer.id)) continue;
    seen.add(offer.id);
    const level = levelTaking(offer.takes, chain);
    if (level === -1) continue;
    const own = offer.own === true;
    actions.push({
      id: offer.id,
      title: offer.title,
      app: offer.app,
      appName: offer.appName,
      level,
      front: offer.app === front && !own,
      own,
    });
  }
  const frontActions = byLevel(actions.filter((action) => action.front));
  const otherActions = byLevel(actions.filter((action) => !action.front && !action.own));
  const ownActions = byLevel(actions.filter((action) => action.own));
  return frontActions.length > 0
    ? [...frontActions, ...otherActions, ...ownActions]
    : [...ownActions, ...otherActions];
};

/**
 * The actions the quick bar shows: all of them when there are at most QUICK_MAX, else the first
 * QUICK_MAX - 1 with the last place given to More.
 * @param {QuickAction[]} actions
 * @returns {{ actions: QuickAction[], more: boolean }}
 */
export const shownActions = (actions) => {
  if (actions.length <= QUICK_MAX) return { actions, more: false };
  return { actions: actions.slice(0, QUICK_MAX - 1), more: true };
};

/**
 * The long list's groups: one per level that has a front or own action, its front actions before
 * its own ones, in ascending level order; then the other apps' actions.
 * @param {QuickAction[]} actions
 * @returns {ActionGroup[]}
 */
export const groupedActions = (actions) => {
  /** @type {ActionGroup[]} */
  const groups = [];
  const special = actions.filter((action) => action.front || action.own);
  /** @type {Set<number>} */
  const levelSet = new Set(special.map((action) => action.level));
  const levels = [...levelSet].sort((a, b) => a - b);
  for (const level of levels) {
    const front = special.filter((action) => action.level === level && action.front);
    const own = special.filter((action) => action.level === level && action.own);
    groups.push({ key: "level", level, actions: [...front, ...own] });
  }
  const apps = actions.filter((action) => !action.front && !action.own);
  if (apps.length > 0) groups.push({ key: "apps", level: null, actions: apps });
  return groups;
};

/**
 * @param {string} text
 * @returns {string}
 */
const fold = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/**
 * @param {string} text
 * @returns {string[]}
 */
const wordsOf = (text) => fold(text).split(/[\s-]+/).filter((word) => word.length > 0);

/**
 * The actions whose title has, for every word typed, a word starting with it, ignoring case and
 * accents; all of them when nothing is typed.
 * @param {QuickAction[]} actions
 * @param {string} typed
 * @returns {QuickAction[]}
 */
export const narrowedActions = (actions, typed) => {
  if (typed.trim().length === 0) return actions;
  const wanted = wordsOf(typed);
  return actions.filter((action) => {
    const words = wordsOf(action.title);
    return wanted.every((want) => words.some((word) => word.startsWith(want)));
  });
};
