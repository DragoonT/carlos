import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */

const MIME_CANDIDATES = [
  { mime: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4" },
  { mime: "video/webm;codecs=vp9,opus", ext: "webm" },
  { mime: "video/webm;codecs=vp8,opus", ext: "webm" },
  { mime: "video/webm", ext: "webm" },
];

const pickMime = () => {
  if (typeof MediaRecorder === "undefined") return null;
  for (const c of MIME_CANDIDATES)
    if (MediaRecorder.isTypeSupported(c.mime)) return c;
  return { mime: "", ext: "webm" };
};

/** @param {number} ms */
const fmt = (ms) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export default defineComponent({
  tag: "studio-screen-recorder",
  style: true,
  props: {
    open: false,
    audio: true,
    recording: false,
    elapsedMs: 0,
    error: "",
    _chunks: /** @type {Prop<Blob[]>} */ (T.array({ reactive: false, defaultValue: [] })),
    _startAt: T.number({ reactive: false, defaultValue: 0 }),
    _tick: T.number({ reactive: false, defaultValue: 0 }),
    _recorder: /** @type {Prop<MediaRecorder | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _stream: /** @type {Prop<MediaStream | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _mime: T.string({ reactive: false, defaultValue: "" }),
    _ext: T.string({ reactive: false, defaultValue: "" }),
  },

  events: {
    "close": T.any(),
    "recorded": T.object({ blob: T.any(), durationMs: T.number(), ext: T.string() }),
  },

  disconnected() { this._cleanup(); },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("open"))
      if (this.open) this._reset();
      else this._cleanup();

  },

  _reset() {
    this.recording = false;
    this.elapsedMs = 0;
    this.error = "";
    this._chunks = [];
    this._startAt = 0;
    this._tick = 0;
  },

  _cleanup() {
    if (this._tick) { clearInterval(this._tick); this._tick = 0; }
    try { this._recorder?.state === "recording" && this._recorder.stop(); } catch {}
    try { this._stream?.getTracks?.().forEach((/** @type {MediaStreamTrack} */ t) => t.stop()); } catch {}
    this._recorder = null;
    this._stream = null;
    const v = this._previewEl();
    if (v) v.srcObject = null;
  },

  _previewEl() {
    return /** @type {HTMLVideoElement|null} */ (this.querySelector?.("video.preview"));
  },

  async _start() {
    this.error = "";
    if (!navigator.mediaDevices?.getDisplayMedia) {
      this.error = "Screen capture not supported in this browser.";
      return;
    }
    const picked = pickMime();
    if (!picked) { this.error = "MediaRecorder unsupported."; return; }

    let stream;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 30 },
        audio: this.audio,
      });
    } catch (e) {
      if (e instanceof Error && e.name === "NotAllowedError") this.error = "Screen-capture permission denied.";
      else this.error = `Could not start capture: ${e instanceof Error ? e.message : e}`;
      return;
    }

    this._stream = stream;
    this._chunks = [];
    this._mime = picked.mime;
    this._ext = picked.ext;

    const v = this._previewEl();
    if (v) { v.srcObject = stream; v.muted = true; await v.play().catch(() => {}); }

    stream.getVideoTracks()[0]?.addEventListener("ended", () => { if (this.recording) this._stop(); });

    const recorder = new MediaRecorder(stream, picked.mime ? { mimeType: picked.mime } : undefined);
    recorder.ondataavailable = (e) => { if (e.data?.size) this._chunks.push(e.data); };
    recorder.onstop = () => this._onStopped();
    recorder.start(250);
    this._recorder = recorder;

    this._startAt = performance.now();
    this.recording = true;
    this._tick = window.setInterval(() => { this.elapsedMs = performance.now() - this._startAt; }, 100);
  },

  _stop() {
    if (!this._recorder) return;
    try { this._recorder.state === "recording" && this._recorder.stop(); } catch {}
  },

  _onStopped() {
    if (this._tick) { clearInterval(this._tick); this._tick = 0; }
    const blob = new Blob(this._chunks, { type: this._mime || "video/webm" });
    const durationMs = performance.now() - this._startAt;
    try { this._stream?.getTracks?.().forEach((/** @type {MediaStreamTrack} */ t) => t.stop()); } catch {}
    this._stream = null;
    this.recording = false;
    this.$emit("recorded", { blob, durationMs, ext: this._ext || "webm" });
    this.open = false;
    this.$emit("close");
  },

  _cancel() {
    this._cleanup();
    this.open = false;
    this.$emit("close");
  },

  render() {
    if (!this.open) return html``;
    return html`
      <lc-modal size="md" ?open=${this.open}
        .closeOnBackdropClick=${!this.recording}
        .closeOnEscape=${!this.recording}
        @modal-close=${() => { if (!this.recording) this._cancel(); }}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Screen recording
        </div>

        <div class="flex flex-col gap-3">
          ${this.error ? html`
            <div class="alert-error">${this.error}</div>
          ` : ""}

          <div class="preview-frame">
            ${this.recording
              ? html`<video class="preview" autoplay muted playsinline></video>`
              : html`
                <div class="preview-placeholder">
                  <lc-icon name="monitor" size="36"></lc-icon>
                  <div class="mt-2">Click <strong class="text-primary">Start recording</strong> and pick a screen, window, or browser tab.</div>
                  <div class="mt-1 text-xs text-muted">When you stop, the recording is added to the timeline at the playhead.</div>
                </div>
              `}
          </div>

          <label class="flex items-center gap-2 text-xs ${this.recording ? "opacity-40" : ""}">
            <input type="checkbox" .checked=${this.audio} ?disabled=${this.recording}
              @change=${(e) => this.audio = e.target.checked} />
            Capture system / tab audio (when offered by the picker)
          </label>

          <div class="flex items-center gap-2">
            <div class="flex-1 font-mono text-sm">
              ${this.recording
                ? html`<span class="rec-dot">●</span> Recording · <strong>${fmt(this.elapsedMs)}</strong>`
                : html`<span class="text-muted">Idle</span>`}
            </div>
          </div>
        </div>

        <div slot="footer" class="flex items-center justify-end gap-2">
          ${this.recording
            ? html`
              <lc-button danger size="sm" @click=${() => this._stop()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop &amp; add to timeline
              </lc-button>
            `
            : html`
              <lc-button ghost size="sm" @click=${() => this._cancel()}>Cancel</lc-button>
              <lc-button primary size="sm" @click=${() => this._start()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start recording
              </lc-button>
            `}
        </div>
      </lc-modal>
    `;
  },
});
