/**
 * @file What is under a point of a document: the element there and, climbing its ancestors, the
 * chain of things, innermost first, each with its box. Apps may declare things with
 * `data-carlos-type`, `data-carlos-id` and `data-carlos-label`; where nothing is declared the reader
 * takes what the page's structure says. The same reader runs in the shell's document and, as a
 * content script, in app frames, where it answers a DOM event with one console line carrying a
 * secret token. Only carlOS's own screens declare: on a website the attributes are a stranger's
 * text and only `data-carlos-type="none"`, asking not to be read, is honoured. It only reads the
 * document.
 */
import { THING_LABEL_MAX, THING_TEXT_MAX, thingTypeOk } from "@carlos/ai";

/** @typedef {{ x: number, y: number, w: number, h: number }} ThingBox */
/** @typedef {{ type: string, declared: boolean, id?: string, label: string, text?: string, url?: string, box: ThingBox }} ThingLevel */
/** @typedef {{ secret: boolean, chain: ThingLevel[] }} ThingAnswer */
/** @typedef {{ n: number, answer: ThingAnswer }} ThingMessage */

/** The most levels an answer holds, the page included. */
export const THING_LEVELS_MAX = 6;

/** The most characters of a declared id; a longer one is not an id. */
export const THING_ID_MAX = 128;

/** The most characters of an address; a longer one is left out. */
export const THING_URL_MAX = 2048;

/**
 * The thing under a point of a document: a secret causes no reading, an undeclared element takes
 * what its structure says, and the page is always the last level. A small declared thing stands
 * for the plain text, rows and lists inside it, so pointing anywhere in a message gives the
 * message; a link, a picture or a field inside it stays its own level. `own` says the screen is
 * carlOS's own: a website's declarations are never taken, only its asking not to be read. It runs
 * in a frame as text, so it uses nothing outside itself.
 * @param {Document} doc
 * @param {number} x
 * @param {number} y
 * @param {boolean} [own]
 * @returns {ThingAnswer}
 */
