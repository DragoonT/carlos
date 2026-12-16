// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import {
  addText,
  cutRange,
  cutWords,
  duckUnderVoice,
  findFillers,
  findMoments,
  findPauses,
  moveClip,
  reframe,
  removeFillers,
  setVolume,
  splitAt,
  tightenPauses,
  transcriptText,
  trimClip,
  wordsToRanges,
} from "../lib/edits/index.js";
import { captionsClipForMediaClip } from "../lib/captions-build.js";
import { sampleKeyframes } from "../animations/keyframes.js";

const FORMAT = "studio/0.1";

const transcript = {
  words: [
    ["Welcome", 0.4, 0.8], ["to", 0.85, 1.0], ["the", 1.05, 1.2], ["demo.", 1.25, 1.8],
    ["Now", 2.1, 2.4], ["we", 2.45, 2.55], ["start", 2.6, 3.0], ["here.", 3.05, 3.5],
    ["Here", 3.8, 4.1], ["is", 4.15, 4.3], ["the", 4.35, 4.5], ["result.", 4.55, 5.1],
    ["It", 5.4, 5.6], ["works", 5.65, 6.05], ["well.", 6.1, 6.6], ["Everything", 6.9, 7.4],
    ["is", 7.45, 7.6], ["done.", 7.9, 8.4], ["and", 8.7, 8.9], ["checked.", 8.95, 9.5],
    ["That", 9.7, 9.85], ["all.", 9.9, 10.1], ["Um,", 11.0, 11.3], ["so", 11.3, 11.6],
    ["we", 11.9, 12.1], ["write", 12.15, 12.6], ["HTML.", 12.65, 13.1], ["With", 13.4, 13.7],
    ["careful", 13.75, 14.2], ["markup", 14.25, 14.7], ["the", 14.75, 14.9], ["page", 14.95, 15.3],
    ["reads", 15.35, 15.7], ["cleanly.", 15.75, 16.3], ["Each", 16.6, 16.9], ["section", 16.95, 17.4],
    ["stays", 17.45, 17.8], ["simple.", 17.85, 18.3], ["So", 18.6, 18.75], ["markup.", 18.8, 19.3],
    ["Then", 20.1, 20.5], ["CSS", 20.55, 20.95], ["styles", 21.0, 21.4], ["the", 21.45, 21.55],
    ["layout.", 21.6, 22.2], ["Every", 22.5, 22.9], ["block", 22.95, 23.25], ["aligns.", 23.3, 23.7],
    ["Uh,", 24.0, 24.4], ["the", 24.7, 24.85], ["grid", 24.9, 25.3], ["keeps", 25.35, 25.75],
    ["things", 25.8, 26.15], ["tidy.", 26.2, 26.6], ["Ask", 26.9, 27.1], ["for", 27.15, 27.3],
    ["a", 27.35, 27.45], ["change", 27.5, 27.9], ["and", 27.95, 28.1], ["see", 28.15, 28.35],
    ["it", 28.4, 28.5], ["flow.", 28.55, 29.1], ["Hmm,", 29.4, 29.8], ["smooth", 30.1, 30.5],
    ["motion", 30.55, 30.95], ["feels", 31.0, 31.35], ["natural.", 31.4, 32.0], ["The", 32.3, 32.45],
    ["page", 32.5, 32.8], ["stays", 32.85, 33.2], ["responsive.", 33.25, 34.0], ["Every", 34.3, 34.6],
    ["spacing", 34.65, 35.15], ["value", 35.2, 35.55], ["fits", 35.6, 35.85], ["the", 35.9, 36.0],
    ["screen.", 36.05, 36.6], ["Nothing", 36.9, 37.3], ["jumps", 37.35, 37.75], ["or", 37.8, 37.9],
    ["overflows.", 37.95, 38.5], ["The", 38.8, 38.95], ["layout", 39.0, 39.35], ["holds.", 39.4, 39.8],
    ["That's", 41.0, 41.4], ["the", 41.45, 41.55], ["whole", 41.6, 41.9], ["episode,", 41.95, 42.4],
    ["done", 42.45, 42.8], ["in", 42.85, 42.95], ["under", 43.0, 43.3], ["a", 43.35, 43.4],
    ["minute.", 43.45, 43.95], ["Thanks", 44.25, 44.65], ["for", 44.7, 44.8], ["watching.", 44.85, 45.4],
    ["See", 45.7, 45.85], ["you", 45.9, 46.05], ["next", 46.1, 46.35], ["time.", 46.4, 46.9],
  ].map(([text, start, end]) => ({ text: String(text), start: Number(start), end: Number(end) })),
};

