/**
 * @file What a live session offers beside its transcript, read from the host API's answers: the
 * completions for the composer's text, the sheet's rows (settings, pages and actions), a page's
 * rows and what one of them opens to. The session's plugins say all of it, so nothing here knows
 * one by name.
 */
import { listOf, parseRow, recordOf, sessionRoute, stringOf } from "./sessions.js";

/** @import { TranscriptRow } from "./sessions.js" */

/** @typedef {{ value: string, label: string, detail: string, confirm: string }} Suggestion */
/** @typedef {{ id: string, title: string, value: string, detail: string, confirm: string }} Offer */
/** @typedef {{ settings: Offer[], pages: Offer[], actions: Offer[] }} Offers */
/** @typedef {{ ok: boolean, why: string, said: string }} CommandAnswer */
/** @typedef {{ id: string, label: string, detail: string, state: string, folder: boolean, enabled: boolean }} PageNode */
/** @typedef {{ ok: boolean, why: string, title: string, info: string, nodes: PageNode[] }} PluginPage */
/** @typedef {{ ok: boolean, why: string, title: string, detail: string, kind: string, text: string, rows: TranscriptRow[] }} PageItem */

/** Past this many choices a setting's list has a search field. */
export const CHOICES_SHOWN = 8;

/** @template T @param {unknown} value @param {(record: Record<string, unknown>) => T | null} read @returns {T[]} */
const eachOf = (value, read) => {
  const out = [];
  for (const raw of listOf(value)) {
    const record = recordOf(raw);
    const item = record === null ? null : read(record);
    if (item !== null) out.push(item);
  }
  return out;
};

/** @param {unknown} answer @returns {Suggestion[]} */
export const parseSuggestions = (answer) =>
  eachOf(recordOf(answer)?.["items"], (record) => {
    const value = stringOf(record["value"]);
    if (value.length === 0) return null;
    return { value, label: stringOf(record["label"]) || value, detail: stringOf(record["detail"]), confirm: stringOf(record["confirm"]) };
  });

/** @param {unknown} value @returns {Offer[]} */
const offersOf = (value) =>
  eachOf(value, (record) => {
    const id = stringOf(record["id"]);
    const title = stringOf(record["title"]);
    if (id.length === 0 || title.length === 0) return null;
    return { id, title, value: stringOf(record["value"]), detail: stringOf(record["detail"]), confirm: stringOf(record["confirm"]) };
  });

/** @param {unknown} answer @returns {Offers | null} */
export const parseOffers = (answer) => {
  const record = recordOf(answer);
  if (record === null) return null;
  return { settings: offersOf(record["settings"]), pages: offersOf(record["pages"]), actions: offersOf(record["actions"]) };
};

/** @param {unknown} answer @returns {CommandAnswer} */
export const parseCommandAnswer = (answer) => {
  const record = recordOf(answer);
  return { ok: record?.["ok"] === true, why: stringOf(record?.["why"]), said: stringOf(record?.["said"]) };
};

/** @param {unknown} answer @returns {PluginPage} */
export const parsePage = (answer) => {
  const record = recordOf(answer);
  return {
    ok: record?.["ok"] === true,
    why: stringOf(record?.["why"]),
    title: stringOf(record?.["title"]),
    info: stringOf(record?.["info"]),
    nodes: eachOf(record?.["nodes"], (node) => {
      const id = stringOf(node["id"]);
      if (id.length === 0) return null;
      return {
        id,
        label: stringOf(node["label"]) || id,
        detail: stringOf(node["detail"]),
        state: stringOf(node["state"]),
        folder: node["folder"] === true,
        enabled: node["enabled"] !== false,
      };
    }),
  };
};

/** @param {unknown} answer @returns {PageItem} */
export const parseItem = (answer) => {
  const record = recordOf(answer);
  const rows = [];
  for (const raw of listOf(record?.["rows"])) {
    const row = parseRow(raw);
    if (row !== null) rows.push(row);
  }
  return {
    ok: record?.["ok"] === true,
    why: stringOf(record?.["why"]),
    title: stringOf(record?.["title"]),
    detail: stringOf(record?.["detail"]),
    kind: stringOf(record?.["kind"]),
    text: stringOf(record?.["text"]),
    rows,
  };
};

/** Whether `text` is a command for the session: one line that starts with a slash and a name. @param {string} text @returns {boolean} */
export const isCommand = (text) => /^\/\S/.test(text);

/** Whether the session's composer would complete `text`: a command on a line of its own, or a last `@path`. @param {string} text @returns {boolean} */
export const isCompletable = (text) => (text.startsWith("/") ? !text.includes("\n") : /(?:^|\s)@\S*$/.test(text));

/** `text` with `suggestion` put in: a command's name, its value after the name, or a path for the last `@`. @param {string} text @param {Suggestion} suggestion @returns {string} */
export const takeSuggestion = (text, suggestion) => {
  if (!text.startsWith("/")) return text.replace(/@\S*$/, () => "@" + suggestion.value + " ");
  const space = text.indexOf(" ");
  return space < 0 ? suggestion.value + " " : text.slice(0, space) + " " + suggestion.value;
};

/** The suggestions worth showing for `text`: none when the only one is what is typed already. @param {string} text @param {Suggestion[]} items @returns {Suggestion[]} */
export const worthShowing = (text, items) => {
  const only = items.length === 1 ? items[0] : undefined;
  if (only === undefined) return items;
  return takeSuggestion(text, only).trim() === text.trim() ? [] : items;
};

/** The choice in effect first, the rest in the session's order. @param {Suggestion[]} choices @param {string} value @returns {Suggestion[]} */
export const choicesFrom = (choices, value) => {
  const now = choices.filter((choice) => choice.value === value);
  return now.length === 0 ? choices : [...now, ...choices.filter((choice) => choice.value !== value)];
};

/** A page's diff text as lines to draw: each starts with a space, `+` or `-`, and `@@` marks a gap. @param {string} text @returns {Array<{ kind: "ctx" | "add" | "del", text: string }>} */
export const diffTextLines = (text) =>
  text.split("\n").map((line) => ({ kind: line.startsWith("+") ? "add" : line.startsWith("-") ? "del" : "ctx", text: line }));

/** @param {string} computer @param {string} key @param {string} page @param {string} [node] @returns {string} */
export const pageRoute = (computer, key, page, node = "") =>
  sessionRoute(computer, key) + "/page/" + encodeURIComponent(page) + (node.length > 0 ? "/" + encodeURIComponent(node) : "");

/** @param {string} computer @param {string} key @param {string} page @param {string} row @returns {string} */
export const itemRoute = (computer, key, page, row) => sessionRoute(computer, key) + "/item/" + encodeURIComponent(page) + "/" + encodeURIComponent(row);
