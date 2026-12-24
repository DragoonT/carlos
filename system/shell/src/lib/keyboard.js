/**
 * @file The on-screen keyboard's rules, away from the DOM: the two layouts, the accents and symbols
 * a held key offers, which characters count as a word, the sentence endings that shift the next
 * letter, the shift tap's once/lock cycle, the double space that becomes a full stop, and what a
 * field is (its kind, its Enter, how it capitalises, whether to suggest and learn). The
 * keyboard can't read a page's field, so it also knows how to read the word before a caret in one
 * of the shell's own fields.
 */

/** @typedef {"letters" | "symbols" | "symbols2" | "more" | "pad" | "emoji"} Layer */
/** @typedef {"Backspace"|"Enter"|"Tab"|"Escape"|"Delete"|"Insert"|"Home"|"End"|"PageUp"|"PageDown"|"ArrowLeft"|"ArrowRight"|"ArrowUp"|"ArrowDown"|"F1"|"F2"|"F3"|"F4"|"F5"|"F6"|"F7"|"F8"|"F9"|"F10"|"F11"|"F12"} KeyName */
/** @typedef {{ ctrl?: boolean, alt?: boolean, shift?: boolean, meta?: boolean }} KeyMods */
/** One edit a keyboard sends to the focused field: text at the caret (in place of the `replace` characters before it, or of the whole text, when it says so), the caret moved some characters (left when negative) from where it is or the selection starts, a key, or one character with modifiers. @typedef {{ text: string, replace?: number | "all" } | { move: number } | ({ key: KeyName } & KeyMods) | ({ chord: string } & KeyMods)} KeyOp */
/** @typedef {"text" | "password" | "email" | "number" | "tel" | "url" | "search"} FieldKind */
/** @typedef {"enter" | "done" | "go" | "next" | "previous" | "search" | "send"} EnterKey */
/** @typedef {"sentences" | "words" | "characters" | "none"} Capitalize */
/**
 * What a field asks of the keyboard: its kind, what Enter does, how it capitalises, and whether
 * the keyboard may suggest words and learn what is typed (never in a password, an address or a
 * number), and whether it takes digits (a number, a phone number, or a PIN: a password asking for
 * the numeric keyboard), so the keyboard opens on the number pad. `keyboard` is the field's
 * `data-keyboard` attribute ("" when absent), which asks for the extra keys row (terminal).
 * @typedef {{ kind: FieldKind, enter: EnterKey, capitalize: Capitalize, suggest: boolean, numeric: boolean, keyboard: string }} FieldInfo
 */
/**
 * A field's attributes as read from it, in the shell's page or a frame's (the field script).
 * @typedef {{ tag?: string, type?: string, inputmode?: string, enterkeyhint?: string, autocapitalize?: string, autocorrect?: string, spellcheck?: string, multiline?: boolean, keyboard?: string, key?: string }} FieldAttrs
 */
/** @typedef {"off" | "once" | "lock"} Shift */

/** @type {ReadonlyArray<string>} */
export const LETTERS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
/** @type {ReadonlyArray<string>} */
export const SYMBOLS = ["1234567890", "@#$%&-+()/", "*\"':;!?"];
/** The second symbols page: every printable ASCII character the first lacks, then the common signs. @type {ReadonlyArray<string>} */
export const SYMBOLS2 = ["=_<>[]{}|\\", "^~`€£¥°§•…", "©®™±×÷¶"];
/** The number pad's rows, and the keys beside 0 for a number and for a phone number. @type {ReadonlyArray<string>} */
export const PAD = ["123", "456", "789"];
export const PAD_NUMBER = ".";
/** The emoji layer's rows: the faces, hands and hearts people send most. @type {ReadonlyArray<ReadonlyArray<string>>} */
export const EMOJI = [
  ["😀", "😂", "🥹", "😊", "😍", "😘", "😎", "🤔"],
  ["😅", "😭", "😡", "😴", "🥳", "😬", "🙄", "😢"],
  ["👍", "👎", "👏", "🙏", "👋", "💪", "🤝", "✌️"],
  ["❤️", "🔥", "✨", "🎉", "💯", "✅", "⭐", "☕"],
];
export const PAD_TEL = "+";
export const EDITABLE = "input:not([type]), input[type=text], input[type=search], input[type=url], input[type=email], input[type=password], input[type=number], input[type=tel], textarea, [contenteditable=''], [contenteditable=true]";
export const REPEAT_DELAY = 400;
export const REPEAT_EVERY = 60;
export const VARIANT_DELAY = 400;
export const DOUBLE_SPACE_MS = 400;
/** How far a finger slides on the space bar to move the caret one character. */
export const CARET_STEP = 14;
/** The text the keyboard's line keeps in view on either side of its caret, when there is more. */
export const LINE_MARGIN = 32;
/** How near the end of the line a finger scrolls it, how long it rests there first, and how often it moves on. */
export const LINE_EDGE = 24;
export const LINE_EDGE_DELAY = 300;
export const LINE_EDGE_EVERY = 80;
/** How long after the last key a page's field is taken to have said all of its text. */
export const SETTLE_MS = 300;
/** @type {ReadonlyArray<string>} */
export const SENTENCE_ENDS = [". ", "! ", "? "];