export const thingsAt = (doc, x, y, own = true) => {
  const LABEL_MAX = 80;
  const TEXT_MAX = 4000;
  const ID_MAX = 128;
  const URL_MAX = 2048;
  const LEVELS_MAX = 6;
  const BIG = 0.6;
  const SMALL = 4;
  const ROW_MIN = 24;
  const ALIKE = 2;
  const LIST = 3;
  const CHILDREN_MAX = 50;
  const TYPE = /^[a-z][a-z0-9-]{0,31}(?:\.[a-z][a-z0-9-]{0,31})?$/;
  const PLAIN = ["text", "row", "list"];
  const MEDIA = 'img, picture, video, canvas, svg[role="img"]';
  const CONTROL = 'button, [role="button"], [role="tab"], [role="menuitem"], summary, label, option, iframe, input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], input[type="range"], input[type="file"], input[type="color"], input[type="image"]';
  const SECRET_AUTOCOMPLETE = ["current-password", "new-password", "one-time-code", "cc-number", "cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year"];

  /** @param {string} text @returns {string} */
  const short = (text) => {
    const clean = text.replace(/\s+/g, " ").trim();
    return clean.length > LABEL_MAX ? clean.slice(0, LABEL_MAX) + "…" : clean;
  };

  /** @param {string} text @returns {string} */
  const long = (text) => {
    const clean = text.trim();
    return clean.length > TEXT_MAX ? clean.slice(0, TEXT_MAX) + "…" : clean;
  };

  /** @param {string} raw @returns {string} */
  const address = (raw) => (raw.length > URL_MAX || /^\s*(?:javascript|data):/i.test(raw) ? "" : raw);

  /** @param {ThingBox} a @param {ThingBox} b @returns {boolean} */
  const sameBox = (a, b) => Math.abs(a.x - b.x) <= 1 && Math.abs(a.y - b.y) <= 1 && Math.abs(a.w - b.w) <= 1 && Math.abs(a.h - b.h) <= 1;

  /** @param {Element} el @returns {boolean} */
  const optedOut = (el) => el.getAttribute("data-carlos-type") === "none";

  /** @param {Element} el @returns {boolean} */
  const holdsOptedOut = (el) => {
    const inside = el.getElementsByTagName("*");
    for (let i = 0; i < inside.length; i += 1) if (optedOut(inside[i])) return true;
    return false;
  };

  /** @param {Node} node @returns {string} */
  const kept = (node) => {
    let said = "";
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === 3) said += child.nodeValue || "";
      else if (child.nodeType === 1 && !optedOut(/** @type {Element} */ (child))) said += kept(child) + " ";
    }
    return said;
  };

  /** @param {Element} el @returns {string} */
  const words = (el) => (holdsOptedOut(el) ? kept(el) : el.textContent || "");

  /** @param {Element} el @returns {string} */
  const shown = (el) => {
    if (holdsOptedOut(el)) return kept(el);
    return /** @type {HTMLElement} */ (/** @type {unknown} */ (el)).innerText || "";
  };

  /** @param {Element} el @returns {string} */
  const shape = (el) => {
    const classes = (el.getAttribute("class") || "").split(/\s+/).filter((name) => name !== "");
    return el.tagName + "." + classes.sort().join(".");
  };

  /** @param {Element} el @returns {boolean} */
  const hasMedia = (el) => ["img", "picture", "video", "canvas", "svg"].some((tag) => el.getElementsByTagName(tag).length > 0);

  /** @param {Element} el @returns {Element | null} */
  const parentOf = (el) => {
    if (el.parentElement !== null) return el.parentElement;
    const root = el.getRootNode();
    if (root === null) return null;
    const host = /** @type {{ host?: unknown }} */ (/** @type {unknown} */ (root)).host;
    if (host === null || host === undefined || typeof host !== "object") return null;
    return "tagName" in host ? /** @type {Element} */ (/** @type {unknown} */ (host)) : null;
  };

  /** @param {Element} el @returns {Element[]} */
  const childrenOf = (el) => Array.from(el.children).slice(0, CHILDREN_MAX);

  /** @param {Element} el @returns {boolean} */
  const editableHost = (el) => {
    const html = /** @type {HTMLElement} */ (/** @type {unknown} */ (el));
    if (html.isContentEditable !== true) return false;
    const parent = parentOf(el);
    if (parent === null) return true;
    const parentHtml = /** @type {HTMLElement} */ (/** @type {unknown} */ (parent));
    return parentHtml.isContentEditable !== true;
  };

  /** @param {Element} el @returns {string} */
  const fieldValue = (el) => {
    const tag = el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      const field = /** @type {{ value?: unknown }} */ (/** @type {unknown} */ (el));
      return typeof field.value === "string" ? field.value : "";
    }
    return shown(el);
  };

  /** @param {Element} el @returns {string} */
  const fieldLabel = (el) => {
    const aria = el.getAttribute("aria-label");
    if (aria !== null && aria !== "") return aria;
    const placeholder = el.getAttribute("placeholder");
    if (placeholder !== null && placeholder !== "") return placeholder;
    const withLabels = /** @type {{ labels?: ArrayLike<Element> | null }} */ (/** @type {unknown} */ (el));
    const labels = withLabels.labels;
    if (labels !== undefined && labels !== null && labels.length > 0) return labels[0].textContent || "";
    return "";
  };

  const view = doc.defaultView;
  /** @type {Element | null} */
  let el = doc.elementFromPoint(x, y);
  while (el !== null) {
    const shadow = el.shadowRoot;
    if (shadow === null) break;
    const inner = shadow.elementFromPoint(x, y);
    if (inner === null || inner === el) break;
    el = inner;
  }
  if (el === null || view === null) return { secret: false, chain: [] };

  /** @param {Element} node @returns {boolean} */
  const nonInline = (node) => !view.getComputedStyle(node).display.startsWith("inline");

  /** @param {Element} node @returns {boolean} */
  const isSecret = (node) => {
    if (optedOut(node)) return true;
    const tag = node.tagName;
    if (tag === "INPUT" && (node.getAttribute("type") || "").toLowerCase() === "password") return true;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      const autocomplete = (node.getAttribute("autocomplete") || "").toLowerCase().split(/\s+/);
      if (autocomplete.some((token) => SECRET_AUTOCOMPLETE.includes(token))) return true;
    }
    return false;
  };

  for (let node = /** @type {Element | null} */ (el); node !== null; node = parentOf(node)) if (isSecret(node)) return { secret: true, chain: [] };

  const vw = view.innerWidth;
  const vh = view.innerHeight;
  /** @type {{ level: ThingLevel, node: Element }[]} */
  let found = [];

  /** @param {Element} node @param {ThingBox} box @returns {ThingLevel | null} */
  const declaredLevel = (node, box) => {
    if (!own) return null;
    const type = node.getAttribute("data-carlos-type");
    if (type === null || type === "none" || !TYPE.test(type)) return null;
    const id = node.getAttribute("data-carlos-id");
    const label = node.getAttribute("data-carlos-label");
    /** @type {ThingLevel} */
    const level = { type, declared: true, label: short(label !== null ? label : words(node)), box };
    if (id !== null && id !== "" && id.length <= ID_MAX) level.id = id;
    return level;
  };

  /** @param {Element} node @param {ThingBox} box @returns {ThingLevel | null} */
  const structureLevel = (node, box) => {
    if (node === doc.documentElement || node === doc.body || node.matches(CONTROL)) return null;
    const big = box.w * box.h > BIG * vw * vh;
    const empty = (node.textContent || "").trim() === "";
    const style = view.getComputedStyle(node);

    if (node.matches(MEDIA) || (!big && empty && style.backgroundImage.includes("url("))) {
      const media = /** @type {{ currentSrc?: unknown, src?: unknown }} */ (/** @type {unknown} */ (node));
      const current = typeof media.currentSrc === "string" ? media.currentSrc : "";
      const source = address(current !== "" ? current : typeof media.src === "string" ? media.src : "");
      /** @type {ThingLevel} */
      const image = { type: "image", declared: false, label: short(node.getAttribute("alt") || node.getAttribute("aria-label") || node.getAttribute("title") || ""), box };
      if (source !== "") image.url = source;
      return image;
    }

    if (node.matches("a[href]")) {
      const href = /** @type {{ href?: unknown }} */ (/** @type {unknown} */ (node)).href;
      const url = address(typeof href === "string" ? href : node.getAttribute("href") || "");
      const named = short(words(node));
      /** @type {ThingLevel} */
      const link = { type: "link", declared: false, label: named !== "" ? named : short(url), box };
      if (url !== "") link.url = url;
      return link;
    }

    if (node.matches("input, textarea, select") || editableHost(node)) {
      /** @type {ThingLevel} */
      const field = { type: "field", declared: false, label: short(fieldLabel(node)), box };
      const value = fieldValue(node);
      if (value.trim() !== "") field.text = long(value);
      return field;
    }

    if (!big && !empty && !style.display.startsWith("inline") && !found.some((item) => item.level.type === "text")) {
      const blocks = childrenOf(node).some((child) => nonInline(child) && (child.textContent || "").trim() !== "");
      if (!blocks) return { type: "text", declared: false, label: short(words(node)), box };
    }

    if (!big && box.h >= ROW_MIN && (!empty || hasMedia(node))) {
      const parent = parentOf(node);
      const mine = shape(node);
      const alike = parent === null ? 0 : childrenOf(parent).filter((child) => child !== node && shape(child) === mine).length;
      if (alike >= ALIKE) return { type: "row", declared: false, label: short(words(node)), box };
    }

    /** @type {Map<string, number>} */
    const counts = new Map();
    for (const child of childrenOf(node)) {
      if (!nonInline(child)) continue;
      const key = shape(child);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    for (const count of counts.values()) if (count >= LIST) return { type: "list", declared: false, label: short(node.getAttribute("aria-label") || ""), box };
    return null;
  };

  for (let node = /** @type {Element | null} */ (el); node !== null && found.length < LEVELS_MAX - 1; node = parentOf(node)) {
    const rect = node.getBoundingClientRect();
    if (rect.width < SMALL || rect.height < SMALL) continue;
    const box = { x: Math.round(rect.left), y: Math.round(rect.top), w: Math.round(rect.width), h: Math.round(rect.height) };
    const declared = declaredLevel(node, box);
    if (declared !== null) {
      const small = box.w * box.h <= BIG * vw * vh;
      const within = found.filter((item) => !item.level.declared && (sameBox(item.level.box, box) || (small && PLAIN.includes(item.level.type))));
      const picture = within.find((item) => item.level.type === "image" && item.level.url !== undefined);
      if (picture !== undefined) declared.url = picture.level.url;
      found = found.filter((item) => !within.includes(item));
      found.push({ level: declared, node });
      continue;
    }
    const level = structureLevel(node, box);
    if (level === null) continue;
    const last = found[found.length - 1];
    if (last !== undefined && sameBox(last.level.box, box)) continue;
    found.push({ level, node });
  }

  const first = found[0];
  if (first !== undefined && first.level.type !== "image" && first.level.text === undefined) {
    const said = shown(first.node);
    if (said.trim() !== "") first.level.text = long(said);
  }

  const chain = found.map((item) => item.level);
  chain.push({ type: "page", declared: false, label: short(doc.title), url: address(doc.location.href), box: { x: 0, y: 0, w: vw, h: vh } });
  return { secret: false, chain };
};

