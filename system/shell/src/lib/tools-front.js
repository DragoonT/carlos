/**
 * @file Pure parts of the tools controller: the key a frame is filed under in its registry, which
 * tag is in front, the tools grouped by tag, the ones in front and their owner, the order a turn's
 * frame tools take (the front frame's first, the rest kept), and the model's line about what is in
 * front. No DOM, no backend, no signals.
 */
/** @import { WebMcpTool } from "../../../backend/contract.ts" */

/**
 * Who is in front: an app, or a site at an origin, with the name a person reads.
 * @typedef {{ kind: "app" | "site", id: string, origin: string, name: string }} FrontOwner
 */

/**
 * @param {string} kind
 * @param {string} id
 * @returns {string}
 */
export const frameKey = (kind, id) => kind + ":" + id;

/**
 * The front window's frame tag: the Browser's active tab, or an app window's frame; null when none
 * is in front or no frame of it is registered.
 * @param {string | null} front
 * @param {string} activeTabId
 * @param {ReadonlyMap<string, string>} tags
 * @returns {string | null}
 */
export const frontTagOf = (front, activeTabId, tags) => {
  if (front === null || front.length === 0) return null;
  if (front === "browser") return activeTabId.length === 0 ? null : tags.get(frameKey("tab", activeTabId)) ?? null;
  return tags.get(frameKey("window", front)) ?? null;
};

/**
 * The tools grouped by their tag; tools without one are left out.
 * @param {readonly WebMcpTool[]} tools
 * @returns {Map<string, WebMcpTool[]>}
 */
export const toolsByTag = (tools) => {
  /** @type {Map<string, WebMcpTool[]>} */
  const byTag = new Map();
  for (const tool of tools) {
    const tag = tool.tag;
    if (typeof tag !== "string" || tag.length === 0) continue;
    const list = byTag.get(tag);
    if (list === undefined) byTag.set(tag, [tool]);
    else list.push(tool);
  }
  return byTag;
};

/**
 * The tools whose tag is the one in front.
 * @param {readonly WebMcpTool[]} tools
 * @param {string | null} tag
 * @returns {WebMcpTool[]}
 */
export const toolsInFront = (tools, tag) => {
  if (tag === null || tag.length === 0) return [];
  return tools.filter((tool) => tool.tag === tag);
};

/**
 * A site's host from its origin, or a readable fallback.
 * @param {string} origin
 * @returns {string}
 */
export const siteNameOf = (origin) => {
  try {
    return new URL(origin).host;
  } catch {
    return origin.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split("/")[0] ?? origin;
  }
};

/**
 * Who is in front: the owner of its tools when it has any, else the front frame's own owner (the
 * Browser's active tab origin, or an app's id and name).
 * @param {{
 *   front: string | null,
 *   activeTabOrigin: string,
 *   appId: string,
 *   appName: string,
 *   frontTools: readonly WebMcpTool[],
 * }} state
 * @returns {FrontOwner | null}
 */
export const frontOwnerOf = (state) => {
  const front = state.front;
  if (front === null || front.length === 0) return null;
  const first = state.frontTools[0];
  if (first !== undefined) {
    const owner = first.owner;
    if (owner.kind === "site") return { kind: "site", id: owner.id, origin: owner.origin, name: siteNameOf(owner.origin) };
    return { kind: "app", id: owner.id, origin: owner.origin, name: state.appName.length > 0 ? state.appName : owner.id };
  }
  if (front === "browser") {
    if (state.activeTabOrigin.length === 0) return null;
    return { kind: "site", id: "", origin: state.activeTabOrigin, name: siteNameOf(state.activeTabOrigin) };
  }
  const id = state.appId.length > 0 ? state.appId : front;
  return { kind: "app", id, origin: "", name: state.appName.length > 0 ? state.appName : id };
};

/**
 * Frame tools with `frontTag`'s first, in their order, then the rest, in their order; none are dropped.
 * @template {{ tag?: string | null }} T
 * @param {readonly T[]} tools
 * @param {string | null} frontTag
 * @returns {T[]}
 */
export const frontFirst = (tools, frontTag) => {
  if (frontTag === null || frontTag.length === 0) return [...tools];
  /** @type {T[]} */
  const first = [];
  /** @type {T[]} */
  const rest = [];
  for (const tool of tools) {
    if (tool.tag === frontTag) first.push(tool);
    else rest.push(tool);
  }
  return [...first, ...rest];
};

/**
 * The line the model reads about where the person is, after their words; undefined when nobody is
 * in front.
 * @param {FrontOwner | null} owner
 * @returns {string | undefined}
 */
export const frontContext = (owner) => {
  if (owner === null || owner.name.length === 0) return undefined;
  if (owner.kind === "site") return `(The person is in ${owner.name}, a website, not carlOS. Its tools come first.)`;
  return `(The person is in ${owner.name}, carlOS's own app.)`;
};
