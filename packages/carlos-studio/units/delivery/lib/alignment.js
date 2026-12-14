import { normalizeWord } from "./metrics.js";

/** @import { Word, Alignment } from "../types.ts" */

/** @type {Record<string, string[]>} */
const CONTRACTIONS = {
  "i'm": ["i", "am"],
  "i'll": ["i", "will"],
  "i've": ["i", "have"],
  "i'd": ["i", "would"],
  "it's": ["it", "is"],
  "that's": ["that", "is"],
  "there's": ["there", "is"],
  "what's": ["what", "is"],
  "let's": ["let", "us"],
  "we're": ["we", "are"],
  "we'll": ["we", "will"],
  "we've": ["we", "have"],
  "you're": ["you", "are"],
  "you'll": ["you", "will"],
  "you've": ["you", "have"],
  "they're": ["they", "are"],
  "don't": ["do", "not"],
  "doesn't": ["does", "not"],
  "didn't": ["did", "not"],
  "can't": ["can", "not"],
  "won't": ["will", "not"],
  "isn't": ["is", "not"],
  "aren't": ["are", "not"],
  "wasn't": ["was", "not"],
  "couldn't": ["could", "not"],
  "wouldn't": ["would", "not"],
  "shouldn't": ["should", "not"],
};

const expand = (/** @type {string} */ token) => CONTRACTIONS[token] || [token];

export const tokenizeScript = (/** @type {string} */ text) =>
  String(text || "")
    .split(/\s+/)
    .map(normalizeWord)
    .filter(Boolean)
    .flatMap(expand);

/** @param {Word[]} words */
const normalizeTranscript = (words) => {
  /** @type {{ token: string, ref: Word }[]} */
  const out = [];
  for (const w of words) {
    const norm = normalizeWord(w.word);
    if (!norm) continue;
    for (const token of expand(norm)) out.push({ token, ref: w });
  }
  return out;
};

/**
 * @param {string} scriptText
 * @param {Word[]} [words]
 * @param {{ lowConfidenceBelow?: number }} [opts]
 * @returns {Alignment}
 */
export const alignScript = (scriptText, words = [], { lowConfidenceBelow = 0.6 } = {}) => {
  const expected = tokenizeScript(scriptText);
  const heard = normalizeTranscript(words);
  const n = expected.length;
  const m = heard.length;

  const cost = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) cost[i][0] = i;
  for (let j = 1; j <= m; j++) cost[0][j] = j;
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) {
      const sub = cost[i - 1][j - 1] + (expected[i - 1] === heard[j - 1].token ? 0 : 1);
      const del = cost[i - 1][j] + 1;
      const ins = cost[i][j - 1] + 1;
      cost[i][j] = Math.min(sub, del, ins);
    }

  const substitutions = [];
  const deletions = [];
  const insertions = [];
  let matches = 0;
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const canSub = i > 0 && j > 0;
    const subCost = canSub ? cost[i - 1][j - 1] + (expected[i - 1] === heard[j - 1].token ? 0 : 1) : Infinity;
    const delCost = i > 0 ? cost[i - 1][j] + 1 : Infinity;
    const insCost = j > 0 ? cost[i][j - 1] + 1 : Infinity;
    if (canSub && subCost <= delCost && subCost <= insCost) {
      const w = heard[j - 1].ref;
      if (expected[i - 1] === heard[j - 1].token) matches += 1;
      else
        substitutions.push({
          expected: expected[i - 1],
          heard: heard[j - 1].token,
          start: w.start,
          end: w.end,
          confidence: w.confidence ?? null,
        });
      i -= 1;
      j -= 1;
    } else if (delCost <= insCost) {
      deletions.push({ expected: expected[i - 1], afterIndex: j - 1 });
      i -= 1;
    } else {
      const w = heard[j - 1].ref;
      insertions.push({ heard: heard[j - 1].token, start: w.start, end: w.end });
      j -= 1;
    }
  }
  substitutions.reverse();
  deletions.reverse();
  insertions.reverse();

  const flagged = new Set(substitutions.map((s) => `${s.start}-${s.end}`));
  const lowConfidence = words
    .filter(
      (w) =>
        typeof w.confidence === "number" &&
        w.confidence < lowConfidenceBelow &&
        !flagged.has(`${w.start}-${w.end}`),
    )
    .map((w) => ({ word: w.word, start: w.start, end: w.end, confidence: /** @type {number} */ (w.confidence) }));

  return {
    accuracy: n ? +(matches / n).toFixed(3) : 0,
    expectedCount: n,
    matches,
    substitutions,
    deletions,
    insertions,
    lowConfidence,
  };
};
