const EN_FILLERS = [
  ["you", "know"],
  ["i", "mean"],
  ["kind", "of"],
  ["sort", "of"],
  ["um"],
  ["uh"],
  ["erm"],
  ["hmm"],
  ["like"],
  ["actually"],
  ["basically"],
  ["literally"],
];

const PT_FILLERS = [
  ["é", "que"],
  ["né"],
  ["tipo"],
  ["então"],
  ["assim"],
  ["sabe"],
  ["enfim"],
  ["ãh"],
  ["hã"],
];

const FILLER_PHRASES = [...EN_FILLERS, ...PT_FILLERS].sort((a, b) => b.length - a.length);

/** @import { Word, Metrics } from "../types.ts" */

export const normalizeWord = (/** @type {unknown} */ raw) =>
  String(raw || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}']+/gu, "");

/** @param {Word[]} words */
const findFillers = (words) => {
  const norm = words.map((w) => normalizeWord(w.word));
  const fillers = [];
  let i = 0;
  while (i < norm.length) {
    const phrase = FILLER_PHRASES.find(
      (p) => p.every((token, k) => norm[i + k] === token),
    );
    if (phrase) {
      fillers.push({
        word: phrase.join(" "),
        start: words[i].start,
        end: words[i + phrase.length - 1].end,
        index: i,
      });
      i += phrase.length;
    } else i += 1;
  }
  return fillers;
};

/**
 * @param {Word[]} [words]
 * @param {number} [durationSec]
 * @param {{ pauseGapSec?: number }} [opts]
 * @returns {Metrics}
 */
export const computeMetrics = (words = [], durationSec = 0, { pauseGapSec = 0.5 } = {}) => {
  const count = words.length;
  const duration = Number.isFinite(durationSec) && durationSec > 0 ? durationSec : 0;
  if (!count || !duration)
    return {
      wordCount: count,
      wpm: 0,
      articulationWpm: 0,
      fillerCount: 0,
      fillerRate: 0,
      fillers: [],
      pauses: [],
      longestPause: 0,
      pauseTimePct: 0,
      leadingSilence: 0,
      trailingSilence: 0,
    };

  const pauses = [];
  for (let i = 0; i < count - 1; i++) {
    const gap = words[i + 1].start - words[i].end;
    if (gap > pauseGapSec)
      pauses.push({ start: words[i].end, end: words[i + 1].start, dur: +gap.toFixed(3) });
  }
  const pauseTime = pauses.reduce((a, p) => a + p.dur, 0);
  const longestPause = pauses.reduce((a, p) => Math.max(a, p.dur), 0);

  const fillers = findFillers(words);
  const speakingTime = Math.max(duration - pauseTime, 0.001);

  return {
    wordCount: count,
    wpm: +((count / duration) * 60).toFixed(1),
    articulationWpm: +((count / speakingTime) * 60).toFixed(1),
    fillerCount: fillers.length,
    fillerRate: +((fillers.length / count) * 100).toFixed(1),
    fillers,
    pauses,
    longestPause: +longestPause.toFixed(3),
    pauseTimePct: +((pauseTime / duration) * 100).toFixed(1),
    leadingSilence: +Math.max(words[0].start, 0).toFixed(3),
    trailingSilence: +Math.max(duration - words[count - 1].end, 0).toFixed(3),
  };
};

/**
 * How many opening words make the hook: the words before the first pause,
 * at most `max`.
 * @param {Word[]} [words]
 * @param {{ pauses?: Array<{ start: number }> } | null} [metrics]
 * @param {number} [max]
 */
export const hookWordCount = (words = [], metrics = null, max = 12) => {
  const pause = metrics?.pauses?.[0]?.start;
  const before = typeof pause === "number" ? words.filter((w) => w.end <= pause).length : words.length;
  return Math.min(before || words.length, max);
};