/** @type {Readonly<Record<string, string>>} */
const LETTER_VARIANTS = {
  a: "áàâãä",
  e: "éèêë",
  i: "íìîï",
  o: "óòôõö",
  u: "úùûü",
  c: "ç",
  n: "ñ",
};
/** @type {Readonly<Record<string, string>>} */
const SYMBOL_VARIANTS = { "-": "–—", ".": "…", "?": "¿", "!": "¡", $: "€£¢" };
/** The ordinals that sit at the end of a's and o's long-press letters. @type {Readonly<Record<string, string>>} */
const ORDINALS = { a: "ª", o: "º" };

/**
 * The accents or symbols a held key offers, in the case the layout is drawn in: a letter's from the
 * layout's long-press letters (carlOS's by default) with its ordinal after them, a symbol's from
 * the symbols' own. A letter's second option (its digit on the first row, a sign on the others)
 * comes first when one is given.
 * @param {Layer} layer
 * @param {string} char the key's layout character
 * @param {Shift} shift
 * @param {Readonly<Record<string, string>>} [letters] the layout's long-press letters
 * @param {string} [hint] the second option the key's corner shows, offered first
 * @returns {string[]}
 */
export const variantsFor = (layer, char, shift, letters = LETTER_VARIANTS, hint = "") => {
  if (layer === "pad" || layer === "emoji" || layer === "more") return [];
  if (layer === "letters") {
    const lower = char.toLowerCase();
    const list = letters[lower];
    /** @type {string[]} */
    const variants = list === undefined ? [] : [...list].map((variant) => (shift !== "off" ? variant.toUpperCase() : variant));
    const ordinal = ORDINALS[lower];
    if (ordinal !== undefined && !variants.includes(ordinal)) variants.push(ordinal);
    return hint === "" ? variants : [hint, ...variants];
  }
  const list = SYMBOL_VARIANTS[char];
  return list === undefined ? [] : [...list];
};

/**
 * The digit a top-row letter carries in its corner: 1 to 9 and 0 for ten letters, 1 to N for
 * fewer, "" for a key past the tenth or not in the row.
 * @param {string} row the layout's first letter row
 * @param {string} char
 * @returns {string}
 */
export const digitFor = (row, char) => {
  const keys = [...row];
  const index = keys.indexOf(char.toLowerCase());
  if (index < 0 || index >= 10) return "";
  return String(keys.length >= 10 ? (index + 1) % 10 : index + 1);
};

/**
 * The second option a letter key carries in its corner and offers first when held: on the first
 * row its digit (`digitFor`), on the second and third the sign at the same place on the symbols'
 * page; "" for a key that has none or is in no row.
 * @param {ReadonlyArray<string>} letters the layout's three rows of letters
 * @param {ReadonlyArray<string>} symbols the layout's three rows of symbols
 * @param {string} char
 * @returns {string}
 */
export const hintFor = (letters, symbols, char) => {
  const lower = char.toLowerCase();
  for (let row = 0; row < letters.length; row += 1) {
    const keys = [...(letters[row] ?? "")];
    const index = keys.indexOf(lower);
    if (index < 0) continue;
    if (row === 0) return digitFor(letters[0] ?? "", lower);
    if (row <= 2) return [...(symbols[row] ?? "")][index] ?? "";
    return "";
  }
  return "";
};

