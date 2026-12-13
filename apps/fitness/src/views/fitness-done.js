/**
 * @file The summary of the workout just saved: its title, the distance and the averages under it,
 * the route as a line, the splits per kilometre with the fastest named, the time in each zone, and
 * whether the record is shared. Share writes a GPX, edit renames it, more deletes it with a ask.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { language, t } from "@lightstart/i18n";
import workout from "../controllers/workout.js";
import { clockText, kilometres, paceText } from "../lib/format.js";
import { gpxText, routePath } from "../lib/workout.js";

/** @typedef {{ id: string | number, kind: string, start: number, movingSeconds: number, meters: number, avgBpm: number, maxBpm: number, title: string }} SavedWorkout */
/** @typedef {{ workout: SavedWorkout, samples: { at: number, lat: number, lon: number, alt?: number }[], splits: { meters: number, seconds: number }[], zones: number[], shared: boolean, kind: string, title: string }} Finished */

class FitnessDone extends View {
  static icons = ["upload", "pencil", "more-horizontal", "trash-2"];

  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  editing = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  draft = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  moreOpen = signal(false);

  commandItems() {
    return [
      { id: "share", icon: "upload", short: t("fitness.command.share"), long: t("fitness.command.share") },
      { id: "edit", icon: "pencil", short: t("fitness.command.edit"), long: t("fitness.command.edit") },
      { id: "more", icon: "more-horizontal", short: t("fitness.command.more"), long: t("fitness.command.more") },
    ];
  }

  /** @param {CustomEvent<{ id: string }>} event */
  _command(event) {
    const finished = workout.finished.value;
    if (finished === null) return;
    if (event.detail.id === "share") this._share(finished);
    else if (event.detail.id === "edit") {
      this.draft.value = finished.title;
      this.editing.value = true;
    } else this.moreOpen.value = true;
  }

  /** @param {Finished} finished */
  _share(finished) {
    if (finished.samples.length === 0) {
      workout.showHint(t("fitness.done.noRoute"));
      return;
    }
    const text = gpxText({ title: finished.title }, finished.samples.map((sample) => ({
      at: sample.at,
      lat: sample.lat,
      lon: sample.lon,
      alt: sample.alt ?? 0,
      accuracy: 0,
      speed: 0,
      heading: 0,
    })));
    const blob = new Blob([text], { type: "application/gpx+xml" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "fitness-" + new Date(finished.workout.start).toISOString().slice(0, 10) + ".gpx";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async _saveTitle() {
    await workout.editTitle(this.draft.value);
    this.editing.value = false;
  }

  /** @param {{ meters: number, seconds: number }} row @param {number} index @param {number} fastest */
  _splitRow(row, index, fastest) {
    const full = row.meters >= 1000;
    const label = full ? String(index + 1) : kilometres(row.meters, language());
    return key(index, html`
      <div class="fit-split-row${index === fastest ? " fastest" : ""}">
        <span class="fit-split-km">${label}</span>
        <span class="fit-split-time">${clockText(row.seconds)}</span>
        ${index === fastest ? html`<span class="fit-split-note">${t("fitness.done.fastest")}</span>` : nothing}
      </div>
    `);
  }

  render() {
    const finished = workout.finished.value;
    if (finished === null)
      return html`<div class="fit-place"><div class="fit-body"><p class="fit-quiet">${t("fitness.done.none")}</p></div></div>`;

    const lang = language();
    const distance = kilometres(finished.workout.meters, lang);
    const pace = paceText(finished.workout.meters, finished.workout.movingSeconds);
    const bpm = Math.round(finished.workout.avgBpm);
    const summary = bpm > 0
      ? t("fitness.done.summary", { time: clockText(finished.workout.movingSeconds), pace, bpm: String(bpm) })
      : t("fitness.done.summaryNoBpm", { time: clockText(finished.workout.movingSeconds), pace });
    const route = routePath(finished.samples, 350, 120, 6);
    let fastest = -1;
    let best = Infinity;
    finished.splits.forEach((row, index) => {
      if (row.meters < 1000) return;
      if (row.seconds < best) {
        best = row.seconds;
        fastest = index;
      }
    });
    const zoneMax = Math.max(1, ...finished.zones);
    return html`
      <div class="fit-place fit-done-place">
        <div class="fit-body fit-done-body">
          <h1 class="fit-done-title">${finished.title}</h1>
          <div class="fit-done-hero">
            <span class="fit-done-distance">${distance}</span>
            <span class="fit-done-summary">${summary}</span>
          </div>

          ${route.length > 0
            ? html`<svg class="fit-route" viewBox="0 0 350 120" preserveAspectRatio="none" aria-hidden="true"><path d=${route}></path></svg>`
            : nothing}

          <section class="fit-section">
            <h2 class="fit-label">${t("fitness.done.splits")}</h2>
            <div class="fit-split-head"><span>${t("fitness.done.km")}</span><span>${t("fitness.done.time")}</span></div>
            ${finished.splits.length === 0
              ? html`<p class="fit-quiet">${t("fitness.done.noRoute")}</p>`
              : finished.splits.map((row, index) => this._splitRow(row, index, fastest))}
          </section>

          <section class="fit-section">
            <h2 class="fit-label">${t("fitness.done.zones")}</h2>
            <div class="fit-zone-times">
              ${finished.zones.map((seconds, index) => key(index, html`
                <div class="fit-zone-time">
                  <span class="fit-zone-time-label">${"Z" + String(index + 1)}</span>
                  <span class="fit-zone-time-track"><span style=${"width:" + String(Math.round((seconds / zoneMax) * 100)) + "%"}></span></span>
                  <span class="fit-zone-time-value">${clockText(seconds)}</span>
                </div>
              `))}
            </div>
          </section>

          ${finished.shared ? html`<p class="fit-done-record">${t("fitness.done.shared")}</p>` : nothing}
        </div>

        <carlos-command-bar .items=${this.commandItems()}
          @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => this._command(event)}></carlos-command-bar>

        <carlos-sheet ?open=${this.editing.value} title=${t("fitness.done.editTitle")} @close=${() => { this.editing.value = false; }}>
          <div class="fit-sheet">
            <lc-input label=${t("fitness.done.title")} .value=${this.draft.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.draft.value = event.detail.value; }}></lc-input>
          </div>
          <div slot="actions" class="fit-sheet-actions">
            <button type="button" class="fit-sheet-cancel" @click=${() => { this.editing.value = false; }}>${t("fitness.command.cancel")}</button>
            <button type="button" class="fit-sheet-save" @click=${() => this._saveTitle()}>${t("fitness.command.save")}</button>
          </div>
        </carlos-sheet>

        <carlos-sheet ?open=${this.moreOpen.value} title=${t("fitness.done.delete")} caption=${t("fitness.done.deleteAsk", { title: finished.title })}
          @close=${() => { this.moreOpen.value = false; }}>
          <div slot="actions" class="fit-sheet-actions">
            <button type="button" class="fit-sheet-cancel" @click=${() => { this.moreOpen.value = false; }}>${t("fitness.command.cancel")}</button>
            <button type="button" class="fit-sheet-delete" @click=${() => void workout.removeFinished()}>${t("fitness.command.delete")}</button>
          </div>
        </carlos-sheet>
      </div>
    `;
  }
}

View.register("fitness-done", FitnessDone);
