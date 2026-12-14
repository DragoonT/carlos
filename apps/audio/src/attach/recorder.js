/**
 * @file Recording from the microphone: getUserMedia, a MediaRecorder, and the level a metre
 * draws. The microphone permission is asked by the system; a page without one answers an error
 * the sheet shows.
 */

/**
 * @param {{
 *   onLevel: (level: number) => void,
 *   onStop: (blob: Blob, duration: number) => void,
 *   onError: (reason: string) => void,
 * }} handlers
 */
export const createRecorder = ({ onLevel, onStop, onError }) => {
  /** @type {MediaStream | null} */
  let stream = null;
  /** @type {MediaRecorder | null} */
  let recorder = null;
  /** @type {AudioContext | null} */
  let context = null;
  let frame = 0;
  let started = 0;
  /** @type {Blob[]} */
  let chunks = [];

  const meter = () => {
    if (context === null) return;
    const analyser = context.createAnalyser();
    analyser.fftSize = 1024;
    const data = new Uint8Array(analyser.fftSize);
    if (stream !== null) {
      const source = context.createMediaStreamSource(stream);
      source.connect(analyser);
    }
    const read = () => {
      analyser.getByteTimeDomainData(data);
      let peak = 0;
      for (const value of data) peak = Math.max(peak, Math.abs(value - 128) / 128);
      onLevel(Math.min(1, peak * 2.4));
      frame = requestAnimationFrame(read);
    };
    frame = requestAnimationFrame(read);
  };

  return {
    /** @returns {Promise<boolean>} */
    async start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (caught) {
        onError(caught instanceof Error ? caught.message : String(caught));
        return false;
      }
      chunks = [];
      const options = typeof MediaRecorder.isTypeSupported === "function" && MediaRecorder.isTypeSupported("audio/webm") ? { mimeType: "audio/webm" } : {};
      recorder = new MediaRecorder(stream, options);
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = () => {
        const type = recorder?.mimeType ?? "audio/webm";
        const blob = new Blob(chunks, { type });
        onStop(blob, Date.now() - started);
      };
      recorder.start();
      started = Date.now();
      context = new AudioContext();
      meter();
      return true;
    },

    stop() {
      if (frame !== 0) cancelAnimationFrame(frame);
      frame = 0;
      onLevel(0);
      if (recorder !== null && recorder.state !== "inactive") recorder.stop();
      if (stream !== null) for (const track of stream.getTracks()) track.stop();
      stream = null;
      if (context !== null) void context.close();
      context = null;
    },

    get recording() {
      return recorder !== null && recorder.state === "recording";
    },
  };
};
