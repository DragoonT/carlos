/**
 * Video's own recorder sheet: the Record screen tile opens it, and it asks
 * carlOS's capture service for the sound, `capture.start`, the elapsed time as
 * `capture.state` reports it, and `capture.stop`, whose file Video adds to the
 * open project. Outside carlOS, or below its level 6, it says why in a line.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { closeRecorder, recorder, startScreenRecording, stopScreenRecording } from "../lib/seams.js";

const AUDIO = [
  { value: "none", label: "No sound" },
  { value: "mic", label: "Microphone" },
  { value: "system", label: "System" },
];

/** @param {number} seconds */
const timed = (seconds) => {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

class VideoScreenRecorder extends View {
  render() {
    if (!recorder.open.value) return html``;
    const state = recorder.state.value;
    const recording = state?.state === "recording";
    const unavailable = recorder.unavailable.value;
    const error = recorder.error.value;
    const busy = recorder.busy.value;
    const seconds = state?.seconds ?? 0;
    return html`
      <lc-modal size="md" ?open=${true}
        .closeOnBackdropClick=${!recording}
        .closeOnEscape=${!recording}
        @modal-close=${() => { if (!recording) closeRecorder(); }}>
        <div slot="header" class="video-recorder-title">
          <lc-icon name="monitor-dot" size="16"></lc-icon> Record screen
        </div>

        <div class="video-recorder-body">
          ${unavailable !== ""
            ? html`<p class="video-recorder-note">${unavailable}</p>`
            : html`
              <lc-segmented size="sm" .options=${AUDIO} .value=${recorder.audio.value} ?disabled=${recording || busy}
                @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { recorder.audio.value = e.detail.value; }}></lc-segmented>
              <p class="video-recorder-elapsed">${recording ? `Recording · ${timed(seconds)}` : "Ready"}</p>
            `}
          ${error !== "" ? html`<p class="video-recorder-error">${error}</p>` : ""}
        </div>

        <div slot="footer" class="video-recorder-actions">
          ${recording
            ? html`
              <lc-button class="video-recorder-stop" danger size="sm" ?disabled=${busy}
                @click=${() => stopScreenRecording()}>
                <lc-icon name="square" size="13" solid></lc-icon> Stop
              </lc-button>
            `
            : html`
              <lc-button class="video-recorder-cancel" ghost size="sm" @click=${() => closeRecorder()}>Cancel</lc-button>
              <lc-button class="video-recorder-start" primary size="sm" ?disabled=${unavailable !== "" || busy}
                @click=${() => startScreenRecording()}>
                <lc-icon name="monitor-up" size="14"></lc-icon> Start
              </lc-button>
            `}
        </div>
      </lc-modal>
    `;
  }
}

View.register("video-screen-recorder", VideoScreenRecorder);
