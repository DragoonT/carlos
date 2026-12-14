/**
 * The document's playback audio: the timeline's audio layers premixed into one
 * buffer (cached until they change) and played through one AudioContext from
 * the playhead. `playback.js` starts and stops it with the clock; the fragments
 * that change audio layers invalidate the mix.
 */
/** @import { Timeline } from "../../types.ts" */
import { mixdownAudio } from "../../render/audio.js";


/** @type {AudioContext | null} */
let _ctx = null;
/** @type {AudioBufferSourceNode | null} */
let _source = null;
/** @type {string | null} */
let _cacheKey = null;
/** @type {AudioBuffer | null} */
let _cacheBuffer = null;

const ensureCtx = () => {
  if (_ctx && _ctx.state !== "closed") return _ctx;
  _ctx = new AudioContext();
  return _ctx;
};

const stopSource = () => {
  if (!_source) return;
  try { _source.stop(); } catch {}
  try { _source.disconnect(); } catch {}
  _source = null;
};

/**
 * Pre-mix the timeline's audio segments. Cached.
 * @param {{ slug: string, timeline: Timeline, fs: any }} args
 * @returns {Promise<AudioBuffer | null>}
 */
export const prepareAudio = async ({ slug, timeline, fs }) => {
  const audioLayers = (timeline?.layers || []).filter((l) => l.type === "audio");
  if (!audioLayers.length) { _cacheKey = null; _cacheBuffer = null; return null; }
  const key = `${slug}::${JSON.stringify(audioLayers)}`;
  if (key === _cacheKey && _cacheBuffer) return _cacheBuffer;
  const buf = await mixdownAudio({ slug, timeline, fs });
  _cacheKey = key;
  _cacheBuffer = buf;
  return buf;
};

/**
 * Start playback from the given timeline-ms offset. Stops any prior source.
 * @param {number} fromMs
 */
export const startAudio = async (fromMs = 0) => {
  if (!_cacheBuffer) return;
  stopSource();
  const ctx = ensureCtx();
  if (ctx.state === "suspended") await ctx.resume();
  const offset = Math.max(0, fromMs) / 1000;
  if (offset >= _cacheBuffer.duration) return;
  _source = ctx.createBufferSource();
  _source.buffer = _cacheBuffer;
  _source.connect(ctx.destination);
  _source.start(0, offset);
};

export const stopAudio = () => stopSource();

export const invalidateAudio = () => { _cacheKey = null; _cacheBuffer = null; };