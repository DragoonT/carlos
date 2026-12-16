/**
 * Reading a transcript: its indexed text and finding where words are said.
 */

import { asTranscript, wordToken } from "./shared.js";

/**
 * The transcript's words as text, each prefixed with its word index.
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @returns {string}
 */
export const transcriptText = (transcript) => {
  const source = asTranscript(transcript, "transcriptText");
  return source.words.map((word, index) => `${index}:${word.text}`).join(" ");
};

/** @param {string} text @returns {boolean} */
const endsSentence = (text) => /[.!?]["')\]]?$/.test(text.trim());

/** @param {unknown} raw @returns {string[]} */
const queryTokens = (raw) => {
  if (typeof raw === "string") {
    return raw.split(/\s+/).map(wordToken).filter(Boolean);
  }
  if (Array.isArray(raw)) {
    return raw.flatMap((item) => (typeof item === "string" ? item.split(/\s+/) : [])).map(wordToken).filter(Boolean);
  }
  throw new Error("findMoments: words must be a string or an array of strings");
};

/**
 * Find where a word or phrase is said in the transcript. Each match carries
 * its start/end milliseconds (the transcript's seconds × 1000), word indexes,
 * matched text and the sentence around it.
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @param {string | string[]} words
 * @returns {Array<{ startMs: number, endMs: number, atMs: number, ms: number, startIndex: number, endIndex: number, text: string, sentence: string }>}
 */
export const findMoments = (transcript, words) => {
  const source = asTranscript(transcript, "findMoments");
  const query = queryTokens(words);
  if (!query.length) throw new Error("findMoments: words must not be empty");
  const tokens = source.words.map((word) => wordToken(word.text));
  /** @type {Array<{ startMs: number, endMs: number, atMs: number, ms: number, startIndex: number, endIndex: number, text: string, sentence: string }>} */
  const matches = [];
  for (let start = 0; start <= tokens.length - query.length; start += 1) {
    let hit = true;
    for (let offset = 0; offset < query.length; offset += 1) {
      if (tokens[start + offset] !== query[offset]) {
        hit = false;
        break;
      }
    }
    if (!hit) continue;
    const endIndex = start + query.length - 1;
    let sentenceStart = start;
    while (sentenceStart > 0 && !endsSentence(source.words[sentenceStart - 1].text)) sentenceStart -= 1;
    let sentenceEnd = endIndex;
    while (sentenceEnd < source.words.length - 1 && !endsSentence(source.words[sentenceEnd].text)) sentenceEnd += 1;
    const startMs = Math.round(source.words[start].start * 1000);
    const endMs = Math.round(source.words[endIndex].end * 1000);
    matches.push({
      startMs,
      endMs,
      atMs: startMs,
      ms: startMs,
      startIndex: start,
      endIndex,
      text: source.words.slice(start, endIndex + 1).map((word) => word.text).join(" "),
      sentence: source.words.slice(sentenceStart, sentenceEnd + 1).map((word) => word.text).join(" "),
    });
    start = endIndex;
  }
  return matches;
};
