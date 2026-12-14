/**
 * @file One take: the waveform with its playhead, play/pause, the transcript under it where a word
 * seeks and a selection and Delete make a cut, the filler action, the gain and noise reduction,
 * the record button, and Export and Send to Video. The sound is decoded here; the state is the
 * controller's.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { currentRoute } from "@lightstart/app/web";
import audio from "../controllers/audio.js";
import { formatTime, isFiller, peaksOf, sourceToOutput, wordIsCut } from "../lib/audio.js";
import { decodeBlob } from "../attach/decode.js";
import { drawWaveform } from "../attach/waveform.js";
import { createPlayer } from "../attach/playback.js";
import { createRecorder } from "../attach/recorder.js";

/** @import { Word } from "@carlos/studio/format/audio.js" */

class AudioPage extends View {
  /** @type {import("@lightstart/light/signals").Signal<number[]>} */
  peaks = signal(/** @type {number[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  playhead = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  playing = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  level = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  recording = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  error = signal("");

  /** @type {AudioBuffer | null} */
  _buffer = null;
  /** @type {Map<string, AudioBuffer>} */
  _buffers = new Map();
  /** @type {ReturnType<typeof createPlayer> | null} */
  _player = null;
  /** @type {ReturnType<typeof createRecorder> | null} */
  _recorder = null;
  _loaded = "";
  _opening = "";
  _drawKey = "";

  connected() {
    const onKey = (/** @type {KeyboardEvent} */ event) => {
      if (event.key !== "Delete" && event.key !== "Backspace") return;
      if (audio.selection.value.length === 0) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.closest("input, textarea, lc-input") !== null)) return;
      event.preventDefault();
      void audio.deleteSelection();
    };
    const onResize = () => {
      this._drawKey = "";
      this._draw();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    this.$own(() => document.removeEventListener("keydown", onKey));
    this.$own(() => window.removeEventListener("resize", onResize));
  }

  firstUpdated() {
    void this._sync();
  }

  updated() {
    void this._sync();
    const wave = this._waveKey();
    if (wave !== this._drawKey) {
      this._drawKey = wave;
      queueMicrotask(() => this._draw());
    }
  }

  _waveKey() {
    const current = audio.current.value;
    return JSON.stringify([current?.slug ?? "", this.peaks.value.length, current?.cuts ?? []]);
  }

  async _sync() {
    const slug = currentRoute.value?.params?.slug ?? "";
    const open = audio.current.value?.slug ?? "";
    if (slug.length > 0 && slug !== open && slug !== this._opening) {
      this._opening = slug;
      await audio.open(slug);
      this._opening = "";
    }
    const current = audio.current.value;
    if (current === null || this._loaded === current.slug + ":" + current.clips[0]?.src) return;
    this._loaded = current.slug + ":" + (current.clips[0]?.src ?? "");
    this._player?.stop();
    this.playing.value = false;
    this.playhead.value = 0;
    this._buffer = null;
    this._buffers = new Map();
    this.peaks.value = [];
    const blob = await audio.sourceBlob();
    if (blob === null) return;
    try {
      const buffer = await decodeBlob(blob);
      this._buffer = buffer;
      this._buffers = new Map([[current.clips[0]?.src ?? "", buffer]]);
      this.peaks.value = peaksOf(buffer, 360);
      this._drawKey = "";
      void this.$requestUpdate();
    } catch {
      this.error.value = t("audio.page.undecodable");
    }
  }

  _draw() {
    const canvas = this.$("canvas.aud-wave");
    const current = audio.current.value;
    if (!(canvas instanceof HTMLCanvasElement) || current === null) return;
    drawWaveform(canvas, { peaks: this.peaks.value, cuts: current.cuts, duration: current.duration });
  }

  _playerOf() {
    this._player ??= createPlayer(
      (ms) => { this.playhead.value = ms; },
      () => { this.playing.value = false; this.playhead.value = 0; },
    );
    return this._player;
  }

