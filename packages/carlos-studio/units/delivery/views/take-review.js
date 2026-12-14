import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { takeAnalyzed } from "../signals.js";
import { readTakeAudio } from "../lib/store.js";
import delivery from "../controllers/delivery.js";

/** @import { Prop, Take, Word } from "../types.ts" */

const fmtClock = (/** @type {number} */ s) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
};

const wordKey = (/** @type {Word} */ w) => `${w.start}-${w.end}`;

/**
 * Paint a take's stored peaks on a canvas, scaled to the canvas height.
 * @param {HTMLCanvasElement} canvas
 * @param {number[]} peaks
 */
const drawPeaks = (canvas, peaks) => {
  const context = canvas.getContext("2d");
  if (!context || !peaks.length) return;
  const ratio = typeof devicePixelRatio === "number" ? devicePixelRatio : 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width));
  const height = Math.max(1, Math.round(rect.height));
  if (canvas.width !== width * ratio || canvas.height !== height * ratio) {
    canvas.width = width * ratio;
    canvas.height = height * ratio;
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = getComputedStyle(canvas).getPropertyValue("--color-primary").trim() || "#888";
  const bar = width / peaks.length;
  peaks.forEach((peak, index) => {
    const h = Math.max(2, peak * height);
    context.fillRect(index * bar, (height - h) / 2, Math.max(1, bar - 1), h);
  });
};

