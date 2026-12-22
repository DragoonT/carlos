/**
 * @file The keyboard's board, away from the DOM: the rows of keys each layer draws (letters, the
 * two symbols pages, the number pad, the emoji, the more keys page) and the extra keys row, each
 * key with what it types or does and how it is drawn; and the geometry of a press: the key nearest
 * a point among the keys' boxes, and where the preview tile and the row of alternates go above a
 * key. The view that draws the board measures the boxes; nothing here reads the DOM.
 */

/** @import { EnterKey, Layer, Shift } from "./keyboard.js" */
/** @import { Layout } from "./keyboard-layout.js" */

import { EMOJI, PAD, hintFor, variantsFor } from "./keyboard.js";

/** @typedef {"plain" | "mod" | "space" | "enter"} KeyTone */
/** @typedef {"" | "pad" | "emoji" | "more" | "extra"} KeySet */
/** @typedef {"" | "once" | "lock"} KeyState */
/**
 * One key of the board. `id` names it (`char:a`, `action:shift`, or `blank` for the PIN pad's empty
 * place); `base` is the layout's character and `char` what a tap types (null for a key that acts);
 * `action` is what such a key does (null for one that types) and `repeat` whether holding it
 * repeats. How it is drawn: its `tone`, the `set` it belongs to, a sticky key's `state`, and its
 * caption, one of `text` (literal), `word` (a translation's key) or `icon` (an icon's name), with
 * the `hint` in its corner. Its accessible name is `label` (a translation's key) or `name`
 * (literal); `enter` is the hint Enter was given. `variants` is what a long press offers and
 * `preselect` the one it starts on.
 * @typedef {{
 *   id: string, base: string, char: string | null, action: string | null, repeat: boolean,
 *   tone: KeyTone, set: KeySet, state: KeyState, blank: boolean,
 *   text: string, word: string, icon: string, hint: string, label: string, name: string, enter: string,
 *   variants: string[], preselect: string | null
 * }} Key
 */
/** @typedef {{ keys: Key[], inset: boolean }} Row */
/** @typedef {{ layer: Layer, shift: Shift, layout: Layout, enter: EnterKey, padKey: string, sideKey: string }} BoardSpec */
/** @typedef {{ id: string, left: number, top: number, right: number, bottom: number }} Box */
/** @typedef {{ left: number, top: number, right: number, bottom: number }} Rect */

/** @type {ReadonlySet<string>} */
const WORDS = new Set(["done", "go", "next", "previous", "search", "send"]);

/**
 * @param {string} action
 * @param {Partial<Key>} fields
 * @returns {Key}
 */
const actionKey = (action, fields) => /** @type {Key} */ ({
  id: "action:" + action,
  base: "",
  char: null,
  action,
  repeat: false,
  tone: "plain",
  set: "",
  state: "",
  blank: false,
  text: "",
  word: "",
  icon: "",
  hint: "",
  label: "",
  name: "",
  enter: "",
  variants: [],
  preselect: null,
  ...fields,
});

/**
 * @param {string} base
 * @param {string} char
 * @param {KeySet} set
 * @param {string} hint
 * @param {string[]} variants
 * @param {string | null} preselect
 * @returns {Key}
 */
const charKey = (base, char, set, hint, variants, preselect) => ({
  id: "char:" + base,
  base,
  char,
  action: null,
  repeat: false,
  tone: "plain",
  set,
  state: "",
  blank: false,
  text: char,
  word: "",
  icon: "",
  hint,
  label: "",
  name: "",
  enter: "",
  variants,
  preselect,
});

/** @returns {Key} */
const blankKey = () => /** @type {Key} */ ({
  id: "blank",
  base: "",
  char: null,
  action: null,
  repeat: false,
  tone: "plain",
  set: "pad",
  state: "",
  blank: true,
  text: "",
  word: "",
  icon: "",
  hint: "",
  label: "",
  name: "",
  enter: "",
  variants: [],
  preselect: null,
});

/** @returns {Key} */
const spaceKey = () => actionKey("space", { tone: "space", word: "keyboard.space" });

/**
 * @param {KeySet} set
 * @returns {Key}
 */
const backspaceKey = (set) => actionKey("backspace", { tone: "mod", set, icon: "os-backspace", repeat: true, label: "keyboard.backspace" });

/**
 * @param {EnterKey} enter
 * @returns {Key}
 */
const enterKey = (enter) => {
  const word = WORDS.has(enter) ? "keyboard.enter." + enter : "";
  return actionKey("enter", {
    tone: "enter",
    word,
    icon: word === "" ? "os-enter" : "",
    label: word === "" ? "keyboard.enter.enter" : word,
    enter,
  });
};

/**
 * @param {"letters" | "symbols" | "symbols2"} layer
 * @param {Shift} shift
 * @returns {Key}
 */