const BEATS = [
  ["hook", 0, 4000],
  ["result-a", 4000, 11000],
  ["html", 11000, 19000],
  ["css", 19000, 41000],
  ["result-b", 41000, 48000],
];

const fixture = () => {
  const source = "file:///media/episode.mp4";
  const screen = BEATS.map(([id, start, end]) => ({
    id,
    type: "video",
    name: "screen",
    src: source,
    start,
    duration: end - start,
    in: start,
    out: end,
  }));
  const captions = captionsClipForMediaClip(
    { type: "video", start: 0, duration: 48000, in: 0 },
    transcript,
    { sourceHash: "abc123" },
  );
  captions.id = "captions";
  const music = {
    id: "music",
    type: "audio",
    name: "music",
    src: "file:///media/music.mp3",
    start: 0,
    duration: 48000,
    in: 0,
    out: 48000,
    gain: 1,
  };
  return {
    format: FORMAT,
    meta: { width: 1080, height: 1920, fps: 30, duration: 48000, background: "#0a0a0a" },
    layers: [...screen, captions, music],
  };
};

const snapshot = (value) => JSON.stringify(value);
const audioTotal = (timeline) => timeline.layers
  .filter((/** @type {any} */ layer) => layer.type === "audio")
  .reduce((sum, /** @type {any} */ layer) => sum + (layer.out - layer.in), 0);
const screenTotal = (timeline) => timeline.layers
  .filter((/** @type {any} */ layer) => layer.type === "video")
  .reduce((sum, /** @type {any} */ layer) => sum + layer.duration, 0);
const captionWords = (timeline) => timeline.layers
  .filter((/** @type {any} */ layer) => layer.type === "captions")
  .flatMap((/** @type {any} */ layer) => layer.pages.flatMap((/** @type {any} */ page) => page.words));
const near = (actual, expected, tolerance = 1e-6) => Math.abs(actual - expected) <= tolerance;

const umIndex = transcript.words.findIndex((word) => word.text === "Um,");
const soIndex = transcript.words.findIndex((word) => word.text === "so");


