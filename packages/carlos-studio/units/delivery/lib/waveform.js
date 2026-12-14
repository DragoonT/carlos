/**
 * A take's waveform as a short list of peaks, stored on the take so the
 * practice page draws it without decoding the audio again. `peaks` is the
 * pure reduction; `peaksFromBlob` decodes a recording in the browser and hands
 * its first channel to it.
 */

export const WAVE_BUCKETS = 48;

/**
 * The loudest sample of each of `buckets` equal slices, scaled so the loudest
 * slice is 1, to three decimals. Empty for no samples or no buckets.
 * @param {ArrayLike<number>} samples
 * @param {number} [buckets]
 * @returns {number[]}
 */
export const peaks = (samples, buckets = WAVE_BUCKETS) => {
  const length = samples?.length || 0;
  const count = Math.max(0, Math.floor(buckets));
  if (!length || !count) return [];
  const raw = Array.from({ length: count }, (_, bucket) => {
    const start = Math.floor((bucket * length) / count);
    const end = Math.max(start + 1, Math.floor(((bucket + 1) * length) / count));
    let max = 0;
    for (let i = start; i < end && i < length; i++) {
      const value = Math.abs(Number(samples[i]) || 0);
      if (value > max) max = value;
    }
    return max;
  });
  const top = Math.max(...raw);
  return raw.map((value) => (top ? Math.round((value / top) * 1000) / 1000 : 0));
};

/**
 * Decode a recording and reduce it to peaks; empty when the browser cannot
 * decode it or has no audio context.
 * @param {Blob} blob
 * @param {number} [buckets]
 * @returns {Promise<number[]>}
 */
export const peaksFromBlob = async (blob, buckets = WAVE_BUCKETS) => {
  const Offline = globalThis.OfflineAudioContext;
  if (!blob || typeof Offline !== "function") return [];
  try {
    const context = new Offline(1, 1, 44100);
    const buffer = await context.decodeAudioData(await blob.arrayBuffer());
    return peaks(buffer.getChannelData(0), buckets);
  } catch {
    return [];
  }
};

/**
 * Decode a recording and answer its length in seconds; 0 when the browser
 * cannot decode it or has no audio context.
 * @param {Blob} blob
 * @returns {Promise<number>}
 */
export const durationFromBlob = async (blob) => {
  const Offline = globalThis.OfflineAudioContext;
  if (!blob || typeof Offline !== "function") return 0;
  try {
    const context = new Offline(1, 1, 44100);
    const buffer = await context.decodeAudioData(await blob.arrayBuffer());
    return Number.isFinite(buffer.duration) ? buffer.duration : 0;
  } catch {
    return 0;
  }
};