/**
 * Chrome DevTools' Input.dispatchKeyEvent modifier bitmask: Alt 1, Ctrl 2, Meta 4, Shift 8.
 * @param {KeyMods} mods
 * @returns {number}
 */
export const modifierMask = (mods) => (mods.alt ? 1 : 0) | (mods.ctrl ? 2 : 0) | (mods.meta ? 4 : 0) | (mods.shift ? 8 : 0);

/** @type {ReadonlyArray<EnterKey>} */
const ENTER_KEYS = ["enter", "done", "go", "next", "previous", "search", "send"];

/**
 * What a field asks of the keyboard, from its attributes: `type` and `inputmode` give its kind,
 * `enterkeyhint` its Enter (a search field's is Search), `autocapitalize` how it capitalises (an
 * address, a number or a password never), and `autocorrect` and `spellcheck` whether words are
 * suggested (never where the kind is not prose).
 * @param {FieldAttrs} attrs
 * @returns {FieldInfo}
 */
export const describeField = (attrs) => {
  const type = (attrs.type ?? "").toLowerCase();
  const mode = (attrs.inputmode ?? "").toLowerCase();
  /** @type {FieldKind} */
  const kind = type === "password" ? "password"
    : type === "number" || mode === "numeric" || mode === "decimal" ? "number"
      : type === "tel" || mode === "tel" ? "tel"
        : type === "email" || mode === "email" ? "email"
          : type === "url" || mode === "url" ? "url"
            : type === "search" || mode === "search" ? "search"
              : "text";
  const hint = /** @type {EnterKey} */ ((attrs.enterkeyhint ?? "").toLowerCase());
  const enter = ENTER_KEYS.includes(hint) ? hint : kind === "search" ? "search" : "enter";
  const prose = kind === "text" || kind === "search";
  const asked = (attrs.autocapitalize ?? "").toLowerCase();
  /** @type {Capitalize} */
  const capitalize = !prose || kind === "search" || asked === "off" || asked === "none" ? "none"
    : asked === "words" || asked === "characters" ? asked : "sentences";
  const suggest = prose && (attrs.autocorrect ?? "").toLowerCase() !== "off" && (attrs.spellcheck ?? "") !== "false";
  const numeric = kind === "number" || kind === "tel" || mode === "numeric" || mode === "decimal" || mode === "tel";
  const keyboard = attrs.keyboard ?? "";
  return { kind, enter, capitalize, suggest, numeric, keyboard };
};

/** A field nothing is known of: prose, capitalised by sentence, Enter as Enter. @type {FieldInfo} */
export const PLAIN_FIELD = Object.freeze({ kind: "text", enter: "enter", capitalize: "sentences", suggest: true, numeric: false, keyboard: "" });

/**
 * The layer a field opens on: the number pad for a field that takes digits (a number, a phone
 * number, a PIN), else the letters.
 * @param {FieldInfo} info
 * @returns {Layer}
 */
export const layerFor = (info) => (info.numeric || info.kind === "number" || info.kind === "tel" ? "pad" : "letters");

/**
 * The key beside 0 on the number pad: + for a phone number, a decimal point for a number, none for
 * a PIN (a numeric password takes digits only).
 * @param {FieldInfo} info
 * @returns {string}
 */
export const padKeyFor = (info) => (info.kind === "tel" ? PAD_TEL : info.kind === "password" ? "" : PAD_NUMBER);

/**
 * The shift a field starts with: a sentence's capital in an empty field that capitalises by
 * sentence or word, the lock where it capitalises every character, else off.
 * @param {FieldInfo} info
 * @param {boolean} empty
 * @returns {Shift}
 */
export const shiftFor = (info, empty) => (info.capitalize === "characters" ? "lock" : empty && (info.capitalize === "sentences" || info.capitalize === "words") ? "once" : "off");

/**
 * Whether a typed character belongs to the word being typed (a letter or an apostrophe).
 * @param {string} char
 * @returns {boolean}
 */