const leadKeyOf = (layer, shift) => {
  if (layer === "letters") return actionKey("shift", { tone: "mod", icon: "os-shift", state: shift === "off" ? "" : shift, label: "keyboard.shift" });
  if (layer === "symbols") return actionKey("symbols2", { tone: "mod", text: "=\\<", label: "keyboard.aria.symbolsMore" });
  return actionKey("symbols", { tone: "mod", text: "&123", label: "keyboard.aria.symbolsFirst" });
};

/**
 * @param {"letters" | "symbols" | "symbols2"} layer
 * @param {Shift} shift
 * @param {Layout} layout
 * @param {boolean} upper
 * @param {string} base
 * @param {string} hint
 * @returns {Key}
 */
const charKeyFor = (layer, shift, layout, upper, base, hint) => {
  const char = upper ? base.toUpperCase() : base;
  return charKey(base, char, "", hint, variantsFor(layer, base, shift, layout.variants, hint), hint === "" ? null : hint);
};

/**
 * @param {"letters" | "symbols" | "symbols2"} layer
 * @param {Shift} shift
 * @param {Layout} layout
 * @param {EnterKey} enter
 * @param {string} sideKey
 * @returns {Row[]}
 */
const boardOfChars = (layer, shift, layout, enter, sideKey) => {
  const chars = layer === "letters" ? layout.letters : layer === "symbols2" ? layout.symbols2 : layout.symbols;
  const upper = layer === "letters" && shift !== "off";
  /** @param {string} base @returns {string} */
  const hintAt = (base) => (layer === "letters" ? hintFor(layout.letters, layout.symbols, base) : "");
  /** @param {string} base @param {string} hint @returns {Key} */
  const keyAt = (base, hint) => charKeyFor(layer, shift, layout, upper, base, hint);
  const row1 = [...chars[0]].map((base) => keyAt(base, hintAt(base)));
  const row2 = [...chars[1]].map((base) => keyAt(base, hintAt(base)));
  const row3 = [leadKeyOf(layer, shift), ...[...chars[2]].map((base) => keyAt(base, hintAt(base))), backspaceKey("")];
  const layerKey = actionKey("layer", { tone: "mod", text: layer === "letters" ? "&123" : "abc" });
  const side = layer === "letters" ? keyAt(sideKey, "") : actionKey("emoji", { tone: "mod", text: "☺", label: "keyboard.emoji" });
  const row4 = [layerKey, side, spaceKey(), keyAt(".", ""), enterKey(enter)];
  return [
    { keys: row1, inset: false },
    { keys: row2, inset: chars[1].length < 10 },
    { keys: row3, inset: false },
    { keys: row4, inset: false },
  ];
};

/**
 * @param {string} padKey
 * @param {EnterKey} enter
 * @returns {Row[]}
 */
const boardOfPad = (padKey, enter) => {
  /** @param {string} row @returns {Row} */
  const digitRow = (row) => ({ keys: [...row].map((base) => charKey(base, base, "pad", "", [], null)), inset: false });
  const besideZero = padKey === "" ? blankKey() : charKey(padKey, padKey, "pad", "", [], null);
  const last = [
    actionKey("layer", { tone: "mod", set: "pad", text: "abc" }),
    besideZero,
    charKey("0", "0", "pad", "", [], null),
    backspaceKey("pad"),
    enterKey(enter),
  ];
  return [...PAD.map(digitRow), { keys: last, inset: false }];
};

/**
 * @param {EnterKey} enter
 * @returns {Row[]}
 */
const boardOfEmoji = (enter) => {
  const rows = EMOJI.map((row) => ({ keys: row.map((glyph) => charKey(glyph, glyph, "emoji", "", [], null)), inset: false }));
  const last = [
    actionKey("layer", { tone: "mod", text: "abc" }),
    spaceKey(),
    backspaceKey(""),
    enterKey(enter),
  ];
  return [...rows, { keys: last, inset: false }];
};

/** @type {ReadonlyArray<ReadonlyArray<{ key: string, caption: string, aria: string }>>} */
const MORE_ROWS = [
  [
    { key: "Home", caption: "Home", aria: "home" },
    { key: "End", caption: "End", aria: "end" },
    { key: "PageUp", caption: "PgUp", aria: "pageUp" },
    { key: "PageDown", caption: "PgDn", aria: "pageDown" },
    { key: "Insert", caption: "Ins", aria: "insert" },
    { key: "Delete", caption: "Del", aria: "delete" },
  ],
  [1, 2, 3, 4, 5, 6].map((n) => ({ key: "F" + String(n), caption: "F" + String(n), aria: "" })),
  [7, 8, 9, 10, 11, 12].map((n) => ({ key: "F" + String(n), caption: "F" + String(n), aria: "" })),
];

/**
 * @param {{ key: string, caption: string, aria: string }} item
 * @returns {Key}
 */
const moreKey = (item) => actionKey("key:" + item.key, {
  set: "more",
  text: item.caption,
  label: item.aria === "" ? "" : "keyboard.aria." + item.aria,
  name: item.aria === "" ? item.caption : "",
});