  async _toggle() {
    const current = audio.current.value;
    if (current === null || this._buffer === null) return;
    const player = this._playerOf();
    if (this.playing.value) {
      player.pause();
      this.playing.value = false;
      return;
    }
    this.playing.value = player.play(current, this._buffers, this.playhead.value);
  }

  /** @param {MouseEvent} event */
  _waveClick(event) {
    const current = audio.current.value;
    const canvas = event.currentTarget;
    if (current === null || !(canvas instanceof HTMLElement)) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ms = ratio * current.duration;
    this._playerOf().seek(ms);
    this.playhead.value = ms;
  }

  /** @param {MouseEvent} event @param {number} index @param {Word} word */
  _word(event, index, word) {
    audio.selectWord(index, event.shiftKey);
    const ms = Math.min(currentDuration(), word.start);
    this._playerOf().seek(ms);
    this.playhead.value = ms;
  }

  async _undo() {
    await audio.undo();
    this._drawKey = "";
  }

  async _removeFillers() {
    await audio.removeFillers();
    this._drawKey = "";
  }

  async _record() {
    if (this.recording.value) {
      this._recorder?.stop();
      return;
    }
    this.error.value = "";
    const recorder = createRecorder({
      onLevel: (level) => { this.level.value = level; },
      onStop: (blob, duration) => {
        this.recording.value = false;
        this.level.value = 0;
        void this._keepRecording(blob, duration);
      },
      onError: (reason) => { this.error.value = reason; this.recording.value = false; },
    });
    this._recorder = recorder;
    const started = await recorder.start();
    if (started) this.recording.value = true;
  }

  /** @param {Blob} blob @param {number} duration */
  async _keepRecording(blob, duration) {
    const ext = /webm/.test(blob.type) ? "webm" : "ogg";
    const kept = await audio.addRecording(blob, duration, ext);
    if (kept) {
      this._loaded = "";
      void this._sync();
    }
  }

  /** @param {CustomEvent<{ value: number }>} event */
  _gain(event) {
    void audio.setGain(event.detail.value);
  }

  /** @param {CustomEvent<{ checked: boolean }>} event */
  _noise(event) {
    void audio.setNoiseOn(event.detail.checked);
  }

  /** @param {CustomEvent<{ value: number }>} event */
  _strength(event) {
    void audio.setNoiseStrength(event.detail.value);
  }

  /** @param {Word} word @param {number} index */
  _wordClass(word, index) {
    const current = audio.current.value;
    const classes = ["aud-word"];
    if (current !== null && wordIsCut(word, current.cuts)) classes.push("cut");
    if (isFiller(word.text)) classes.push("filler");
    if (audio.selection.value.includes(index)) classes.push("selected");
    return classes.join(" ");
  }

