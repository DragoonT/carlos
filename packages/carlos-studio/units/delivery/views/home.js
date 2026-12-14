/**
 * The practice home: today's drill, the last take with its waveform, transcript
 * and feedback, the recent takes, and the drills with how each one has gone.
 */
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { dialogs } from "../../../host/index.js";
import { open } from "../../../uri.js";
import delivery from "../controllers/delivery.js";
import { drillStatus } from "../drills/index.js";
import { metricsOnlyFeedback } from "../lib/critique.js";
import { hookWordCount } from "../lib/metrics.js";
import { readTakeAudio } from "../lib/store.js";

/** @import { Prop, Take, Script, Drill } from "../types.ts" */

/** @param {string} iso */
const whenOf = (iso) => {
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return "";
  const time = at.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return at.toDateString() === new Date().toDateString() ? `Today ${time}` : `${at.toLocaleDateString()} ${time}`;
};

/** @param {number} sec */
const secondsOf = (sec) => (sec ? `${Number(sec).toFixed(1)} seconds` : "");

/** @param {Take} take */
const feedbackText = (take) => {
  const feedback = take.feedback || (take.metrics ? metricsOnlyFeedback(/** @type {import("../types.ts").AnalyzedTake} */ (take)) : null);
  if (!feedback) return "";
  return [feedback.offline ? "" : feedback.headline, ...(feedback.strengths || []), ...(feedback.improvements || [])].filter(Boolean).join(" ");
};

