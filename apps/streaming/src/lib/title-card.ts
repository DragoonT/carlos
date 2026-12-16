/**
 * @file The title card Streaming draws wherever a film has no poster: a solid colour chosen from
 * the film's id, the title set in white at a light weight and sized to fit on two to four lines
 * without ever breaking a word, and the year in the corner.
 */

/** The colours a title card may take, in the order the hash indexes them. */
export const TITLE_CARD_COLORS = [
  "#1f3a5f",
  "#5b2a6e",
  "#1f5c45",
  "#7a2e1f",
  "#3a3f47",
  "#2457c5",
  "#6b4f1d",
  "#213b3b",
] as const;

/** How many lines a title card may use at most. */
export const TITLE_CARD_MAX_LINES = 4;

/**
 * A 32-bit FNV-1a hash of a string, as an unsigned integer.
 * @param {string} text
 * @returns {number}
 */
export const hashText = (text: string): number => {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
};

/**
 * The card's colour for a film, chosen deterministically from its id.
 * @param {string} id
 * @returns {string}
 */
export const titleCardColor = (id: string): string =>
  TITLE_CARD_COLORS[hashText(id) % TITLE_CARD_COLORS.length] ?? TITLE_CARD_COLORS[0];

/**
 * Words of a title, with runs of whitespace collapsed.
 * @param {string} title
 * @returns {string[]}
 */
export const titleWords = (title: string): string[] => title.trim().split(/\s+/).filter((word) => word.length > 0);

/**
 * Break a title's words into lines of at most `maxChars` characters each, never splitting a word.
 * A word longer than the width sits on its own line.
 * @param {string} title
 * @param {number} maxChars
 * @returns {string[]}
 */
export const wrapTitle = (title: string, maxChars: number): string[] => {
  const words = titleWords(title);
  if (words.length === 0) return [];
  const limit = Math.max(1, Math.floor(maxChars));
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (line.length === 0) {
      line = word;
    } else if (line.length + 1 + word.length <= limit) {
      line += " " + word;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line.length > 0) lines.push(line);
  return lines;
};

/**
 * Split `words` into exactly `count` non-empty lines, choosing the breaks that keep the longest
 * line as short as possible. Words are never split.
 * @param {string[]} words
 * @param {number} count
 * @returns {string[]}
 */
const balancedLines = (words: string[], count: number): string[] => {
  const lines = Math.max(1, Math.min(words.length, count));
  const total = words.length;
  /** @type {number[][]} */
  const best = [];
  /** @type {number[][]} */
  const cut = [];
  for (let index = 0; index <= total; index += 1) {
    best.push(new Array<number>(lines + 1).fill(Number.POSITIVE_INFINITY));
    cut.push(new Array<number>(lines + 1).fill(0));
  }
  best[0]![0] = 0;
  for (let line = 1; line <= lines; line += 1) {
    for (let end = line; end <= total; end += 1) {
      for (let start = line - 1; start < end; start += 1) {
        const before = best[start]?.[line - 1] ?? Number.POSITIVE_INFINITY;
        if (!Number.isFinite(before)) continue;
        const length = words.slice(start, end).join(" ").length;
        const cost = Math.max(before, length);
        if (cost < (best[end]?.[line] ?? Number.POSITIVE_INFINITY)) {
          best[end]![line] = cost;
          cut[end]![line] = start;
        }
      }
    }
  }
  /** @type {string[]} */
  const result = [];
  let end = total;
  for (let line = lines; line >= 1; line -= 1) {
    const start = cut[end]?.[line] ?? 0;
    result.unshift(words.slice(start, end).join(" "));
    end = start;
  }
  return result;
};

/** A laid-out title card. */
export interface TitleCardLayout {
  /** The broken title, in order. */
  lines: string[];
  /** The type size in pixels the lines are set at. */
  fontSize: number;
  /** The longest line's length in characters. */
  longest: number;
}

/**
 * Lay a title out for a card `width` pixels wide: choose two to four lines (one for a single
 * word), balance them, then size the type so the longest line fits the width and the whole title
 * fits the card's height. No word is ever split or dropped.
 * @param {string} title
 * @param {{ width?: number, height?: number }} [options]
 * @returns {TitleCardLayout}
 */
export const titleCardLayout = (title: string, options: { width?: number; height?: number } = {}): TitleCardLayout => {
  const width = options.width ?? 112;
  const height = options.height ?? 160;
  const words = titleWords(title);
  if (words.length === 0) return { lines: [""], fontSize: 16, longest: 0 };
  const chars = words.join(" ").length;
  const wanted = words.length === 1 ? 1 : Math.min(TITLE_CARD_MAX_LINES, Math.max(2, Math.ceil(chars / 10)));
  const lines = balancedLines(words, wanted);
  const longest = Math.max(...lines.map((line) => line.length));
  const horizontal = Math.floor(width / (Math.max(1, longest) * 0.54));
  const vertical = Math.floor((height * 0.66) / (lines.length * 1.16));
  const fontSize = Math.max(7, Math.min(24, horizontal, vertical));
  return { lines, fontSize, longest };
};