/**
 * The content script for a frame's token: it listens for one event and answers with a console
 * line carrying the token and the thing under the point. `own` is false for a website's frame,
 * whose declarations are not taken.
 * @param {string} token
 * @param {boolean} [own]
 * @returns {string}
 */
export const thingScript = (token, own = true) => {
  if (typeof token !== "string" || token.length === 0) return "";
  return `(() => {
  const token = ${JSON.stringify(token)};
  const read = ${thingsAt.toString()};
  document.addEventListener(${JSON.stringify("carlos-thing-" + token)}, (event) => {
    const detail = event.detail;
    if (typeof detail !== "string") return;
    const parts = detail.split(",");
    if (parts.length !== 3) return;
    if (parts[0].trim() === "" || parts[1].trim() === "" || parts[2].trim() === "") return;
    const n = Number(parts[0]);
    const x = Number(parts[1]);
    const y = Number(parts[2]);
    if (!Number.isFinite(n) || !Number.isFinite(x) || !Number.isFinite(y)) return;
    const answer = read(document, x, y, ${own ? "true" : "false"});
    console.log(token + JSON.stringify({ n, answer }));
  });
})();`;
};

/**
 * The code the shell runs in a frame to ask what is under a point.
 * @param {string} token
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @returns {string}
 */
export const thingAsk = (token, n, x, y) =>
  `document.dispatchEvent(new CustomEvent(${JSON.stringify("carlos-thing-" + token)}, { detail: ${JSON.stringify(`${n},${x},${y}`)} }));`;