export default defineComponent({
  tag: "delivery-home",
  style: true,
  props: {
    uri: "",
    takes: /** @type {Prop<Take[]>} */ (T.array({ defaultValue: [], sync: "delivery" })),
    scripts: /** @type {Prop<Script[]>} */ (T.array({ defaultValue: [], sync: "delivery" })),
    playing: false,
    _audio: /** @type {Prop<HTMLAudioElement | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _audioFor: T.string({ reactive: false, defaultValue: "" }),
  },

  disconnected() {
    this._stopAudio();
  },

  _stopAudio() {
    const audio = this._audio;
    if (!audio) return;
    audio.pause();
    URL.revokeObjectURL(audio.src);
    this._audio = null;
    this._audioFor = "";
    this.playing = false;
  },

  /** @param {Take} take */
  async _togglePlay(take) {
    if (this._audio && this._audioFor === take.id) {
      if (this.playing) this._audio.pause();
      else await this._audio.play();
      return;
    }
    this._stopAudio();
    const blob = await readTakeAudio(take).catch(() => null);
    if (!blob) {
      dialogs.message("The recording for this take is missing.", { kind: "warning" });
      return;
    }
    const audio = new Audio(URL.createObjectURL(blob));
    audio.addEventListener("play", () => {
      this.playing = true;
    });
    audio.addEventListener("pause", () => {
      this.playing = false;
    });
    audio.addEventListener("ended", () => {
      this.playing = false;
    });
    this._audio = audio;
    this._audioFor = take.id;
    await audio.play();
  },

  /** @returns {Drill[]} */
  _drills() {
    return delivery.drills();
  },

  /** @param {Take} take */
  _transcript(take) {
    const words = take.words || [];
    if (!words.length)
      return html`<p class="dl-transcript">${take.transcript || html`<span class="dl-dim">${take.status === "recorded" ? "Not transcribed yet." : "Nothing heard in this take."}</span>`}</p>`;
    const hook = hookWordCount(words, take.metrics);
    const fillers = new Set();
    for (const filler of take.metrics?.fillers || [])
      for (let k = 0; k < filler.word.split(" ").length; k++) fillers.add(filler.index + k);
    const plain = (/** @type {number} */ i) => (fillers.has(i) ? html`<s class="dl-filler">${words[i].word}</s>` : words[i].word);
    const spoken = [
      ...(hook ? [html`<mark class="dl-hook">${words.slice(0, hook).map((_, i) => html`${i ? " " : ""}${plain(i)}`)}</mark>`] : []),
      ...words.slice(hook).map((_, k) => plain(hook + k)),
    ];
    return html`<p class="dl-transcript">${spoken.map((word, i) => html`${i ? " " : ""}${word}`)}</p>`;
  },

  /** @param {Take | undefined} take */
  _renderLast(take) {
    const today = new Date().toDateString();
    const todayCount = this.takes.filter((row) => new Date(row.createdAt).toDateString() === today).length;
    const m = take?.metrics;
    return html`
      <lc-card class="dl-last" icon="audio-lines" heading="Last take" padding="md">
        ${todayCount ? html`<span slot="actions" class="dl-dim">${todayCount === 1 ? "1 take today" : `${todayCount} takes today`}</span>` : ""}
        ${take
          ? html`
            <div class="dl-last-body">
              <div class="dl-poster">
                <lc-icon name="mic" size="40"></lc-icon>
                <lc-button class="dl-play" iconOnly icon=${this.playing && this._audioFor === take.id ? "pause" : "play"}
                  title=${this.playing ? "Pause" : "Play the take"} ?disabled=${!take.audioPath}
                  @click=${() => this._togglePlay(take)}></lc-button>
              </div>
              <div class="dl-last-info">
                <div class="dl-last-head">
                  <button type="button" class="dl-title" title="Open the take" @click=${() => open(`delivery://take/${take.id}`)}>${take.drillTitle || take.drillId}</button>
                  <span class="dl-dim">${[whenOf(take.createdAt), secondsOf(take.durationSec)].filter(Boolean).join(", ")}</span>
                </div>
                ${take.peaks?.length
                  ? html`<div class="dl-wave" role="img" aria-label="Waveform">${take.peaks.map((p) => html`<i style="--peak: ${Math.max(0.06, p)}"></i>`)}</div>`
                  : ""}
                <div class="dl-stats">
                  <lc-stat size="sm" title="Pace" value=${m ? String(Math.round(m.wpm)) : "–"} desc="wpm"></lc-stat>
                  <lc-stat size="sm" title="Fillers" value=${m ? String(m.fillerCount) : "–"} variant=${m && !m.fillerCount ? "success" : "default"}></lc-stat>
                  <lc-stat size="sm" title="Pauses" value=${m ? String(m.pauses.length) : "–"}></lc-stat>
                </div>
              </div>
            </div>`
          : html`
            <lc-empty-state size="sm" icon="mic" title="No takes yet" description="Pick a drill, record yourself saying it, and the take lands here.">
              <lc-button size="sm" primary @click=${() => delivery.currentDrillUri().then((uri) => open(uri))}>Record a take</lc-button>
            </lc-empty-state>`}
      </lc-card>
    `;
  },

  /** @param {Take} take */
  _renderFeedback(take) {
    const text = feedbackText(take);
    return html`
      <lc-card class="dl-feedback-card" icon="file-text" heading="Transcript and feedback" padding="md">
        <div class="dl-tf">
          ${this._transcript(take)}
          <div class="dl-feedback">
            <div class="dl-feedback-head">
              <span class="dl-label">Feedback</span>
            </div>
            <p class="dl-feedback-text">${text || "Analyze the take to get feedback on it."}</p>
            <div class="dl-actions">
              <lc-button size="sm" @click=${() => open(`delivery://drill/${take.drillId}`)}>Take again</lc-button>
              <lc-button size="sm" @click=${() => open(`delivery://take/${take.id}`)}>Open the review</lc-button>
            </div>
          </div>
        </div>
      </lc-card>
    `;
  },

  _renderToday() {
    const drill = delivery.todayDrill();
    if (!drill) return null;
    return html`
      <lc-card class="dl-today" icon="flame" heading="Today's drill" padding="md">
        <div class="dl-today-body">
          <button type="button" class="dl-title" @click=${() => open(`delivery://drill/${drill.id}`)}>${drill.title}</button>
          <p class="dl-feedback-text">${drill.description}</p>
        </div>
        <lc-button slot="actions" size="sm" primary @click=${() => open(`delivery://drill/${drill.id}`)}>Practise</lc-button>
      </lc-card>
    `;
  },

  _renderRecent() {
    const rows = this.takes.slice(0, 4);
    if (rows.length === 0) return null;
    return html`
      <lc-card class="dl-recent" icon="history" heading="Recent takes" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${() => open("delivery://progress")}>Progress</lc-button>
        ${rows.map((take) => {
          const m = take.metrics;
          return html`
            <lc-list-row flat wrap label=${take.drillTitle || take.drillId}
              hint=${[whenOf(take.createdAt), m ? `${Math.round(m.wpm)} wpm` : "not analyzed"].join(" · ")}
              @select=${() => open(`delivery://take/${take.id}`)}>
              <span slot="trailing" class="dl-dim">${m ? `${m.fillerCount} fillers` : "—"}</span>
            </lc-list-row>`;
        })}
      </lc-card>
    `;
  },

  _renderDrills() {
    const drills = this._drills();
    return html`
      <lc-card class="dl-drills" icon="list-checks" heading="Drills" padding="none">
        <lc-button slot="actions" size="xs" ghost icon="plus" @click=${() => open("delivery://script/new")}>New script</lc-button>
        ${drills.map((drill) => {
          const status = drillStatus(drill, this.takes);
          const takes = status.count ? ` ${status.count === 1 ? "1 take" : `${status.count} takes`}.` : "";
          return html`
            <lc-list-row flat wrap label=${drill.title} hint=${`${drill.description}${takes}`} data-drill=${drill.id}
              @select=${() => open(`delivery://drill/${drill.id}`)}>
              <lc-badge slot="trailing" soft size="sm" variant=${status.pill.variant}>${status.pill.label}</lc-badge>
            </lc-list-row>`;
        })}
      </lc-card>
    `;
  },

  render() {
    const take = this.takes[0];
    return html`
      <div class="dl-page">
        <div class="dl-grid">
          <div class="dl-main">
            ${this._renderToday()}
            ${this._renderLast(take)}
            ${take ? this._renderFeedback(take) : ""}
            ${this._renderRecent()}
          </div>
          ${this._renderDrills()}
        </div>
      </div>
    `;
  },
});