/**
 * @param {EnterKey} enter
 * @returns {Row[]}
 */
const boardOfMore = (enter) => {
  const rows = MORE_ROWS.map((row) => ({ keys: row.map(moreKey), inset: false }));
  const last = [
    actionKey("letters", { tone: "mod", text: "abc", label: "keyboard.aria.letters" }),
    actionKey("symbols", { tone: "mod", text: "&123", label: "keyboard.aria.numbersSymbols" }),
    spaceKey(),
    enterKey(enter),
  ];
  return [...rows, { keys: last, inset: false }];
};

/**
 * The rows a layer draws, top to bottom: every key the letters, a symbols page, the number pad, the
 * emoji or the more keys page shows for this shift, layout and field.
 * @param {BoardSpec} spec
 * @returns {Row[]}
 */
export const boardOf = (spec) => {
  const { layer, shift, layout, enter, padKey, sideKey } = spec;
  if (layer === "pad") return boardOfPad(padKey, enter);
  if (layer === "emoji") return boardOfEmoji(enter);
  if (layer === "more") return boardOfMore(enter);
  return boardOfChars(layer, shift, layout, enter, sideKey);
};

/**
 * The extra keys row: Esc, Tab, sticky Ctrl and Alt, the four arrows and the more keys key.
 * @param {{ ctrl: Shift, alt: Shift }} mods
 * @returns {Key[]}
 */
export const extraRowOf = (mods) => [
  actionKey("key:Escape", { set: "extra", text: "Esc", label: "keyboard.aria.escape" }),
  actionKey("key:Tab", { set: "extra", text: "Tab", label: "keyboard.aria.tab" }),
  actionKey("ctrl", { set: "extra", text: "Ctrl", state: mods.ctrl === "off" ? "" : mods.ctrl, label: "keyboard.aria.control" }),
  actionKey("alt", { set: "extra", text: "Alt", state: mods.alt === "off" ? "" : mods.alt, label: "keyboard.aria.alt" }),
  actionKey("key:ArrowLeft", { set: "extra", icon: "os-left", repeat: true, label: "keyboard.aria.left" }),
  actionKey("key:ArrowDown", { set: "extra", icon: "os-down", repeat: true, label: "keyboard.aria.down" }),
  actionKey("key:ArrowUp", { set: "extra", icon: "os-up", repeat: true, label: "keyboard.aria.up" }),
  actionKey("key:ArrowRight", { set: "extra", icon: "os-right", repeat: true, label: "keyboard.aria.right" }),
  actionKey("more", { set: "extra", icon: "os-more", label: "keyboard.aria.more" }),
];

/**
 * The key with an id anywhere in the rows, or null.
 * @param {ReadonlyArray<Row>} rows
 * @param {string} id
 * @returns {Key | null}
 */
export const keyOf = (rows, id) => {
  for (const row of rows) for (const key of row.keys) if (key.id === id) return key;
  return null;
};

/**
 * The id of the box nearest a point, the distance measured from the box's edges, the first box
 * winning a tie; null when there are no boxes.
 * @param {ReadonlyArray<Box>} boxes
 * @param {number} x
 * @param {number} y
 * @returns {string | null}
 */
export const nearestBox = (boxes, x, y) => {
  /** @type {string | null} */
  let best = null;
  let bestDistance = Infinity;
  for (const box of boxes) {
    const dx = x < box.left ? box.left - x : x > box.right ? x - box.right : 0;
    const dy = y < box.top ? box.top - y : y > box.bottom ? y - box.bottom : 0;
    const distance = dx * dx + dy * dy;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = box.id;
    }
  }
  return best;
};

/**
 * The id of the first box containing a point, edges included, or null.
 * @param {ReadonlyArray<Box>} boxes
 * @param {number} x
 * @param {number} y
 * @returns {string | null}
 */
export const boxAt = (boxes, x, y) => {
  for (const box of boxes) if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) return box.id;
  return null;
};

/**
 * The preview tile above a key: its left and width in the host, and its bottom edge above the key.
 * @param {Rect} key
 * @param {Rect} host
 * @returns {{ left: number, width: number, bottom: number }}
 */
export const previewOver = (key, host) => ({
  left: key.left - host.left - 7,
  width: key.right - key.left + 14,
  bottom: host.bottom - key.top + 6,
});

/**
 * The row of alternates above a held key, centred on it and kept inside the host.
 * @param {Rect} key
 * @param {Rect} host
 * @param {number} count
 * @returns {{ left: number, bottom: number }}
 */
export const popupOver = (key, host, count) => {
  const width = count * 40 + Math.max(0, count - 1) * 4 + 8;
  const half = width / 2;
  const center = key.left - host.left + (key.right - key.left) / 2;
  return {
    left: Math.max(half + 4, Math.min(center, host.right - host.left - half - 4)),
    bottom: host.bottom - key.top + 6,
  };
};