{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = cutRange(timeline, { startMs: 11000, endMs: 11600 });
  eq("cutRange: before", String(result.summary.before), "48000");
  eq("cutRange: removed", String(result.summary.removedMs), "600");
  eq("cutRange: after", String(result.summary.after), "47400");
  eq("cutRange: meta duration follows", String(result.timeline.meta.duration), "47400");
  eq("cutRange: music shortens by the same cut", String(audioTotal(result.timeline)), "47400");
  eq("cutRange: screen shortens by the same cut", String(screenTotal(result.timeline)), "47400");
  const html = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === "html");
  eq("cutRange: trimmed clip starts at the cut", String(html.start), "11000");
  eq("cutRange: trimmed clip duration", String(html.duration), "7400");
  eq("cutRange: video in-point advances", String(html.in), "11600");
  eq("cutRange: input untouched", snapshot(timeline), beforeJson);
  const words = captionWords(result.timeline).map((/** @type {any} */ word) => word.text);
  ok("cutRange: captions lose the cut words", !words.includes("Um,") && !words.includes("so"));

  const small = {
    format: FORMAT,
    meta: { width: 1080, height: 1920, fps: 30, duration: 5000 },
    layers: [
      { id: "a", type: "video", start: 0, duration: 2000, in: 1000, out: 3000, src: "file:///a.mp4" },
      { id: "b", type: "video", start: 2000, duration: 3000, in: 3000, out: 6000, src: "file:///a.mp4" },
      { id: "m", type: "audio", start: 0, duration: 5000, in: 0, out: 5000, src: "file:///m.mp3" },
      { id: "c", type: "text", start: 2500, duration: 500, text: "bye" },
    ],
  };
  const cut = cutRange(small, { startMs: 1000, endMs: 3000 });
  const left = cut.timeline.layers.find((/** @type {any} */ layer) => layer.id === "a");
  const right = cut.timeline.layers.find((/** @type {any} */ layer) => layer.id === "b");
  eq("cutRange: left trimmed out point", JSON.stringify([left.in, left.out, left.duration]), JSON.stringify([1000, 2000, 1000]));
  eq("cutRange: later clip ripples left and advances in", JSON.stringify([right.start, right.in, right.duration]), JSON.stringify([1000, 4000, 2000]));
  const musicParts = cut.timeline.layers.filter((/** @type {any} */ layer) => layer.type === "audio");
  eqn("cutRange: spanning music splits", musicParts.length, 2);
  eq("cutRange: spanning music keep source offsets", JSON.stringify(musicParts.map((/** @type {any} */ l) => [l.start, l.in, l.out])), JSON.stringify([[0, 0, 1000], [1000, 3000, 5000]]));
  ok("cutRange: clip inside the cut is gone", !cut.timeline.layers.some((/** @type {any} */ layer) => layer.id === "c"));
  eq("cutRange: meta duration", String(cut.timeline.meta.duration), "3000");
  eq("cutRange: summary", JSON.stringify(cut.summary), JSON.stringify({ removedMs: 2000, before: 5000, after: 3000 }));
}

{
  const clip = { type: "video", start: 1000, duration: 20000, in: 2000, out: 22000 };
  const mini = { words: [
    { text: "one", start: 2.1, end: 2.3 },
    { text: "two", start: 2.4, end: 2.6 },
    { text: "three", start: 3.0, end: 3.2 },
  ] };
  const ranges = wordsToRanges(mini, clip, { from: 0, to: 1 });
  eq("wordsToRanges: maps source seconds through start and in", JSON.stringify(ranges), JSON.stringify([{ startMs: 1100, endMs: 1600 }]));
  const later = wordsToRanges(mini, clip, { from: 2, to: 2 });
  eq("wordsToRanges: single word", JSON.stringify(later), JSON.stringify([{ startMs: 2000, endMs: 2200 }]));
  throws("wordsToRanges: refuses bad indexes", () => wordsToRanges(mini, clip, { from: -1, to: 2 }), "between 0");
  throws("wordsToRanges: refuses reversed indexes", () => wordsToRanges(mini, clip, { from: 2, to: 1 }), "from must not be after to");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = cutWords(timeline, { clipId: "html", transcript, from: umIndex, to: soIndex });
  eq("cutWords: removedMs", String(result.summary.removedMs), "600");
  eq("cutWords: length", String(result.timeline.meta.duration), "47400");
  eq("cutWords: summary names the words", JSON.stringify(result.summary.words), JSON.stringify(["Um,", "so"]));
  eq("cutWords: music shortened", String(audioTotal(result.timeline)), "47400");
  const words = captionWords(result.timeline).map((/** @type {any} */ word) => word.text);
  ok("cutWords: captions drop the cut words", !words.includes("Um,") && !words.includes("so"));
  ok("cutWords: captions keep other words", words.includes("HTML.") && words.includes("write"));
  eq("cutWords: input untouched", snapshot(timeline), beforeJson);
  throws("cutWords: unknown clip", () => cutWords(timeline, { clipId: "nope", transcript, from: 0, to: 0 }), "no clip");
  const farClip = { ...timeline, layers: [{ id: "far", type: "video", start: 0, duration: 1000, in: 100000, src: "file:///a.mp4" }] };
  throws("cutWords: empty selection", () => cutWords(farClip, { clipId: "far", transcript, from: 0, to: 0 }), "no transcript words");
}

