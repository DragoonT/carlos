import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { createAudioRecorder } from "../lib/recorder.js";

/** @import { Prop } from "../types.ts" */

const fmtTime = (/** @type {number} */ s) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
};

/**
 * The mic check: record a short take and watch the level. The in-page speech
 * model Studio's lab used is not in this package; carlOS transcribes a take
 * through its media library, from the take's review.
 */
export default defineComponent({
  tag: "delivery-lab",
  props: {
    _recorder: /** @type {Prop<Awaited<ReturnType<typeof createAudioRecorder>> | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _timer: /** @type {Prop<ReturnType<typeof setTimeout> | undefined>} */ (T.object({ reactive: false })),
    _meter: /** @type {Prop<{ context: AudioContext, frame: number } | null>} */ (T.object({ reactive: false, defaultValue: null })),
    phase: "idle",
    error: "",
    elapsed: 0,
    level: 0,
    audioUrl: "",
  },

  disconnected() {
    this._recorder?.cancel();
    clearInterval(this._timer);
    this.stopMeter();
    if (this.audioUrl) URL.revokeObjectURL(this.audioUrl);
  },

  /** @param {MediaStream} stream */
  startMeter(stream) {
    this.stopMeter();
    const Context = globalThis.AudioContext;
    if (typeof Context !== "function") return;
    const context = new Context();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    context.createMediaStreamSource(stream).connect(analyser);
    const samples = new Float32Array(analyser.fftSize);
    const meter = { context, frame: 0 };
    const tick = () => {
      analyser.getFloatTimeDomainData(samples);
      const rms = Math.sqrt(samples.reduce((sum, v) => sum + v * v, 0) / samples.length);
      this.level = Math.min(100, Math.round(rms * 400));
      meter.frame = requestAnimationFrame(tick);
    };
    meter.frame = requestAnimationFrame(tick);
    this._meter = meter;
  },

  stopMeter() {
    const meter = this._meter;
    if (!meter) return;
    cancelAnimationFrame(meter.frame);
    meter.context.close().catch(() => {});
    this._meter = null;
    this.level = 0;
  },

  async toggleRecord() {
    if (this.phase === "recording" && this._recorder) {
      clearInterval(this._timer);
      this.stopMeter();
      const blob = await this._recorder.stop();
      this._recorder = null;
      if (this.audioUrl) URL.revokeObjectURL(this.audioUrl);
      this.audioUrl = URL.createObjectURL(blob);
      this.phase = "done";
      return;
    }
    this.error = "";
    this.phase = "idle";
    if (this.audioUrl) URL.revokeObjectURL(this.audioUrl);
    this.audioUrl = "";
    try {
      this._recorder = await createAudioRecorder();
    } catch (err) {
      this.error = err instanceof Error && err.name === "NotAllowedError" ? "Microphone permission denied." : err instanceof Error ? err.message : String(err);
      this.phase = "error";
      return;
    }
    this.elapsed = 0;
    this.phase = "recording";
    this.startMeter(this._recorder.stream);
    const startedAt = Date.now();
    this._timer = setInterval(() => (this.elapsed = (Date.now() - startedAt) / 1000), 250);
  },

  render() {
    const recording = this.phase === "recording";
    return html`
      <div class="dl-place">
        <div class="dl-scroll">
          <header class="dl-review-head">
            <div>
              <h1 class="dl-h1">Mic check</h1>
              <p class="dl-quiet">Record a short take and watch the level. Transcription is the media library's, from a take's review.</p>
            </div>
          </header>

          <section class="dl-recorder">
            <div class="dl-row">
              <button type="button" class="dl-record ${recording ? "on" : ""}" @click=${() => this.toggleRecord()}>
                <lc-icon name=${recording ? "square" : "mic"} size="16"></lc-icon>
                ${recording ? `Stop · ${fmtTime(this.elapsed)}` : "Record"}
              </button>
            </div>
            ${recording ? html`<div class="dl-meter"><span style=${"width:" + String(this.level) + "%"}></span></div>` : null}
            ${this.audioUrl ? html`<audio controls src=${this.audioUrl} class="dl-audio"></audio>` : null}
            ${this.error ? html`<p class="dl-error" role="alert">${this.error}</p>` : null}
            <p class="dl-note">An in-page speech model is not available in this package. carlOS transcribes a take through its library service.</p>
          </section>
        </div>
      </div>
    `;
  },
});
