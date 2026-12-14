/**
 * SRT/VTT serialization for captions clip pages. Page/word times are ms
 * relative to the clip; export adds the clip's timeline start so the file is
 * absolute, import returns absolute cues for the caller to re-relativize.
 */

/** @param {number} n @param {number} [w] */
const pad = (n, w = 2) => String(n).padStart(w, "0");

/** @param {number} ms @param {string} msSep */
const stamp = (ms, msSep) => {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${pad(h)}:${pad(m)}:${pad(s)}${msSep}${pad(Math.floor(ms % 1000), 3)}`;
};

/** @param {{ words?: Array<{ text: string }> }} page */
const pageText = (page) => (page.words || []).map((w) => w.text).join(" ");

/** @param {Array<{ start: number, end: number, words: Array<{ text: string }> }>} pages */
export const toSrt = (pages, clipStartMs = 0) =>
  (pages || []).map((p, i) =>
    `${i + 1}\n${stamp(clipStartMs + p.start, ",")} --> ${stamp(clipStartMs + p.end, ",")}\n${pageText(p)}`,
  ).join("\n\n") + "\n";

/** @param {Array<{ start: number, end: number, words: Array<{ text: string }> }>} pages */
export const toVtt = (pages, clipStartMs = 0) =>
  "WEBVTT\n\n" + (pages || []).map((p) =>
    `${stamp(clipStartMs + p.start, ".")} --> ${stamp(clipStartMs + p.end, ".")}\n${pageText(p)}`,
  ).join("\n\n") + "\n";

const TIME_RE = /(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/;

/** @param {string} h @param {string} m @param {string} s @param {string} ms */
const toMs = (h, m, s, ms) =>
  Number(h) * 3600000 + Number(m) * 60000 + Number(s) * 1000 + Number(String(ms).padEnd(3, "0"));

/**
 * @param {string} text
 * @returns {Array<{ startMs: number, endMs: number, text: string }>}
 */
export const parseSrt = (text) => {
  const cues = [];
  const blocks = String(text || "").replace(/\r\n/g, "\n").split(/\n{2,}/);
  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (/^\d+$/.test(lines[0])) lines.shift();
    const m = lines[0] && TIME_RE.exec(lines[0]);
    if (!m) continue;
    const body = lines.slice(1).join(" ").replace(/<[^>]+>/g, "").trim();
    if (!body) continue;
    cues.push({ startMs: toMs(m[1], m[2], m[3], m[4]), endMs: toMs(m[5], m[6], m[7], m[8]), text: body });
  }
  return cues.sort((a, b) => a.startMs - b.startMs);
};