{
  const en = findFillers(transcript, { language: "en" });
  eq("findFillers: English fillers", JSON.stringify(en.map((i) => transcript.words[i].text)), JSON.stringify(["Um,", "Uh,", "Hmm,"]));
  eq("findFillers: Portuguese fillers", JSON.stringify(findFillers({ words: ["hã", "tipo", "é", "sobre", "né", "ahn"].map((text, i) => ({ text, start: i, end: i + 0.5 })) }, { language: "pt-BR" })), JSON.stringify([0, 1, 2, 4, 5]));
  eq("findFillers: you know phrase", JSON.stringify(findFillers({ words: ["You", "know", "this"].map((text, i) => ({ text, start: i, end: i + 0.5 })) }, { language: "en" })), JSON.stringify([0, 1]));
  throws("findFillers: unsupported language", () => findFillers(transcript, { language: "fr" }), "not supported");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = removeFillers(timeline, { clipId: "html", transcript, language: "en" });
  eq("removeFillers: removedMs", String(result.summary.removedMs), "1100");
  eq("removeFillers: length", String(result.timeline.meta.duration), "46900");
  eq("removeFillers: music shortened by the same cuts", String(audioTotal(result.timeline)), "46900");
  eq("removeFillers: screen shortened by the same cuts", String(screenTotal(result.timeline)), "46900");
  eq("removeFillers: summary words", JSON.stringify(result.summary.removed), JSON.stringify(["Um,", "Uh,", "Hmm,"]));
  const words = captionWords(result.timeline).map((/** @type {any} */ word) => word.text);
  ok("removeFillers: captions have no fillers", !words.includes("Um,") && !words.includes("Uh,") && !words.includes("Hmm,"));
  ok("removeFillers: captions keep the words around them", words.includes("so") && words.includes("HTML.") && words.includes("holds."));
  eq("removeFillers: input untouched", snapshot(timeline), beforeJson);

  const none = removeFillers(fixture(), { clipId: "html", transcript: { words: [{ text: "Hello", start: 0, end: 0.5 }] }, language: "en" });
  eq("removeFillers: no fillers is a no-op", String(none.summary.removedMs), "0");
}

