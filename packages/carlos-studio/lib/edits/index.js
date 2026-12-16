/**
 * Video's edits as pure functions over a timeline and, where needed, a
 * transcript. Each returns `{ timeline, summary }` and never mutates its input.
 */

export { cutRange, cutWords, wordsToRanges } from "./cut.js";
export { findFillers, removeFillers } from "./fillers.js";
export { findPauses, tightenPauses } from "./pauses.js";
export { duckUnderVoice, setVolume } from "./duck.js";
export { addText, moveClip, reframe, splitAt, trimClip } from "./clips.js";
export { findMoments, transcriptText } from "./transcript.js";