export const isWordChar = (char) => /^[\p{L}']$/u.test(char);

/**
 * @param {string} typed the last two characters typed
 * @returns {boolean}
 */
export const isSentenceEnd = (typed) => SENTENCE_ENDS.includes(typed);

/**
 * What the shift is after a character is typed: a once shift goes after a letter, and a sentence
 * ending raises the next letter where the field capitalises by sentence; a lock stays until shift
 * is tapped (a password's capitals).
 * @param {Layer} layer
 * @param {Shift} shift
 * @param {string} typed the last two characters typed, after this one
 * @param {Capitalize} [capitalize]
 * @returns {Shift}
 */
export const shiftAfterChar = (layer, shift, typed, capitalize = "sentences") => {
  if (layer !== "letters" || shift === "lock") return shift;
  const next = shift === "once" ? "off" : shift;
  return capitalize === "sentences" && isSentenceEnd(typed) ? "once" : next;
};

/**
 * What the shift is after a space: a sentence ending raises the next letter where the field
 * capitalises by sentence, every space where it capitalises by word; a lock stays.
 * @param {Shift} shift
 * @param {string} typed the last two characters typed, after the space
 * @param {Capitalize} [capitalize]
 * @returns {Shift}
 */
export const shiftAfterSpace = (shift, typed, capitalize = "sentences") => {
  if (shift === "lock") return shift;
  if (capitalize === "words") return "once";
  return capitalize === "sentences" && isSentenceEnd(typed) ? "once" : shift;
};

/**
 * What a tap on shift does: off to once, a second tap on a once the tap made locks it (the capitals
 * stay until shift is tapped again), and a once a sentence's start made goes off; lock to off.
 * @param {Shift} shift
 * @param {boolean} tapped whether a once shift came from a tap on shift
 * @returns {Shift}
 */
export const shiftAfterTap = (shift, tapped) => {
  if (shift === "lock") return "off";
  if (shift === "once") return tapped ? "lock" : "off";
  return "once";
};

/**
 * Whether a space now is the second of a quick double space, which becomes a full stop instead.
 * @param {string} typed the last two characters typed
 * @param {number} now
 * @param {number} lastSpaceAt
 * @returns {boolean}
 */
export const isDoubleSpace = (typed, now, lastSpaceAt) => typed.endsWith(" ") && now - lastSpaceAt < DOUBLE_SPACE_MS;

/**
 * The word before a caret in a field's value, as the suggestion strip reads it.
 * @param {string} value
 * @param {number} caret
 * @returns {string}
 */
export const wordBefore = (value, caret) => {
  const match = /[\p{L}']+$/u.exec(value.slice(0, caret));
  return match === null ? "" : match[0];
};

/**
 * The word the suggestions are for in a field, from the text around its caret: none while text is
 * selected, inside a word (what a suggestion wrote would run into the rest of it) or in a password.
 * @param {{ before: string, selected: string, after: string, secret: boolean }} text
 * @returns {string}
 */
export const wordAtCaret = ({ before, selected, after, secret }) => (secret || selected !== "" || /^[\p{L}']/u.test(after) ? "" : wordBefore(before, before.length));

/**
 * Whether a field said it has no text on its caret's line; a field that said nothing is not known to be empty.
 * @param {{ before: string, selected: string, after: string } | null} text
 * @returns {boolean}
 */
export const emptyText = (text) => text !== null && text.before === "" && text.selected === "" && text.after === "";

/**
 * The stop nearest a point, of stops in order from left to right: where a finger on the keyboard's
 * line puts the caret.
 * @param {ReadonlyArray<number>} stops
 * @param {number} x
 * @returns {number}
 */
export const nearestStop = (stops, x) => {
  let best = 0;
  for (let i = 1; i < stops.length; i += 1) if (Math.abs(stops[i] - x) < Math.abs(stops[best] - x)) best = i;
  return best;
};

/**
 * How far the line is scrolled so its caret stays in view with some text on either side of it.
 * @param {number} scroll how far it is now
 * @param {number} caret where the caret is in the text
 * @param {number} width the width in view
 * @returns {number}
 */
export const scrollForCaret = (scroll, caret, width) => {
  const margin = Math.min(LINE_MARGIN, width / 4);
  if (caret - scroll < margin) return Math.max(0, caret - margin);
  if (caret - scroll > width - margin) return caret - width + margin;
  return scroll;
};
