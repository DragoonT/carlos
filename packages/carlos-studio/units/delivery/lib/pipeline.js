/**
 * A take's life in the page: the recording is written beside its record, its
 * waveform and length are decoded, and once the host's transcription answers
 * its words the metrics and script alignment are computed here.
 */
import { takeAnalyzed, takeSaved } from "../signals.js";
import { computeMetrics } from "./metrics.js";
import { alignScript } from "./alignment.js";
import { getTake, saveTake, saveTakeAudio } from "./store.js";
import { durationFromBlob, peaksFromBlob } from "./waveform.js";

/** @import { Drill, Take } from "../types.ts" */

const now = () => new Date().toISOString();

export const generateTakeId = () => `take_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/**
 * Write a new take: its sound, its waveform, and a `recorded` row.
 * @param {{ blob: Blob, ext: string, drill: Drill, source?: string, durationSec?: number }} args
 * @returns {Promise<string>} the take's id
 */
export const createTake = async ({ blob, ext, drill, source = "mic", durationSec = 0 }) => {
  const id = generateTakeId();
  const [audio, peaks, decoded] = await Promise.all([
    saveTakeAudio({ blob, id, ext }),
    peaksFromBlob(blob),
    durationFromBlob(blob),
  ]);
  const stamp = now();
  await saveTake({
    id,
    drillId: drill.id,
    category: drill.category,
    drillTitle: drill.title,
    script: drill.scriptType === "read" ? drill.script : "",
    audioPath: audio.audioPath,
    audioUri: `file:///${audio.audioPath}`,
    audioHash: audio.hash,
    ext,
    durationSec: +(decoded || durationSec || 0).toFixed(2),
    language: "",
    transcript: "",
    words: [],
    peaks,
    metrics: null,
    alignment: null,
    feedback: null,
    source,
    status: "recorded",
    createdAt: stamp,
    updatedAt: stamp,
  });
  takeSaved.emit({ id, drillId: drill.id });
  return id;
};

/**
 * Store a take's transcript and measure it: words, pace, fillers, pauses and,
 * for a read drill, how the read matched the script.
 * @param {string} id
 * @param {{ text: string, words: Take["words"], language?: string | null, duration?: number }} transcript
 * @returns {Promise<Take>}
 */
export const analyzeTake = async (id, transcript) => {
  const take = await getTake(id);
  if (!take) throw new Error("Take not found");

  const words = Array.isArray(transcript.words) ? transcript.words : [];
  const duration = Number(transcript.duration) > 0 ? Number(transcript.duration) : take.durationSec || 0;
  const transcribed = {
    ...take,
    transcript: transcript.text || words.map((word) => word.word).join(" "),
    words,
    durationSec: +duration.toFixed(2),
    language: transcript.language || take.language || "",
    status: "transcribed",
    updatedAt: now(),
  };
  await saveTake(transcribed);

  const metrics = computeMetrics(words, duration);
  const alignment = take.script ? alignScript(take.script, words) : null;
  const analyzed = { ...transcribed, metrics, alignment, status: "analyzed", updatedAt: now() };
  await saveTake(analyzed);
  takeAnalyzed.emit({ id });
  return analyzed;
};
