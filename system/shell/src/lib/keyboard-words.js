/**
 * @file What the keyboard's bar offers for a word: the engine's three words, or, when the word
 * looks misspelt, the word as typed (to keep), its correction in the middle and one more.
 */

/** @typedef {{ offers: string[], fix: boolean }} Offered */

/**
 * The bar's three words for the word being typed: with a correction, the word itself, the
 * correction, and the first of the engine's words that is neither.
 * @param {string} word
 * @param {string[]} suggested the engine's three words ("" where it has none)
 * @param {string | null} corrected
 * @returns {Offered}
 */
export const offeredFor = (word, suggested, corrected) => {
  if (corrected === null || word.length === 0) return { offers: suggested, fix: false };
  const other = suggested.find((one) => one !== "" && one !== word && one !== corrected) ?? "";
  return { offers: [word, corrected, other], fix: true };
};

/**
 * Whether a correction waiting after a word and its space still applies: the text before the
 * caret ends with that word and a space. True when the text is not known.
 * @param {string | null} before
 * @param {string} typed
 * @returns {boolean}
 */
export const stillAfter = (before, typed) => before === null || before.endsWith(typed + " ");
