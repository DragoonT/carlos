const MIME_CANDIDATES = [
  { mime: "audio/webm;codecs=opus", ext: "webm" },
  { mime: "audio/mp4", ext: "m4a" },
  { mime: "audio/webm", ext: "webm" },
];

export const pickAudioMime = () => {
  if (typeof MediaRecorder === "undefined") return null;
  for (const c of MIME_CANDIDATES)
    if (MediaRecorder.isTypeSupported(c.mime)) return c;
  return { mime: "", ext: "webm" };
};

export const createAudioRecorder = async () => {
  const picked = pickAudioMime();
  if (!picked) throw new Error("Recording is not supported in this browser.");
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true },
  });
  /** @type {Blob[]} */
  const chunks = [];
  const recorder = new MediaRecorder(stream, picked.mime ? { mimeType: picked.mime } : undefined);
  recorder.ondataavailable = (e) => {
    if (e.data?.size) chunks.push(e.data);
  };
  const stopped = new Promise((resolve) => {
    recorder.onstop = resolve;
  });
  recorder.start(250);
  const release = () => stream.getTracks().forEach((t) => t.stop());
  return {
    stream,
    ext: picked.ext,
    async stop() {
      recorder.stop();
      await stopped;
      release();
      return new Blob(chunks, { type: picked.mime || chunks[0]?.type || "audio/webm" });
    },
    cancel() {
      try {
        recorder.stop();
      } catch {}
      release();
    },
  };
};
