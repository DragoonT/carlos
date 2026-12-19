/**
 * @file The paired computer's links as Links draws them: grouped by list (named lists by name,
 * then No list), unread before read, archived hidden unless shown, every tag with its count, the
 * tag and text filters, a link's short host, note dates and the tags text split. Nothing here
 * touches the page or the backend.
 */
import { t } from "@lightstart/i18n";
import { dateString } from "./tasks.js";

/**
 * @typedef {{ id: string, text: string, createdMs: number, updatedMs: number }} LinkNote
 */

/**
 * @typedef {{
 *   id: string,
 *   url: string,
 *   title: string,
 *   description: string,
 *   image: string,
 *   siteName: string,
 *   hasCover: boolean,
 *   fetchedMs: number,
 *   notes: LinkNote[],
 *   tags: string[],
 *   list: string,
 *   state: "unread" | "read" | "archived",
 *   source: string,
 *   createdMs: number,
 *   updatedMs: number,
 * }} HostLink
 */

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   links: HostLink[],
 * }} LinkGroup
 */

/**
 * @typedef {{ tag: string, count: number }} LinkTag
 */

/** @typedef {{ tag?: string | null, query?: string, showArchived?: boolean }} LinkFilter */

/**
 * @param {string} key
 * @param {string} fallback
 * @returns {string}
 */
const text = (key, fallback) => {
  const value = t(key);
  return value === key ? fallback : value;
};

/**
 * A link's host without a leading www, or the trimmed URL when it has no parseable host.
 * @param {string} url
 * @returns {string}
 */
export const shortHost = (url) => {
  const trimmed = url.trim();
  if (trimmed.length === 0) return "";
  try {
    const parsed = new URL(trimmed);
    return parsed.hostname.replace(/^www\./i, "");
  } catch {
    return trimmed.replace(/^[a-z]+:\/\//i, "").replace(/^www\./i, "").split(/[/?#]/)[0] ?? trimmed;
  }
};

/**
 * The link's site name when it has one, else its short host.
 * @param {HostLink} link
 * @returns {string}
 */
export const linkHost = (link) => {
  const name = link.siteName.trim();
  return name.length > 0 ? name : shortHost(link.url);
};

/**
 * Tags typed into a field, split on commas and spaces, with empty ones dropped and duplicates
 * folded.
 * @param {string} value
 * @returns {string[]}
 */
export const splitTags = (value) => {
  /** @type {string[]} */
  const tags = [];
  for (const part of value.split(/[\s,]+/)) {
    const tag = part.trim();
    if (tag.length > 0 && !tags.includes(tag)) tags.push(tag);
  }
  return tags;
};

/**
 * A note's local date as YYYY-MM-DD, or "" when it has none.
 * @param {number} ms
 * @returns {string}
 */
export const noteDate = (ms) => {
  if (!Number.isFinite(ms) || ms <= 0) return "";
  return dateString(new Date(ms));
};

/**
 * A link's state as its order: unread, then read, then archived.
 * @param {HostLink["state"]} state
 * @returns {number}
 */
const stateOrder = (state) => {
  if (state === "unread") return 0;
  if (state === "read") return 1;
  return 2;
};

/**
 * Links matched by a tag and a text query, archived ones left out unless shown.
 * @param {HostLink[]} links
 * @param {LinkFilter} [filter]
 * @returns {HostLink[]}
 */
export const filterLinks = (links, filter = {}) => {
  const tag = typeof filter.tag === "string" && filter.tag.length > 0 ? filter.tag : null;
  const query = (filter.query ?? "").trim().toLowerCase();
  const showArchived = filter.showArchived === true;
  return links.filter((link) => {
    if (link.state === "archived" && !showArchived) return false;
    if (tag !== null && !link.tags.includes(tag)) return false;
    if (query.length === 0) return true;
    const haystack = [link.url, link.title, link.description, ...link.notes.map((note) => note.text)].join("\n").toLowerCase();
    return haystack.includes(query);
  });
};

/**
 * Links as the list draws them: one group per named list by name, then No list, unread before
 * read, archived last and hidden unless shown, empty groups left out.
 * @param {HostLink[]} links
 * @param {boolean} [showArchived]
 * @returns {LinkGroup[]}
 */
export const linkGroups = (links, showArchived = false) => {
  /** @type {Map<string, HostLink[]>} */
  const byList = new Map();
  for (const link of links) {
    if (link.state === "archived" && !showArchived) continue;
    const name = link.list.trim();
    const bucket = byList.get(name);
    if (bucket === undefined) byList.set(name, [link]);
    else bucket.push(link);
  }
  /** @type {LinkGroup[]} */
  const groups = [];
  for (const [name, rows] of byList) {
    if (name.length === 0) continue;
    const sorted = [...rows].sort((left, right) => stateOrder(left.state) - stateOrder(right.state));
    groups.push({ id: name, name, links: sorted });
  }
  groups.sort((left, right) => left.name.localeCompare(right.name));
  const none = byList.get("");
  if (none !== undefined && none.length > 0) {
    const sorted = [...none].sort((left, right) => stateOrder(left.state) - stateOrder(right.state));
    groups.push({ id: "", name: text("links.list.none", "No list"), links: sorted });
  }
  return groups;
};

/**
 * Every tag with its count across the links shown (archived left out unless shown), by tag name.
 * @param {HostLink[]} links
 * @param {boolean} [showArchived]
 * @returns {LinkTag[]}
 */
export const tagCounts = (links, showArchived = false) => {
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const link of links) {
    if (link.state === "archived" && !showArchived) continue;
    for (const tag of new Set(link.tags.map((entry) => entry.trim()).filter((entry) => entry.length > 0))) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()].map(([tag, count]) => ({ tag, count })).sort((left, right) => left.tag.localeCompare(right.tag));
};
