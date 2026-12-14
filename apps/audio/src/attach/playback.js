/**
 * @file Playing a project in the page: the cuts are skipped and the playhead is reported as a
 * position in the source. The caller draws the playhead; this module only schedules sources.
 */

import { renderPlan } from "@carlos/studio/format/audio.js";

/** @import { Audio } from "@carlos/studio/format/audio.js" */

/** @typedef {{ at: number, sourceStart: number, duration: number }} Event */

/**
 * @param {(ms: number) => void} onTime
 * @param {() => void} onEnd
 */
export const createPlayer = (onTime, onEnd) => {
  /** @type {AudioContext | null} */
  let context = null;
  /** @type {AudioBufferSourceNode[]} */
  let playing = [];
  /** @type {Event[]} */
  let events = [];
  let frame = 0;
  let running = false;
  let position = 0;
  let finish = 0;

  const contextOf = () => {
    context ??= new AudioContext();
    return context;
  };

  const cancel = () => {
    running = false;
    if (frame !== 0) cancelAnimationFrame(frame);
    frame = 0;
    for (const source of playing) {
      try {
        source.stop();
      } catch {}
    }
    playing = [];
    events = [];
  };

  const tick = () => {
    if (!running || context === null) return;
    const now = context.currentTime;
    const event = events.find((entry) => now >= entry.at && now < entry.at + entry.duration / 1000) ?? events[events.length - 1];
    if (event !== undefined && now >= event.at) {
      position = event.sourceStart + Math.min(event.duration, (now - event.at) * 1000);
      onTime(position);
    }
    if (now >= finish) {
      cancel();
      position = 0;
      onEnd();
      return;
    }
    frame = requestAnimationFrame(tick);
  };

  return {
    /**
     * Play from a source position in ms.
     * @param {Audio} project
     * @param {Map<string, AudioBuffer>} buffers
     * @param {number} fromMs
     * @returns {boolean}
     */
    play(project, buffers, fromMs) {
      cancel();
      const audio = contextOf();
      const plan = renderPlan(project.clips, project.cuts);
      const start = Math.max(0, fromMs);
      const first = plan.find((segment) => start < segment.sourceStart + segment.duration);
      if (first === undefined) return false;
      let cursor = audio.currentTime + 0.04;
      let began = false;
      for (const segment of plan) {
        if (segment.sourceStart + segment.duration <= start) continue;
        const buffer = buffers.get(segment.src);
        if (buffer === undefined) continue;
        const offset = began ? 0 : Math.max(0, start - segment.sourceStart);
        const duration = segment.duration - offset;
        if (duration <= 0) continue;
        const clip = project.clips.find((entry) => entry.id === segment.clipId);
        const gain = audio.createGain();
        gain.gain.value = clip?.gain ?? 1;
        const high = audio.createBiquadFilter();
        high.type = "highpass";
        high.frequency.value = 80;
        const source = audio.createBufferSource();
        source.buffer = buffer;
        source.connect(gain);
        gain.connect(high);
        high.connect(audio.destination);
        source.start(cursor, (segment.sourceStart + offset) / 1000, duration / 1000);
        events.push({ at: cursor, sourceStart: segment.sourceStart + offset, duration });
        playing.push(source);
        cursor += duration / 1000;
        began = true;
      }
      if (playing.length === 0) return false;
      position = start;
      finish = cursor;
      running = true;
      tick();
      return true;
    },

    /** Stop and keep the position. */
    pause() {
      const was = position;
      cancel();
      return was;
    },

    /**
     * Move to a source position without playing.
     * @param {number} ms
     */
    seek(ms) {
      cancel();
      position = Math.max(0, ms);
      onTime(position);
    },

    /** Stop and forget the position. */
    stop() {
      cancel();
      position = 0;
      onTime(0);
    },

    /** Whether sound is playing. */
    get playing() {
      return running;
    },
  };
};