{
  const pauses = findPauses(transcript, { longerThanMs: 500 });
  eqn("findPauses: three long pauses", pauses.length, 3);
  eq("findPauses: gap lengths", JSON.stringify(pauses.map((p) => p.gapMs)), JSON.stringify([900, 800, 1200]));
  eq("findPauses: first pause around 10 s", String(pauses[0].atMs), "10100");
  eq("findPauses: words around the first pause", JSON.stringify([pauses[0].before, pauses[0].after]), JSON.stringify(["all.", "Um,"]));
  eq("findPauses: no short gaps", JSON.stringify(findPauses(transcript, { longerThanMs: 1300 })), "[]");
  throws("findPauses: bad threshold", () => findPauses(transcript, { longerThanMs: -1 }), "zero or more");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = tightenPauses(timeline, { clipId: "css", transcript, longerThanMs: 500, keepMs: 200 });
  eq("tightenPauses: removedMs", String(result.summary.removedMs), "2300");
  eq("tightenPauses: length", String(result.timeline.meta.duration), "45700");
  eq("tightenPauses: music shortened by the same cuts", String(audioTotal(result.timeline)), "45700");
  eq("tightenPauses: summary lists each pause", JSON.stringify(result.summary.pauses.map((p) => [p.beforeMs, p.afterMs])), JSON.stringify([[900, 200], [800, 200], [1200, 200]]));
  eq("tightenPauses: summary names the words around each", JSON.stringify(result.summary.pauses.map((p) => [p.before, p.after])), JSON.stringify([["all.", "Um,"], ["markup.", "Then"], ["holds.", "That's"]]));
  ok("tightenPauses: summary has timeline positions", result.summary.pauses.every((p) => typeof p.at === "number"));
  eq("tightenPauses: captions keep all words", String(captionWords(result.timeline).length), String(transcript.words.length));
  eq("tightenPauses: input untouched", snapshot(timeline), beforeJson);
  throws("tightenPauses: keep longer than the threshold", () => tightenPauses(timeline, { clipId: "css", transcript, longerThanMs: 500, keepMs: 700 }), "must not be longer");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = duckUnderVoice(timeline, { musicClipId: "music", voiceClipId: "css", transcript, db: -12, rampMs: 150 });
  const music = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === "music");
  const channel = music.keyframes.find((/** @type {any} */ entry) => entry.prop === "volume");
  ok("duckUnderVoice: writes a volume keyframe channel", channel !== undefined && channel.channel.length >= 3);
  ok("duckUnderVoice: keyframe times are sorted and inside the clip", channel.channel.every((/** @type {any} */ point, /** @type {number} */ i, /** @type {any[]} */ all) => point.t >= 0 && point.t <= 48000 && (i === 0 || point.t >= all[i - 1].t)));
  const ducked = 10 ** (-12 / 20);
  const during = sampleKeyframes(music, 20300).volume;
  const between = sampleKeyframes(music, 40500).volume;
  ok("duckUnderVoice: lower during speech", near(during, ducked, 1e-5));
  ok("duckUnderVoice: back up between speech", near(between, 1, 1e-5));
  ok("duckUnderVoice: words closer than 400 ms merge into four spans", Array.isArray(result.summary.spans) && result.summary.spans.length === 4);
  eq("duckUnderVoice: length stays", String(result.timeline.meta.duration), "48000");
  eq("duckUnderVoice: input untouched", snapshot(timeline), beforeJson);
  throws("duckUnderVoice: unknown music", () => duckUnderVoice(timeline, { musicClipId: "nope", voiceClipId: "css", transcript, db: -12 }), "no clip");
  throws("duckUnderVoice: bad db", () => duckUnderVoice(timeline, { musicClipId: "music", voiceClipId: "css", transcript, db: NaN }), "db");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = setVolume(timeline, { clipId: "music", db: -6 });
  const music = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === "music");
  ok("setVolume: audio gain follows decibels", near(music.gain, 10 ** (-6 / 20), 1e-6));
  ok("setVolume: volume channel is constant", near(sampleKeyframes(music, 0).volume, 10 ** (-6 / 20), 1e-6) && near(sampleKeyframes(music, 1000).volume, 10 ** (-6 / 20), 1e-6));
  eq("setVolume: input untouched", snapshot(timeline), beforeJson);
  throws("setVolume: unknown clip", () => setVolume(timeline, { clipId: "nope", db: -6 }), "no clip");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = splitAt(timeline, { atMs: 11500 });
  eq("splitAt: length stays", String(result.timeline.meta.duration), "48000");
  const html = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === "html");
  const right = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === result.summary.clips.find((/** @type {any} */ c) => c.clipId === "html").newClipId);
  eq("splitAt: left half duration", String(html.duration), "500");
  eq("splitAt: right half starts at the cut", String(right.start), "11500");
  eq("splitAt: right half duration", String(right.duration), "7500");
  eq("splitAt: right half in-point advances", String(right.in), "11500");
  eq("splitAt: music still adds up", String(audioTotal(result.timeline)), "48000");
  eq("splitAt: input untouched", snapshot(timeline), beforeJson);
  throws("splitAt: nothing crosses", () => splitAt(fixture(), { atMs: 0 }), "no clip crosses");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = trimClip(timeline, { clipId: "css", startMs: 24000, endMs: 40000 });
  const css = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === "css");
  eq("trimClip: start moves", String(css.start), "24000");
  eq("trimClip: duration follows", String(css.duration), "16000");
  eq("trimClip: in-point moves with start", String(css.in), "24000");
  eq("trimClip: out-point moves with end", String(css.out), "40000");
  eq("trimClip: input untouched", snapshot(timeline), beforeJson);
  throws("trimClip: end before start", () => trimClip(fixture(), { clipId: "css", startMs: 30000, endMs: 25000 }), "greater than startMs");
  throws("trimClip: outside the clip", () => trimClip(fixture(), { clipId: "css", startMs: 1000 }), "within the clip");
  throws("trimClip: no boundary", () => trimClip(fixture(), { clipId: "css" }), "give startMs");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = moveClip(timeline, { clipId: "result-b", toMs: 43000 });
  const moved = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === "result-b");
  eq("moveClip: moves in time", String(moved.start), "43000");
  eq("moveClip: summary from and to", JSON.stringify([result.summary.fromMs, result.summary.toMs]), JSON.stringify([41000, 43000]));
  eq("moveClip: input untouched", snapshot(timeline), beforeJson);
  throws("moveClip: unknown clip", () => moveClip(timeline, { clipId: "nope", toMs: 0 }), "no clip");
  throws("moveClip: target layer is not a group", () => moveClip(timeline, { clipId: "hook", toMs: 0, layerId: "css" }), "not a group");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const result = addText(timeline, { text: "Hello", atMs: 12000, lengthMs: 3000 });
  const added = result.timeline.layers.find((/** @type {any} */ layer) => layer.id === result.summary.clipId);
  ok("addText: adds a text layer", added !== undefined && added.type === "text");
  eq("addText: text and timing", JSON.stringify([added.text, added.start, added.duration]), JSON.stringify(["Hello", 12000, 3000]));
  eq("addText: length unchanged inside the episode", String(result.timeline.meta.duration), "48000");
  eq("addText: input untouched", snapshot(timeline), beforeJson);
  throws("addText: empty text", () => addText(timeline, { text: "  ", atMs: 0, lengthMs: 1000 }), "non-empty");
  throws("addText: zero length", () => addText(timeline, { text: "Hi", atMs: 0, lengthMs: 0 }), "greater than zero");
}

