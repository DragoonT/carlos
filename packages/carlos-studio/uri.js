/**
 * Studio's addresses as admin routes, in one place. A Studio unit keeps its
 * addresses as identifiers (`studio://project/<slug>`, `social://post/<id>`);
 * this module maps them to the routes the admin follows and back, and turns a
 * `file:///<path>` address into `<root>/<path>`.
 */

import { navigate } from "@lightstart/app/web";

/** The prefix every Studio file address carries; the bytes live under the root. */
const FILE_PREFIX = "file:///";

/** @param {unknown} value */
const text = (value) => String(value ?? "").trim();

/** @param {string} value */
const decode = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

/** @param {string} root */
const cleanRoot = (root) => text(root).replace(/^file:\/\/\//, "").replace(/^\/+|\/+$/g, "");

/** A fixed address and the route it names. */
const FIXED = [
  { uri: "studio://today", path: "/studio" },
  { uri: "studio://projects", path: "/studio/projects" },
  { uri: "studio://templates", path: "/studio/templates" },
  { uri: "templates://browse", path: "/studio/templates" },
  { uri: "studio://brand", path: "/studio/brand" },
  { uri: "studio://positioning", path: "/studio/positioning" },
  { uri: "settings://project", path: "/studio/settings" },
  { uri: "social://", path: "/social" },
  { uri: "social://posts", path: "/social" },
  { uri: "social://accounts", path: "/social/accounts" },
  { uri: "social://calendar", path: "/social/calendar" },
  { uri: "social://comments", path: "/social/comments" },
  { uri: "social://messages", path: "/social/messages" },
  { uri: "social://experiments", path: "/social/experiments" },
];

/** An address whose last segment is a project or record id. */
const PARAMETERIZED = [
  { scheme: "studio://project/", route: "/studio/project/", param: "slug" },
  { scheme: "social://post/", route: "/social/post/", param: "id" },
  { scheme: "social://account/", route: "/social/account/", param: "id" },
  { scheme: "social://experiment/", route: "/social/experiment/", param: "id" },
];

/**
 * Add a unit's addresses beside Studio's own: `fixed` maps one address to one
 * route, `parameterized` an address prefix ending in an id to a route prefix.
 * A unit module calls it once, from `units/index.js`.
 * @param {{ fixed?: Array<{ uri: string, path: string }>, parameterized?: Array<{ scheme: string, route: string, param: string }> }} addresses
 */
export const registerAddresses = ({ fixed = [], parameterized = [] }) => {
  for (const entry of fixed) if (!FIXED.some((known) => known.uri === entry.uri)) FIXED.push(entry);
  for (const entry of parameterized) if (!PARAMETERIZED.some((known) => known.scheme === entry.scheme)) PARAMETERIZED.push(entry);
};

/**
 * The admin route an address names, or null for an address Studio does not
 * route (including every unit that is not ported).
 * @param {string} uri
 * @returns {string | null}
 */
export const pathOfUri = (uri) => {
  const value = text(uri);
  for (const entry of FIXED) if (value === entry.uri) return entry.path;
  for (const entry of PARAMETERIZED) {
    if (!value.startsWith(entry.scheme)) continue;
    const id = value.slice(entry.scheme.length).replace(/\/+$/, "");
    if (id === "" || id.includes("/")) continue;
    return `${entry.route}${encodeURIComponent(decode(id))}`;
  }
  return null;
};

/**
 * The address an admin route names, or null for a route Studio does not own.
 * @param {string} path
 * @returns {string | null}
 */
export const uriOfPath = (path) => {
  const value = text(path).split(/[?#]/)[0];
  for (const entry of FIXED) if (value === entry.path) return entry.uri;
  for (const entry of PARAMETERIZED) {
    if (!value.startsWith(entry.route)) continue;
    const id = value.slice(entry.route.length).replace(/\/+$/, "");
    if (id === "" || id.includes("/")) continue;
    return `${entry.scheme}${encodeURIComponent(decode(id))}`;
  }
  return null;
};

/**
 * Follow the route an address names, with the navigator's options.
 * @param {string} uri
 * @param {Parameters<typeof navigate>[1]} [options]
 */
export const open = (uri, options) => {
  const path = pathOfUri(uri);
  if (path === null) return;
  navigate(path, options);
};

/**
 * The path a `file:///<rest>` address names under `root`, or an empty string
 * when it is not a Studio file address or the root is empty.
 * @param {string} uri
 * @param {string} root
 * @returns {string}
 */
export const fileUriToPath = (uri, root) => {
  const value = text(uri);
  const base = cleanRoot(root);
  if (base === "" || !value.startsWith(FILE_PREFIX)) return "";
  const rest = value.slice(FILE_PREFIX.length).replace(/^\/+|\/+$/g, "");
  return rest === "" ? base : `${base}/${rest}`;
};

/**
 * The `file:///<rest>` address a project path `<root>/<rest>` names, or
 * an empty string when the path is outside the root or the root is empty.
 * @param {string} path
 * @param {string} root
 * @returns {string}
 */
export const pathToFileUri = (path, root) => {
  const base = cleanRoot(root);
  const value = text(path).replace(/^\/+/, "");
  if (base === "" || (value !== base && !value.startsWith(`${base}/`))) return "";
  const rest = value === base ? "" : value.slice(base.length).replace(/^\/+/, "");
  return `${FILE_PREFIX}${rest}`;
};
