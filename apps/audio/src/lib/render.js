/**
 * @file The render: the cuts applied, the gain and the chain (a high-pass at 80 Hz, a gentle
 * noise gate and the gain), through an OfflineAudioContext, and the result encoded as a WAV.
 * Node-safe in the sense that it reaches the browser only when it is called; the plan and the
 * WAV header are the format's pure functions.
 */

import { effectiveDuration, encodeWav, renderPlan } from "@carlos/studio/format/audio.js";

/** @import { Audio, PlanSegment } from "@carlos/studio/format/audio.js" */

/** The rate a render uses when the project names none. */
export const DEFAULT_SAMPLE_RATE = 48000;

/**
 * A gentle gate: samples below the strength's threshold fall, with a short attack and a longer
 * release so speech is not chopped.
 * @param {Float32Array} samples
 * @param {number} strength
 * @returns {Float32Array}
 */
export const noiseGate = (samples, strength) => {
  const amount = Math.min(1, Math.max(0, strength));
  if (amount <= 0) return samples;
  const threshold = 0.0015 + amount * 0.03;
  const attack = 0.005;
  const release = 0.08;
  const out = new Float32Array(samples.length);
  let envelope = 0;
  for (let index = 0; index < samples.length; index += 1) {
    const target = Math.abs(samples[index]) > threshold ? 1 : 0;
    const step = target > envelope ? attack : release;
    envelope += Math.min(step, Math.abs(target - envelope));
    out[index] = samples[index] * envelope;
  }
  return out;
};

/**
 * Decode each source once, at the render's rate.
 * @param {Map<string, Blob>} sources
 * @param {number} sampleRate
 * @returns {Promise<Map<string, AudioBuffer>>}
 */
const decodeAll = async (sources, sampleRate) => {
  const Context = globalThis.OfflineAudioContext;
  const decoder = new Context(1, 1, sampleRate);
  /** @type {Map<string, AudioBuffer>} */
  const buffers = new Map();
  for (const [src, blob] of sources) {
    try {
      buffers.set(src, await decoder.decodeAudioData(await blob.arrayBuffer()));
    } catch {
      // A source the page cannot decode contributes no sound.
    }
  }
  return buffers;
};

/**
 * Render a project to WAV.
 * @param {Audio} project
 * @param {{ sources: Map<string, Blob>, sampleRate?: number }} options
 * @returns {Promise<{ bytes: Uint8Array, duration: number, sampleRate: number }>}
 */
export const renderToWav = async (project, { sources, sampleRate = project.sampleRate ?? DEFAULT_SAMPLE_RATE }) => {
  const rate = Math.max(8000, Math.round(sampleRate));
  const plan = renderPlan(project.clips, project.cuts);
  const total = plan.reduce((sum, segment) => sum + segment.duration, 0);
  const seconds = Math.max(0.001, total / 1000);
  const Context = globalThis.OfflineAudioContext;
  const buffers = await decodeAll(sources, rate);
  const context = new Context(1, Math.max(1, Math.ceil(seconds * rate)), rate);
  const high = context.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = 80;
  high.Q.value = 0.7;
  high.connect(context.destination);
  /** @type {AudioBufferSourceNode[]} */
  const playing = [];
  for (const segment of plan) {
    const buffer = buffers.get(segment.src);
    if (buffer === undefined) continue;
    const gain = context.createGain();
    const clip = project.clips.find((entry) => entry.id === segment.clipId);
    gain.gain.value = clip?.gain ?? 1;
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(high);
    source.start(segment.outputStart / 1000, segment.sourceStart / 1000, segment.duration / 1000);
    playing.push(source);
  }
  const rendered = await context.startRendering();
  const samples = rendered.getChannelData(0);
  const gated = project.noise.on ? noiseGate(samples, project.noise.strength) : samples;
  return { bytes: encodeWav(gated, rate), duration: effectiveDuration(project.duration, project.cuts), sampleRate: rate };
};

/**
 * The plan a caller shows or schedules, for a project.
 * @param {Audio} project
 * @returns {PlanSegment[]}
 */
export const planOf = (project) => renderPlan(project.clips, project.cuts);