{
  const timeline = fixture();
  const beforeJson = snapshot(timeline);
  const square = reframe(timeline, { format: "1:1" });
  eq("reframe: 1:1 size", JSON.stringify([square.timeline.meta.width, square.timeline.meta.height]), JSON.stringify([1080, 1080]));
  const wide = reframe(timeline, { format: "16:9" });
  eq("reframe: 16:9 size", JSON.stringify([wide.timeline.meta.width, wide.timeline.meta.height]), JSON.stringify([1920, 1080]));
  const tall = reframe(timeline, { format: "9:16" });
  eq("reframe: 9:16 size", JSON.stringify([tall.timeline.meta.width, tall.timeline.meta.height]), JSON.stringify([1080, 1920]));
  eq("reframe: input untouched", snapshot(timeline), beforeJson);
  throws("reframe: unknown format", () => reframe(timeline, { format: "4:3" }), "unknown format");
}

{
  const text = transcriptText(transcript);
  ok("transcriptText: includes word indexes and text", text.includes("0:Welcome") && text.includes(`${umIndex}:Um,`));
  throws("transcriptText: bad transcript", () => transcriptText({ words: [{ text: 3 }] }), "transcript.words[0]");
  const matches = findMoments(transcript, "CSS styles");
  eqn("findMoments: finds one phrase", matches.length, 1);
  eq("findMoments: start milliseconds", String(matches[0].startMs), "20550");
  eq("findMoments: end milliseconds", String(matches[0].endMs), "21400");
  ok("findMoments: carries the sentence", matches[0].sentence.includes("CSS styles the layout."));
  eq("findMoments: array query", String(findMoments(transcript, ["HTML"])[0].startMs), "12650");
  eq("findMoments: no match", JSON.stringify(findMoments(transcript, "kubernetes")), "[]");
  throws("findMoments: empty query", () => findMoments(transcript, "  "), "must not be empty");
}

done();