export default defineComponent({
  tag: "delivery-take-review",
  props: {
    id: "",
    _audioUrl: /** @type {Prop<string>} */ (T.object({ attribute: false, defaultValue: "" })),
    _onAnalyzed: /** @type {Prop<(payload: { id: string }) => void>} */ (T.object({ reactive: false })),
    uri: "",
    take: /** @type {Prop<Take | null>} */ (T.object({ attribute: false, defaultValue: null })),
    busy: false,
    critiquing: false,
    tone: T.string({ defaultValue: "coach", sync: "local" }),
    error: "",
    playing: false,
  },

  connected() {
    this._onAnalyzed = async ({ id }) => {
      if (id === this.take?.id) this.take = await delivery.getTake(id);
    };
    this.$own(takeAnalyzed.on(this._onAnalyzed));
    return this._load();
  },

  firstUpdated() {
    const canvas = this.querySelector("canvas");
    if (canvas && this.take?.peaks?.length) drawPeaks(/** @type {HTMLCanvasElement} */ (canvas), this.take.peaks);
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("id")) return this._load();
    const canvas = this.querySelector("canvas");
    if (canvas && this.take?.peaks?.length) drawPeaks(/** @type {HTMLCanvasElement} */ (canvas), this.take.peaks);
  },

  async _load() {
    this.take = this.id ? await delivery.getTake(this.id) : null;
    await this.loadAudio();
  },

  disconnected() {
    if (this._audioUrl) URL.revokeObjectURL(this._audioUrl);
  },

  async loadAudio() {
    const take = this.take;
    if (!take?.audioPath || this._audioUrl) return;
    try {
      const blob = await readTakeAudio(take);
      if (blob) {
        this._audioUrl = URL.createObjectURL(blob);
        this.$requestUpdate();
      }
    } catch {}
  },

  audioEl() {
    return this.querySelector("audio");
  },

  /** @param {number} t */
  seek(t) {
    const audio = this.audioEl();
    if (!audio || !Number.isFinite(t)) return;
    audio.currentTime = Math.max(t - 0.15, 0);
    audio.play();
  },

  async critique() {
    const take = this.take;
    if (!take) return;
    this.critiquing = true;
    this.error = "";
    try {
      await delivery.critique(take.id, this.tone);
      this.take = await delivery.getTake(take.id);
    } catch (err) {
      this.error = err instanceof Error ? err.message : String(err);
    }
    this.critiquing = false;
  },

  async reanalyze() {
    const take = this.take;
    if (!take) return;
    this.busy = true;
    this.error = "";
    try {
      this.take = await delivery.analyze(take.id);
    } catch (err) {
      this.error = err instanceof Error ? err.message : String(err);
    }
    this.busy = false;
  },

  highlights() {
    const take = this.take;
    const fillers = new Set();
    for (const f of take?.metrics?.fillers || [])
      for (const w of take?.words || []) if (w.start >= f.start && w.end <= f.end) fillers.add(wordKey(w));
    const subs = new Map((take?.alignment?.substitutions || []).map((s) => [`${s.start}-${s.end}`, s]));
    const lowConf = new Set((take?.alignment?.lowConfidence || []).map(wordKey));
    return { fillers, subs, lowConf };
  },

  renderMetrics() {
    const m = this.take?.metrics;
    if (!m) return null;
    const a = this.take?.alignment;
    const cards = [
      { label: "pace", value: `${Math.round(m.wpm)} wpm`, hint: "words per minute over the whole take" },
      { label: "speaking pace", value: `${Math.round(m.articulationWpm)} wpm`, hint: "pace while actually talking, pauses removed" },
      { label: "fillers", value: `${m.fillerCount}`, hint: m.fillers.map((f) => f.word).join(", ") || "none heard" },
      { label: "pauses", value: `${m.pauses.length}`, hint: `longest ${m.longestPause.toFixed(1)}s · ${m.pauseTimePct}% of the take` },
      ...(a ? [{ label: "script accuracy", value: `${Math.round(a.accuracy * 100)}%`, hint: `${a.substitutions.length} changed · ${a.deletions.length} skipped · ${a.insertions.length} added` }] : []),
    ];
    return html`
      <div class="dl-metrics">
        ${cards.map(
          (c) => html`
            <div class="dl-metric" data-metric=${c.label}>
              <span class="dl-metric-label">${c.label}</span>
              <span class="dl-metric-value">${c.value}</span>
              <span class="dl-metric-hint" title=${c.hint}>${c.hint}</span>
            </div>
          `,
        )}
      </div>
    `;
  },

  renderTranscript() {
    const take = this.take;
    if (!take?.words?.length)
      return take?.status === "recorded"
        ? html`<p class="dl-quiet">Not analyzed yet.</p>`
        : html`<p class="dl-quiet">Nothing heard in this take.</p>`;
    const { fillers, subs, lowConf } = this.highlights();
    return html`
      <div class="dl-words">
        ${take.words.map((w) => {
          const key = wordKey(w);
          const sub = subs.get(key);
          const cls = sub ? "sub" : fillers.has(key) ? "filler" : lowConf.has(key) ? "low" : "";
          const title = sub
            ? `script says "${sub.expected}" · heard "${sub.heard}"`
            : `${w.start.toFixed(1)}s${typeof w.confidence === "number" ? ` · ${(w.confidence * 100).toFixed(0)}%` : ""}`;
          return html`<button type="button" class="dl-word ${cls}" title=${title} @click=${() => this.seek(w.start)}>${w.word}</button>`;
        })}
      </div>
    `;
  },

  renderScriptDiff() {
    const a = this.take?.alignment;
    if (!a || (!a.substitutions.length && !a.deletions.length)) return null;
    return html`
      <div class="dl-diff">
        <h3 class="dl-label">Script check</h3>
        ${a.substitutions.map(
          (s) => html`
            <button type="button" class="dl-diff-row" @click=${() => this.seek(s.start)}>
              <lc-icon name="rotate-ccw" size="13"></lc-icon>
              <span class="dl-muted">script says</span>
              <span>${s.expected}</span>
              <span class="dl-muted">· heard</span>
              <span class="dl-amber">${s.heard}</span>
              <span class="dl-muted">at ${fmtClock(s.start)}</span>
            </button>
          `,
        )}
        ${a.deletions.length ? html`<div class="dl-muted">Skipped: ${a.deletions.map((d) => d.expected).join(", ")}</div>` : null}
      </div>
    `;
  },

  renderFeedback() {
    const take = this.take;
    if (!take?.metrics) return null;
    const f = take.feedback;
    return html`
      <lc-card icon="sparkles" heading="Feedback" padding="md">
        <lc-button slot="actions" size="xs" primary icon="sparkles" ?disabled=${this.critiquing} @click=${() => this.critique()}>
          ${this.critiquing ? "Working…" : f ? "Again" : "Get feedback"}
        </lc-button>
        <div class="dl-stack">
          <p class="dl-quiet">A model-written critique is not available in carlOS yet. The feedback below is the measured delivery.</p>
          ${!f
            ? html`<p class="dl-quiet">Get feedback for the numbers and what they say about this take.</p>`
            : html`
                <div class="dl-row">
                  ${typeof f.score === "number" ? html`<span class="dl-score">${f.score}</span>` : null}
                  <p class="dl-feedback-text">${f.headline}</p>
                </div>
                ${f.strengths?.length
                  ? html`<ul class="dl-list good">${f.strengths.map((s) => html`<li>${s}</li>`)}</ul>`
                  : null}
                ${f.improvements?.length
                  ? html`<ul class="dl-list">${f.improvements.map((s) => html`<li>${s}</li>`)}</ul>`
                  : null}
              `}
        </div>
      </lc-card>
    `;
  },

  render() {
    const take = this.take;
    if (!take) return html`<div class="dl-place"><p class="dl-quiet">Take not found.</p></div>`;
    return html`
      <div class="dl-place">
        <div class="dl-scroll">
          <header class="dl-review-head">
            <div>
              <h1 class="dl-h1">${take.drillTitle || take.drillId}</h1>
              <p class="dl-quiet">${new Date(take.createdAt).toLocaleString()} · ${fmtClock(take.durationSec)} · ${take.source}</p>
            </div>
            <button type="button" class="dl-action ghost" ?disabled=${this.busy} @click=${() => this.reanalyze()}>
              ${this.busy ? "Analyzing…" : "Analyze again"}
            </button>
          </header>

          <section class="dl-hero">
            <div class="dl-wave-wrap">
              <canvas class="dl-wave-canvas"></canvas>
            </div>
            ${this._audioUrl ? html`<audio controls src=${this._audioUrl} class="dl-audio"></audio>` : html`<p class="dl-quiet">No sound was kept for this take.</p>`}
            ${delivery.note ? html`<p class="dl-note" role="status">${delivery.note}</p>` : null}
            ${this.error ? html`<p class="dl-error" role="alert">${this.error}</p>` : null}
            ${this.renderMetrics()}
          </section>

          ${this.renderFeedback()}

          <section class="dl-panel">
            <h2 class="dl-label">Transcript</h2>
            ${this.renderTranscript()}
            <p class="dl-quiet">Click a word to hear it. Red marks fillers, amber marks words that differ from the script, dotted marks unclear words.</p>
            ${this.renderScriptDiff()}
          </section>
        </div>
      </div>
    `;
  },
});