/**
 * A box from a record, or null when it is not four finite numbers.
 * @param {unknown} value
 * @returns {ThingBox | null}
 */
const thingBox = (value) => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  const { x, y, w, h } = record;
  if (typeof x !== "number" || !Number.isFinite(x)) return null;
  if (typeof y !== "number" || !Number.isFinite(y)) return null;
  if (typeof w !== "number" || !Number.isFinite(w)) return null;
  if (typeof h !== "number" || !Number.isFinite(h)) return null;
  return { x, y, w, h };
};

/**
 * A level from a record, or null when its shape is wrong, its type is not a type, or it is longer
 * than the reader ever answers.
 * @param {unknown} value
 * @returns {ThingLevel | null}
 */
const thingLevel = (value) => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  if (typeof record.type !== "string" || typeof record.declared !== "boolean" || typeof record.label !== "string") return null;
  if (!thingTypeOk(record.type) || record.label.length > THING_LABEL_MAX + 1) return null;
  const box = thingBox(record.box);
  if (box === null) return null;
  /** @type {ThingLevel} */
  const level = { type: record.type, declared: record.declared, label: record.label, box };
  if (record.id !== undefined) {
    if (typeof record.id !== "string" || record.id.length > THING_ID_MAX) return null;
    level.id = record.id;
  }
  if (record.text !== undefined) {
    if (typeof record.text !== "string" || record.text.length > THING_TEXT_MAX + 1) return null;
    level.text = record.text;
  }
  if (record.url !== undefined) {
    if (typeof record.url !== "string" || record.url.length > THING_URL_MAX) return null;
    level.url = record.url;
  }
  return level;
};

/**
 * What a frame's console line says about the things under a point; null when the line is not this
 * token's, is malformed, has more levels than the reader answers, or declares a thing on a screen
 * that is not carlOS's own.
 * @param {string} token
 * @param {unknown} message
 * @param {boolean} [own]
 * @returns {ThingMessage | null}
 */
export const thingMessage = (token, message, own = true) => {
  if (typeof token !== "string" || token.length === 0) return null;
  if (typeof message !== "string" || !message.startsWith(token)) return null;
  let value;
  try {
    value = JSON.parse(message.slice(token.length));
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  if (typeof record.n !== "number" || !Number.isFinite(record.n)) return null;
  const answer = record.answer;
  if (typeof answer !== "object" || answer === null || Array.isArray(answer)) return null;
  const answerRecord = /** @type {Record<string, unknown>} */ (answer);
  if (typeof answerRecord.secret !== "boolean" || !Array.isArray(answerRecord.chain)) return null;
  /** @type {ThingLevel[]} */
  const chain = [];
  const rawChain = /** @type {unknown[]} */ (answerRecord.chain);
  if (rawChain.length > THING_LEVELS_MAX) return null;
  for (const item of rawChain) {
    const level = thingLevel(item);
    if (level === null || (level.declared && !own)) return null;
    chain.push(level);
  }
  return { n: record.n, answer: { secret: answerRecord.secret, chain } };
};