  render() {
    const current = audio.current.value;
    if (current === null) return html`<div class="aud-place"><p class="aud-quiet">${t("audio.page.empty")}</p></div>`;
    const words = audio.transcript.value;
    const fillers = audio.fillers.value;
    const job = audio.job.value;
    const note = audio.note.value;
    const sourceDuration = current.duration;
    const duration = audio.duration.value;
    const sourcePlayhead = Math.min(sourceDuration, this.playhead.value);
    const playhead = Math.min(duration, sourceToOutput(sourcePlayhead, current.cuts));
    return html`
      <div class="aud-place detail">
        <div class="aud-scroll">
          <section class="aud-hero">
            <div class="aud-wave-wrap">
              <canvas class="aud-wave" @click=${(/** @type {MouseEvent} */ event) => this._waveClick(event)}></canvas>
              <span class="aud-playhead" style=${"left:" + String(sourceDuration > 0 ? (sourcePlayhead / sourceDuration) * 100 : 0) + "%"}></span>
            </div>
            <div class="aud-transport">
              <button type="button" class="aud-play" ?disabled=${this._buffer === null} @click=${() => void this._toggle()}>
                ${this.playing.value ? t("audio.page.pause") : t("audio.page.play")}
              </button>
              <span class="aud-time">${formatTime(playhead)} / ${formatTime(duration)}</span>
              <span class="aud-spacer"></span>
              <button type="button" class="aud-action ghost" ?disabled=${audio.undoDepth.value === 0} @click=${() => void this._undo()}>${t("audio.page.undo")}</button>
              <button type="button" class="aud-action record ${this.recording.value ? "on" : ""}" @click=${() => void this._record()}>
                ${this.recording.value ? t("audio.page.stop") : t("audio.page.record")}
              </button>
            </div>
            ${this.recording.value
              ? html`<div class="aud-level"><span class="aud-level-fill" style=${"width:" + String(Math.round(this.level.value * 100)) + "%"}></span></div>`
              : nothing}
            ${this.error.value.length > 0 ? html`<p class="aud-error" role="alert">${this.error.value}</p>` : nothing}
          </section>

          <section class="aud-transcript">
            <div class="aud-transcript-head">
              <h2 class="aud-label">${t("audio.page.transcript")}</h2>
              <span class="aud-spacer"></span>
              ${job !== null && (job.state === "queued" || job.state === "running")
                ? html`<span class="aud-progress">${t("audio.page.transcribing", { pct: job.pct })}</span>`
                : nothing}
              ${fillers.length > 0
                ? html`<button type="button" class="aud-action ghost" @click=${() => void this._removeFillers()}>
                    ${t("audio.page.removeFillers", { count: fillers.length })}
                  </button>`
                : nothing}
            </div>
            ${words.length === 0
              ? html`<p class="aud-quiet">${t("audio.page.noTranscript")}</p>`
              : html`<p class="aud-words">
                  ${words.map((word, index) => key(index, html`
                    <button type="button" class=${this._wordClass(word, index)} data-index=${index}
                      @click=${(/** @type {MouseEvent} */ event) => this._word(event, index, word)}>${word.text}</button>
                  `))}
                </p>`}
            <p class="aud-hint-line">${t("audio.page.wordHint")}</p>
          </section>

          <section class="aud-controls">
            <div class="aud-control">
              <div class="aud-control-head">
                <span class="aud-label">${t("audio.page.gain")}</span>
                <span class="aud-value">${audio.gain.value}%</span>
              </div>
              <lc-slider min="0" max="200" step="5" .value=${audio.gain.value}
                @change=${(/** @type {CustomEvent<{ value: number }>} */ event) => this._gain(event)}></lc-slider>
            </div>
            <div class="aud-control">
              <div class="aud-control-head">
                <span class="aud-label">${t("audio.page.noise")}</span>
                <lc-switch ?checked=${current.noise.on}
                  @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ event) => this._noise(event)}></lc-switch>
              </div>
              <div class="aud-control-head">
                <span class="aud-hint">${t("audio.page.noiseHint")}</span>
                <span class="aud-value">${audio.noiseStrength.value}%</span>
              </div>
              <lc-slider min="0" max="100" step="5" ?disabled=${!current.noise.on} .value=${audio.noiseStrength.value}
                @change=${(/** @type {CustomEvent<{ value: number }>} */ event) => this._strength(event)}></lc-slider>
            </div>
          </section>

          <section class="aud-export">
            <div class="aud-export-actions">
              <button type="button" class="aud-export-button" ?disabled=${audio.exporting.value} @click=${() => void audio.export()}>
                ${audio.exporting.value ? t("audio.page.exporting") : t("audio.page.export")}
              </button>
              <button type="button" class="aud-action ghost" ?disabled=${audio.exporting.value} @click=${() => void audio.sendToVideo()}>
                ${t("audio.page.sendToVideo")}
              </button>
            </div>
            ${audio.exported.value.length > 0
              ? html`<p class="aud-export-list">${t("audio.page.exported", { path: audio.exported.value })}</p>`
              : html`<p class="aud-hint-line">${t("audio.page.exportHint")}</p>`}
          </section>
        </div>
        ${note === null ? nothing : html`<p class="aud-note" role="status">${t(note.key, note)}</p>`}
      </div>
    `;
  }
}

/** The open project's source duration, or 0. @returns {number} */
const currentDuration = () => audio.current.value?.duration ?? 0;

View.register("audio-page", AudioPage);
