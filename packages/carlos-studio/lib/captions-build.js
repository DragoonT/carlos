/**
 * Build caption pages from a word-timed transcript and align them to a
 * media clip on the timeline. Transcript times are SECONDS relative to the
 * source file; caption page/word times are MS relative to the captions clip
 * (which starts where the media clip starts).
 */

import { CLIP_TYPES } from "../clips/index.js";
import { CAPTION_PRESETS } from "../clips/captions.js";

/** @import { Layer } from "../types.ts" */

/**
 * Group transcript words into caption pages.
 *
 * @param {Array<{ text: string, start: number, end: number }>} words - seconds
 * @param {{ maxWordsPerPage?: number, maxChars?: number, gapSplitMs?: number }} [opts]
 * @returns {Array<{ start: number, end: number, words: Array<{ text: string, start: number, end: number }> }>} - ms
 */
export const buildCaptionPages = (words, { maxWordsPerPage = 4, maxChars = 26, gapSplitMs = 700 } = {}) => {
  const pages = [];
  let current = null;
  for (const word of words) {
    const startMs = Math.round(word.start * 1000);
    const endMs = Math.round(Math.max(word.end, word.start + 0.12) * 1000);
    const entry = { text: word.text, start: startMs, end: endMs };
    const chars = current ? current.words.reduce((n, w) => n + w.text.length + 1, 0) : 0;
    const fresh = !current
      || current.words.length >= maxWordsPerPage
      || chars + word.text.length > maxChars
      || startMs - current.end > gapSplitMs;
    if (fresh) {
      current = { start: startMs, end: endMs, words: [entry] };
      pages.push(current);
    } else if (current) {
      current.words.push(entry);
      current.end = endMs;
    }
  }
  for (let i = 0; i < pages.length; i++) {
    const next = pages[i + 1];
    pages[i].end = next ? Math.min(next.start, pages[i].end + 350) : pages[i].end + 350;
  }
  return pages;
};

/**
 * Create a captions clip aligned to a media clip (audio or video).
 * Words outside the media clip's [in, in+duration] window are dropped.
 *
 * @param {any} mediaClip
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @param {{ preset?: string, maxWordsPerPage?: number }} [opts]
 * @returns {any | null}
 */
/**
 * Build caption pages for a window into a transcript. `inMs` is the offset
 * into the source media, `windowMs` the visible span; output page/word times
 * are ms relative to the window start.
 *
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @param {number} inMs
 * @param {number} windowMs
 * @param {{ maxWordsPerPage?: number }} [opts]
 */
export const pagesForWindow = (transcript, inMs, windowMs, { maxWordsPerPage } = {}) => {
  if (!windowMs || !transcript?.words?.length) return null;
  const visible = transcript.words
    .map((w) => ({ text: w.text, start: w.start * 1000 - inMs, end: w.end * 1000 - inMs }))
    .filter((w) => w.end > 0 && w.start < windowMs)
    .map((w) => ({ ...w, start: Math.max(0, w.start) / 1000, end: Math.min(windowMs, w.end) / 1000 }));
  if (!visible.length) return null;
  const pages = buildCaptionPages(visible, { maxWordsPerPage });
  return pages.map((p) => ({ ...p, end: Math.min(p.end, windowMs) }));
};

/**
 * Distribute word timings across [startMs, endMs] proportionally to each
 * word's character weight. Used by caption text re-tokenizing and SRT import.
 *
 * @param {string[]} texts
 * @param {number} startMs
 * @param {number} endMs
 * @returns {Array<{ text: string, start: number, end: number }>}
 */
export const wordsByCharWeight = (texts, startMs, endMs) => {
  const weights = texts.map((t) => t.length + 1);
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const span = Math.max(100, endMs - startMs);
  let cursor = startMs;
  return texts.map((text, i) => {
    const w = (weights[i] / total) * span;
    const word = { text, start: Math.round(cursor), end: Math.round(cursor + w) };
    cursor += w;
    return word;
  });
};

/**
 * @param {Layer} mediaClip
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @param {{ preset?: string, maxWordsPerPage?: number, sourceHash?: string }} [opts]
 */
export const captionsClipForMediaClip = (mediaClip, transcript, opts = {}) => {
  const { preset = "bold-karaoke", maxWordsPerPage, sourceHash } = opts;
  const timed = /** @type {{ in?: number, out?: number }} */ (mediaClip);
  const inMs = timed.in || 0;
  const windowMs = mediaClip.type === "audio"
    ? Math.max(0, (timed.out ?? 0) - inMs)
    : (mediaClip.duration || 0);
  const pages = pagesForWindow(transcript, inMs, windowMs, { maxWordsPerPage });
  if (!pages) return null;

  const defaults = CLIP_TYPES.captions.defaults();
  const style = CAPTION_PRESETS[/** @type {keyof typeof CAPTION_PRESETS} */ (preset)]?.style || {};
  return {
    ...defaults,
    ...style,
    preset,
    start: mediaClip.start || 0,
    duration: windowMs,
    pages,
    source: sourceHash ? { hash: sourceHash, inMs, windowMs } : null,
  };
};
