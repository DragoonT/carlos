/**
 * Offline beat detection (studio/0.1). Pure, node- and browser-safe: operates on decoded PCM
 * (a mono `Float32Array` + `sampleRate`), so the DSP unit-tests in node; the browser/worker side
 * decodes the audio mixdown (`render/audio.js`) to PCM and calls `detectBeats`.
 *
 * Pipeline: short-time energy → half-wave-rectified flux (onset envelope) → autocorrelation tempo
 * estimate (parabolic-interpolated peak) → best beat phase by pulse-train cross-correlation. Output
 * is a scene-level `beatGrid { bpm, beats:[ms] }`: an AUTHORING AID (snap cuts/keyframes to beats);
 * the renderer ignores it (see SPEC §8e).
 */

/** Average N channel arrays into a single mono Float32Array. @param {Float32Array[]} channels */
export const downmix = (channels) => {
  if (!channels?.length) return new Float32Array(0);
  if (channels.length === 1) return channels[0];
  const n = channels[0].length;
  const out = new Float32Array(n);
  for (const ch of channels)
    for (let i = 0; i < n; i++) out[i] += ch[i] / channels.length;
  return out;
};

/**
 * Onset-strength envelope: per-frame RMS energy, half-wave-rectified first difference.
 * @param {Float32Array} samples @param {number} sampleRate
 * @param {{hop?:number, win?:number}} [opts]
 * @returns {{ env: Float32Array, frameRate: number }}
 */
export const onsetEnvelope = (samples, sampleRate, { hop = 256, win = 1024 } = {}) => {
  const n = samples.length;
  const frames = Math.max(0, Math.floor(n / hop));
  const energy = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    const end = f * hop;
    const start = Math.max(0, end - win);
    let sum = 0;
    for (let i = start; i < end; i++) { const v = samples[i]; sum += v * v; }
    const cnt = end - start;
    energy[f] = cnt ? Math.sqrt(sum / cnt) : 0;
  }
  const env = new Float32Array(frames);
  for (let f = 1; f < frames; f++) {
    const d = energy[f] - energy[f - 1];
    env[f] = d > 0 ? d : 0;
  }
  return { env, frameRate: sampleRate / hop };
};

/**
 * Estimate tempo (BPM) from an onset envelope via autocorrelation over the lag range implied by
 * [minBpm, maxBpm], refining the peak lag with parabolic interpolation.
 * @param {Float32Array} env @param {number} frameRate
 * @param {{minBpm?:number, maxBpm?:number}} [opts]
 * @returns {number|null}
 */
export const estimateTempo = (env, frameRate, { minBpm = 60, maxBpm = 200 } = {}) => {
  const n = env.length;
  const minLag = Math.floor((frameRate * 60) / maxBpm);
  const maxLag = Math.ceil((frameRate * 60) / minBpm);
  if (n < maxLag + 2 || minLag < 1) return null;

  let mean = 0;
  for (let i = 0; i < n; i++) mean += env[i];
  mean /= n;
  const e = new Float32Array(n);
  for (let i = 0; i < n; i++) e[i] = env[i] - mean;

  const ac = new Float32Array(maxLag + 2);
  let bestLag = minLag, best = -Infinity;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let s = 0;
    for (let i = lag; i < n; i++) s += e[i] * e[i - lag];
    ac[lag] = s;
    if (s > best) { best = s; bestLag = lag; }
  }

  let lag = bestLag;
  if (bestLag > minLag && bestLag < maxLag) {
    const y0 = ac[bestLag - 1], y1 = ac[bestLag], y2 = ac[bestLag + 1];
    const denom = y0 - 2 * y1 + y2;
    if (denom !== 0) lag = bestLag + (0.5 * (y0 - y2)) / denom;
  }
  return (60 * frameRate) / lag;
};

/**
 * Place beat times (ms) by picking the phase offset whose pulse train best aligns with the
 * onset envelope, then stepping by the beat period across the duration.
 * @param {Float32Array} env @param {number} frameRate @param {number} bpm @param {number} durationSec
 * @returns {number[]}
 */
export const estimateBeats = (env, frameRate, bpm, durationSec) => {
  const period = (frameRate * 60) / bpm;
  const n = env.length;
  if (!(period > 0) || !n) return [];
  const steps = Math.max(1, Math.round(period));
  let bestPhase = 0, best = -Infinity;
  for (let p = 0; p < steps; p++) {
    let s = 0;
    for (let b = p; b < n; b += period) s += env[Math.round(b)] || 0;
    if (s > best) { best = s; bestPhase = p; }
  }
  const beats = [];
  const total = durationSec != null ? durationSec : n / frameRate;
  for (let b = bestPhase; b / frameRate <= total + 1e-6; b += period)
    beats.push(Math.round((b / frameRate) * 1000));
  return beats;
};

/**
 * Detect tempo + beat grid from decoded PCM.
 * @param {{ samples?: Float32Array, sampleRate?: number, duration?: number }} [input]
 *   `duration` is ms; defaults to the PCM length.
 * @returns {{ bpm: number|null, beats: number[] }}
 */
export const detectBeats = ({ samples, sampleRate, duration } = {}) => {
  if (!samples?.length || !sampleRate) return { bpm: null, beats: [] };
  const { env, frameRate } = onsetEnvelope(samples, sampleRate);
  const bpm = estimateTempo(env, frameRate);
  if (!bpm) return { bpm: null, beats: [] };
  const durationSec = duration != null ? duration / 1000 : samples.length / sampleRate;
  const beats = estimateBeats(env, frameRate, bpm, durationSec);
  return { bpm: Math.round(bpm * 10) / 10, beats };
};
