/**
 * @file The demo the app opens before carlOS serves `Music/Projects`: one take whose sound is
 * synthesised in the page with Web Audio (no downloaded file, nothing whose licence is unknown),
 * and the words timed to it. The same sound is the stand-in picker's library item.
 */

import { encodeWav } from "@carlos/studio/format/audio.js";
import { sourceOf } from "./lib/audio.js";

/** @import { Audio, Word } from "@carlos/studio/format/audio.js" */

/** The sound's length in ms. */
export const DEMO_DURATION = 3300;
const SAMPLE_RATE = 22050;

/** The demo take's words, timed to the tones the synthesis plays. @type {Word[]} */
export const demoTranscript = [
  { text: "Um,", start: 0, end: 180 },
  { text: "this", start: 230, end: 430 },
  { text: "is", start: 470, end: 600 },
  { text: "a", start: 640, end: 730 },
  { text: "demo", start: 770, end: 1050 },
  { text: "take", start: 1090, end: 1320 },
  { text: "uh,", start: 1400, end: 1560 },
  { text: "cut", start: 1600, end: 1850 },
  { text: "the", start: 1890, end: 2030 },
  { text: "filler", start: 2070, end: 2340 },
  { text: "words", start: 2380, end: 2650 },
  { text: "and", start: 2690, end: 2820 },
  { text: "listen", start: 2860, end: 3200 },
];

/** The demo project's source. */
export const demoSource = () => sourceOf("demo", "recording.wav");

/** The demo project, at `Music/Projects/demo`. @returns {Audio} */
export const demoProject = () => ({
  slug: "demo",
  name: "Demo take",
  duration: DEMO_DURATION,
  sampleRate: SAMPLE_RATE,
  clips: [{ id: "clip-1", src: demoSource(), start: 0, duration: DEMO_DURATION, trimStart: 0, gain: 1 }],
  cuts: [],
  noise: { on: false, strength: 0.5 },
  created: Date.parse("2026-12-14T09:00:00.000Z"),
  updated: Date.parse("2026-12-14T09:00:00.000Z"),
});

/**
 * A quiet noise floor and one tone per word, rendered offline.
 * @returns {Promise<Blob>}
 */
const synth = async () => {
  const Context = globalThis.OfflineAudioContext;
  const frames = Math.ceil((DEMO_DURATION / 1000) * SAMPLE_RATE);
  if (Context === undefined) {
    const samples = fallbackSamples(frames, SAMPLE_RATE);
    return new Blob([/** @type {ArrayBuffer} */ (encodeWav(samples, SAMPLE_RATE).buffer)], { type: "audio/wav" });
  }
  const context = new Context(1, frames, SAMPLE_RATE);
  const noise = context.createBuffer(1, frames, SAMPLE_RATE);
  const data = noise.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) data[index] = (Math.sin(index * 12.9898) * 43758.5453 % 1) * 0.006;
  const floor = context.createBufferSource();
  floor.buffer = noise;
  const floorGain = context.createGain();
  floorGain.gain.value = 0.5;
  floor.connect(floorGain);
  floorGain.connect(context.destination);
  floor.start(0);
  demoTranscript.forEach((word, index) => {
    const start = word.start / 1000;
    const end = word.end / 1000;
    const oscillator = context.createOscillator();
    oscillator.type = index % 3 === 0 ? "triangle" : "sine";
    oscillator.frequency.value = 165 + index * 9;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
    gain.gain.setValueAtTime(0.18, Math.max(start + 0.02, end - 0.04));
    gain.gain.linearRampToValueAtTime(0, end);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(end + 0.01);
  });
  const rendered = await context.startRendering();
  return new Blob([/** @type {ArrayBuffer} */ (encodeWav(rendered.getChannelData(0), SAMPLE_RATE).buffer)], { type: "audio/wav" });
};

/** A deterministic synth for a page without OfflineAudioContext. @param {number} frames @param {number} rate */
const fallbackSamples = (frames, rate) => {
  const samples = new Float32Array(frames);
  for (let index = 0; index < frames; index += 1) {
    const ms = (index / rate) * 1000;
    const word = demoTranscript.find((entry) => ms >= entry.start && ms < entry.end);
    const tone = word === undefined ? 0 : Math.sin((2 * Math.PI * (165 + demoTranscript.indexOf(word) * 9) * index) / rate) * 0.18;
    samples[index] = tone + Math.sin(index * 12.9898) * 0.004;
  }
  return samples;
};

/** @type {Promise<{ audio: Audio, source: Blob, words: Word[], item: Record<string, unknown> }> | null} */
let seed = null;

/**
 * The demo, built once: the project, its sound and its words, and the library item the stand-in
 * picker answers with.
 * @returns {Promise<{ audio: Audio, source: Blob, words: Word[], item: Record<string, unknown> }>}
 */
export const demoSeed = () => {
  seed ??= (async () => {
    const source = await synth();
    const url = typeof URL !== "undefined" && typeof URL.createObjectURL === "function" ? URL.createObjectURL(source) : "";
    return {
      audio: demoProject(),
      source,
      words: demoTranscript,
      item: { hash: "demo-audio-0000000000000", kind: "audio", mime: "audio/wav", name: "demo-take.wav", title: "Demo take", duration: DEMO_DURATION, url },
    };
  })();
  return seed;
};

export default { audio: [demoProject()] };
