/**
 * @file A run, walk or ride in progress: the time hero, the recording line, distance, pace and
 * heart, the zone bar, the kilometre in progress, and Pause and Lap. Paused, Resume and Hold to
 * end, so a pocket or a stray tap never ends a workout.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { language, t } from "@lightstart/i18n";
import workout from "../controllers/workout.js";
import { clockText, kilometres } from "../lib/format.js";
import { HOLD_MS, holdProgress } from "../lib/workout.js";

class FitnessRun extends View {
  static icons = ["pause", "play", "map-pin", "x"];

  /** @type {ReturnType<typeof setInterval> | null} */
  _holdTimer = null;
  /** @type {number} */
  _holdStarted = 0;

  connected() {
    this.$own(() => this._cancelHold());
    return null;
  }

  _holdDown() {
    if (workout.session.value === null) return;
    this._cancelHold();
    this._holdStarted = Date.now();
    workout.hold.value = 0;
    this._holdTimer = setInterval(() => {
      const progress = holdProgress(this._holdStarted, Date.now(), HOLD_MS);
      workout.hold.value = progress;
      if (progress >= 1) {
        this._cancelHold();
        void workout.end();
      }
    }, 30);
  }

  _holdUp() {
    if (workout.session.value === null) return;
    const progress = this._holdStarted === 0 ? 0 : holdProgress(this._holdStarted, Date.now(), HOLD_MS);
    this._cancelHold();
    if (progress < 1) workout.showHint(t("fitness.run.holdHint"));
  }

  _cancelHold() {
    if (this._holdTimer !== null) {
      clearInterval(this._holdTimer);
      this._holdTimer = null;
    }
    this._holdStarted = 0;
    workout.hold.value = 0;
  }

  /** @param {number} zone */
  _zoneBar(zone) {
    const bands = [1, 2, 3, 4, 5];
    return html`
      <div class="fit-zones" aria-hidden="true">
        ${bands.map((band) => html`<span class=${"fit-zone" + (band === zone ? " current" : "")}></span>`)}
      </div>
      <div class="fit-zone-labels" aria-hidden="true">
        ${bands.map((band) => html`<span>${"Z" + String(band)}</span>`)}
      </div>
    `;
  }

  render() {
    const session = workout.session.value;
    if (session === null)
      return html`<div class="fit-place"><div class="fit-body"><p class="fit-quiet">${t("fitness.run.none")}</p></div></div>`;

    const metrics = workout.metrics();
    if (metrics === null) return nothing;
    const lang = language();
    const paused = session.paused;
    const accuracy = workout.accuracy.value;
    const progress = metrics.progress;
    const into = Math.round(progress.into);
    const fill = Math.max(0, Math.min(100, Math.round((progress.into / 1000) * 100)));
    const recording = accuracy > 0
      ? t("fitness.run.recordingGps", { accuracy: String(Math.round(accuracy)) })
      : t("fitness.run.recording");
    return html`
      <div class="fit-place fit-run-place">
        <div class="fit-body fit-run-body">
          <div class="fit-run-hero">${clockText(metrics.moving)}</div>
          <div class="fit-record-line">
            <span class=${"fit-record-dot" + (paused ? " paused" : "")}></span>
            <span>${paused ? t("fitness.run.paused") : recording}</span>
          </div>

          <div class="fit-run-figures">
            <div class="fit-figure">
              <span class="fit-figure-value">${kilometres(metrics.meters, lang)}</span>
              <span class="fit-figure-label">${t("fitness.run.kmUnit")}</span>
            </div>
            <div class="fit-figure">
              <span class="fit-figure-value">${metrics.pace}</span>
              <span class="fit-figure-label">${t("fitness.run.perKm")}</span>
            </div>
            <div class="fit-figure">
              <span class="fit-figure-value">${metrics.bpm > 0 ? String(Math.round(metrics.bpm)) : "—"}</span>
              <span class="fit-figure-label">${metrics.bpm > 0 ? t("fitness.run.bpmZone", { zone: String(metrics.zone) }) : t("fitness.run.bpm")}</span>
            </div>
          </div>

          ${this._zoneBar(metrics.zone)}

          <section class="fit-km">
            <div class="fit-km-title">${t("fitness.run.km", { km: String(progress.km) })}</div>
            <div class="fit-km-track" aria-hidden="true"><span style=${"width:" + String(fill) + "%"}></span></div>
            <div class="fit-km-line">${t("fitness.run.into", { meters: String(into), time: clockText(progress.secondsInto) })}</div>
            ${progress.lastSplitSeconds > 0
              ? html`<div class="fit-km-line quiet">${t("fitness.run.lastSplit", { km: String(progress.km - 1), time: clockText(progress.lastSplitSeconds) })}</div>`
              : nothing}
          </section>
        </div>

        ${paused
          ? html`
            <div class="fit-run-actions">
              <button type="button" class="fit-primary" @click=${() => workout.resume()}><lc-icon name="play" size="18"></lc-icon>${t("fitness.run.resume")}</button>
              <button type="button" class="fit-secondary fit-hold"
                @pointerdown=${() => this._holdDown()}
                @pointerup=${() => this._holdUp()}
                @pointercancel=${() => this._cancelHold()}
                @pointerleave=${() => this._cancelHold()}>
                <span class="fit-hold-fill" style=${"width:" + String(Math.round(workout.hold.value * 100)) + "%"}></span>
                <lc-icon name="x" size="18"></lc-icon>${t("fitness.run.holdEnd")}
              </button>
            </div>`
          : html`
            <div class="fit-run-actions">
              <button type="button" class="fit-primary" @click=${() => workout.pause()}><lc-icon name="pause" size="18"></lc-icon>${t("fitness.run.pause")}</button>
              <button type="button" class="fit-secondary" @click=${() => workout.lap()}><lc-icon name="map-pin" size="18"></lc-icon>${t("fitness.run.lap")}</button>
            </div>`}
        ${workout.hint.value.length > 0 ? html`<div class="fit-hint" role="status">${workout.hint.value}</div>` : nothing}
      </div>
    `;
  }
}

View.register("fitness-run", FitnessRun);
