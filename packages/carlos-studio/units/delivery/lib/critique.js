/**
 * The measured feedback on a take: the numbers and the advice they carry. A
 * model-written critique is not part of this package, so the feedback says so
 * in a plain line; the host can add one later through WebMCP without changing
 * this module.
 */
import { feedbackReady } from "../signals.js";
import { getTake, saveTake } from "./store.js";

/** @import { AnalyzedTake, Alignment } from "../types.ts" */

/** @param {unknown} raw */
export const extractJson = (raw) => {
  const text = String(raw || "");
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
};

/** @type {Record<string, string>} */
const TONES = {
  coach: "Tone: a sharp but supportive delivery coach. Direct, specific, encouraging. Point at exact moments.",
  roast:
    "Tone: a merciless roast. Be funny and brutal about the delivery, never about the person. HARD RULE: every jab must end in one concrete fix. No free-floating insults.",
};

/** @param {unknown} n */
export const clampScore = (n) => (Number.isFinite(Number(n)) ? Math.max(0, Math.min(100, Math.round(Number(n)))) : null);

/** @param {Alignment | null | undefined} a */
const describeAlignment = (a) => {
  if (!a) return "";
  const subs = a.substitutions
    .slice(0, 12)
    .map((s) => `at ${s.start.toFixed(1)}s script says "${s.expected}" but the model heard "${s.heard}"${typeof s.confidence === "number" ? ` (confidence ${(s.confidence * 100).toFixed(0)}%)` : ""}`)
    .join("\n");
  const low = a.lowConfidence
    .slice(0, 8)
    .map((w) => `"${w.word}" at ${w.start.toFixed(1)}s recognized with only ${(w.confidence * 100).toFixed(0)}% confidence`)
    .join("\n");
  return [
    `Script accuracy: ${Math.round(a.accuracy * 100)}% (${a.substitutions.length} words changed, ${a.deletions.length} skipped, ${a.insertions.length} added).`,
    subs ? `Words that came out different from the script:\n${subs}` : "",
    a.deletions.length ? `Skipped words: ${a.deletions.map((d) => d.expected).join(", ")}` : "",
    low ? `Words the recognizer was unsure about even though they matched:\n${low}` : "",
  ]
    .filter(Boolean)
    .join("\n");
};

/**
 * The prompt a model would be given for a critique. Kept for a host that wires
 * one through WebMCP; this package never sends it.
 * @param {{ take: AnalyzedTake, tone: string, positioning?: string }} args
 */
export const buildCritiquePrompt = ({ take, tone, positioning = "" }) => {
  const m = take.metrics;
  const metricsBlock = [
    `Duration: ${take.durationSec}s. Words: ${m.wordCount}. Pace: ${m.wpm} wpm overall, ${m.articulationWpm} wpm while speaking.`,
    `Fillers: ${m.fillerCount}${m.fillers?.length ? ` (${m.fillers.map((f) => `"${f.word}" at ${f.start.toFixed(1)}s`).join(", ")})` : ""}.`,
    `Pauses over 0.5s: ${m.pauses?.length || 0}, longest ${m.longestPause}s, ${m.pauseTimePct}% of the take silent.`,
    `Lead-in silence: ${m.leadingSilence}s.`,
  ].join("\n");

  return (
    "You are reviewing a spoken practice take by a content creator training their delivery.\n" +
    `${TONES[tone] || TONES.coach}\n\n` +
    (positioning ? `About the creator:\n${positioning}\n\n` : "") +
    "The creator is not a native English speaker. When the transcript differs from the script, infer the intended word and judge whether it was likely a pronunciation issue, a misread, or just a speech recognizer quirk.\n\n" +
    `Drill: ${take.drillTitle} (${take.category}).\n` +
    (take.script ? `Script:\n${take.script}\n\n` : "") +
    `Transcript of what was said:\n${take.transcript}\n\n` +
    `Measured delivery:\n${metricsBlock}\n\n` +
    (take.alignment ? `Script comparison:\n${describeAlignment(take.alignment)}\n\n` : "") +
    "Reply with ONLY a JSON object, no prose:\n" +
    '{"score":0-100,"dimensions":{"hook":0-100,"clarity":0-100,"pace":0-100,"energy":0-100,"structure":0-100,"pronunciation":0-100},"headline":"one line verdict","strengths":["..."],"improvements":["..."],"pronunciationNotes":[],"rewrite":""}'
  );
};

const paceBand = (/** @type {number} */ wpm) => {
  if (!wpm) return null;
  if (wpm < 110) return "Pace is slow. Under 110 wpm reads as hesitant on camera. Aim for 130 to 160.";
  if (wpm > 180) return "Pace is fast. Over 180 wpm gets skipped past. Aim for 130 to 160 and let the pauses breathe.";
  return null;
};

/** @param {AnalyzedTake} take */
export const metricsOnlyFeedback = (take) => {
  const m = take.metrics;
  const a = take.alignment;
  const improvements = [];
  const strengths = [];

  const pace = paceBand(m.wpm);
  if (pace) improvements.push(pace);
  else if (m.wpm) strengths.push(`Pace sits at ${Math.round(m.wpm)} wpm, right in the conversational band.`);

  if (m.fillerCount > 0)
    improvements.push(
      `${m.fillerCount} filler${m.fillerCount > 1 ? "s" : ""} (${[...new Set((m.fillers || []).map((f) => f.word))].join(", ")}). Replace them with a full stop and silence.`,
    );
  else strengths.push("No filler words heard.");

  if (m.leadingSilence > 1) improvements.push(`${m.leadingSilence}s of silence before the first word. Start inside the first half second.`);
  if (m.longestPause > 2.5) improvements.push(`A ${m.longestPause}s pause mid-take. Long silences read as losing the thread; keep deliberate pauses under two seconds.`);

  if (a)
    if (a.accuracy >= 0.95) strengths.push(`Script accuracy ${Math.round(a.accuracy * 100)}%.`);
    else improvements.push(`Script accuracy ${Math.round(a.accuracy * 100)}%. Check the words marked amber in the transcript.`);

  return {
    offline: true,
    score: null,
    headline: "A model critique is not available in carlOS yet. These are the measured numbers.",
    strengths,
    improvements,
    pronunciationNotes: [],
    rewrite: "",
  };
};

/**
 * Store the measured critique on the take. A model critique would need a
 * provider carlOS does not give this package yet, so it says so.
 * @param {{ takeId: string, tone?: string }} args
 */
export const critiqueTake = async ({ takeId, tone = "coach" }) => {
  const take = await getTake(takeId);
  if (!take?.metrics) throw new Error("Analyze the take first.");
  const feedback = { ...metricsOnlyFeedback(/** @type {AnalyzedTake} */ (take)), tone, createdAt: new Date().toISOString() };
  await saveTake({ ...take, feedback, updatedAt: new Date().toISOString() });
  feedbackReady.emit({ id: takeId, tone });
  return { feedback, offline: true };
};
