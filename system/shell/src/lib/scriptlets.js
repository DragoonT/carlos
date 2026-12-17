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
 * `unmute, <selector>`: when a video autoplays muted and the site shows its "Tap to unmute"
 * control (the selector, default `.ytp-unmute`), click that control once per video. It checks
 * that the control is visible and that the video is muted, and never clicks anything else, so a
 * video that needs no unmute is left alone; a person who mutes it themselves stays unmuted
 * until the next video loads.
 * @param {string[]} args
 * @returns {string}
 */
const unmute = (args) => {
  const raw = (args[0] ?? "").trim();
  const selector = raw.length > 0 ? raw : ".ytp-unmute";
  return `(() => {
  const selector = ${JSON.stringify(selector)};
  const visible = (element) => {
    if (element === null || !element.isConnected) return false;
    const rect = element.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const style = getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
  };
  let armed = true;
  let tries = 0;
  let timer = 0;
  const tryUnmute = () => {
    if (!armed) return;
    const video = document.querySelector("video");
    if (video === null || !video.muted || video.paused || video.ended || video.readyState < 2 || !(video.currentTime > 0)) return;
    const button = document.querySelector(selector);
    if (!visible(button)) return;
    armed = false;
    try { button.click(); } catch (error) {}
  };
  const poll = () => {
    timer = 0;
    tryUnmute();
    if (armed && tries < 20) {
      tries += 1;
      timer = setTimeout(poll, 250);
    }
  };
  const schedule = () => {
    if (timer !== 0) clearTimeout(timer);
    timer = setTimeout(poll, 0);
  };
  document.addEventListener("loadstart", () => { armed = true; tries = 0; schedule(); }, true);
  document.addEventListener("emptied", () => { armed = true; tries = 0; schedule(); }, true);
  for (const type of ["play", "playing", "loadedmetadata", "canplay"]) document.addEventListener(type, () => { tries = 0; schedule(); }, true);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule, { once: true });
  else schedule();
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
  if (name === "unmute") return unmute(args);
  return "";
};
