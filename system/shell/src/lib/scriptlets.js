/**
 * @file The scriptlets a filter list can ask for (`domain##+js(name, args...)`), compiled to
 * main-world JavaScript the backend installs with Page.addScriptToEvaluateOnNewDocument before a
 * page's own scripts run. The code is a string placed inside that wrapper (where `host` is the
 * page's lowercased hostname), never eval'd in the page, so a site's CSP cannot stop it.
 */

/** @param {string} value @returns {string} */
const unescape = (value) => value.replace(/\\,/g, ",").replace(/\\\\/g, "\\");

/**
 * The arguments of `+js(name, ...)`, split on commas that are not escaped.
 * @param {string} body
 * @returns {string[]}
 */
export const scriptletArgs = (body) => {
  /** @type {string[]} */
  const parts = [];
  let current = "";
  let escaped = false;
  for (const char of body) {
    if (escaped) {
      current += "\\" + char;
      escaped = false;
    } else if (char === "\\") {
      escaped = true;
    } else if (char === ",") {
      parts.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current.trim());
  return parts.map(unescape);
};

/**
 * `json-prune`: remove the named properties from JSON parsed by the page (`JSON.parse` and
 * `Response.prototype.json`), at any depth. `playerResponse.adPlacements` names a dotted path; a
 * bare name like `adPlacements` removes that key from every object.
 * @param {string[]} args
 * @returns {string}
 */
const jsonPrune = (args) => {
  const keys = args.flatMap((value) => value.trim().split(/\s+/)).filter((value) => value.length > 0);
  if (keys.length === 0) return "";
  return `(() => {
  const keys = ${JSON.stringify(keys)};
  const has = Object.prototype.hasOwnProperty;
  const prune = (value, depth) => {
    if (value === null || typeof value !== "object" || depth > 12) return value;
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i += 1) value[i] = prune(value[i], depth + 1);
      return value;
    }
    for (const key of keys) {
      const path = key.split(".");
      if (path.length === 1) {
        if (has.call(value, key)) delete value[key];
      } else {
        let node = value;
        for (let i = 0; i < path.length - 1 && node !== null && typeof node === "object"; i += 1) node = node[path[i]];
        if (node !== null && typeof node === "object") delete node[path[path.length - 1]];
      }
    }
    for (const name of Object.keys(value)) value[name] = prune(value[name], depth + 1);
    return value;
  };
  const originalParse = JSON.parse;
  if (typeof originalParse === "function") {
    JSON.parse = function (text, reviver) {
      return prune(originalParse.call(this, text, reviver), 0);
    };
  }
  if (typeof Response === "function" && Response.prototype && typeof Response.prototype.json === "function") {
    const originalJson = Response.prototype.json;
    Response.prototype.json = function () {
      return originalJson.apply(this, arguments).then((value) => prune(value, 0));
    };
  }
})();`;
};

/**
 * The JavaScript for one scriptlet, or "" for a scriptlet this engine does not know.
 * @param {string} name
 * @param {string[]} args
 * @returns {string}
 */
export const scriptletCode = (name, args) => {
  if (name === "json-prune") return jsonPrune(args);
  return "";
};
