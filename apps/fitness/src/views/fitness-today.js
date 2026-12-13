/**
 * @file Today: the steps against the goal, the day by hour, Counts with a tap to add and a hold to
 * type another amount, the add just made with Undo, and today's workouts.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { language, t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import fitness from "../controllers/fitness.js";
import workout from "../controllers/workout.js";
import { amountsFor } from "../lib/counts.js";
import { clockOf, numberText } from "../lib/format.js";
import { hourBars } from "../lib/steps.js";

/** @import { CountEntry } from "../lib/counts.js" */

class FitnessToday extends View {
  static icons = ["play", "plus", "more-horizontal"];

  /** @type {import("@lightstart/light/signals").Signal<string>} */
  customFor = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  customValue = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  exerciseName = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  stepDraft = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  maxDraft = signal("");
  /** @type {ReturnType<typeof setTimeout> | null} */
  _timer = null;
  _held = false;

  connected() {
    this.$own(() => {
      if (this._timer !== null) clearTimeout(this._timer);
    });
    return null;
  }

  commandItems() {
    return [
      { id: "start", icon: "play", short: t("fitness.command.start"), long: t("fitness.command.start") },
      { id: "add", icon: "plus", short: t("fitness.command.add"), long: t("fitness.command.add") },
      { id: "more", icon: "more-horizontal", short: t("fitness.command.more"), long: t("fitness.command.more") },
    ];
  }

  /** @param {CustomEvent<{ id: string }>} event */
  _command(event) {
    if (event.detail.id === "start") navigate("/start");
    else if (event.detail.id === "add") fitness.addingExercise.value = true;
    else this._openMore();
  }

  _openMore() {
    this.stepDraft.value = String(fitness.stepGoal());
    this.maxDraft.value = String(fitness.maxHeartRate());
    fitness.moreOpen.value = true;
  }

  _closeMore() {
    fitness.moreOpen.value = false;
  }

  async _saveSettings() {
    await fitness.saveSettings(Number(this.stepDraft.value), Number(this.maxDraft.value));
    this._closeMore();
  }

  /** @param {string} id */
  _hold(id) {
    this._release();
    this._held = false;
    this._timer = setTimeout(() => {
      this._held = true;
      this.customFor.value = id;
      this.customValue.value = "";
    }, 450);
  }

  _release() {
    if (this._timer !== null) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }

  /** @param {string} id @param {number} amount */
  _tap(id, amount) {
    if (this._held) {
      this._held = false;
      return;
    }
    this._release();
    void fitness.add(id, amount);
  }

  /** @param {string} id */
  _submitCustom(id) {
    const value = Number(this.customValue.value);
    if (!Number.isFinite(value) || value <= 0) return;
    this.customFor.value = "";
    this.customValue.value = "";
    void fitness.add(id, value);
  }

  _cancelCustom() {
    this.customFor.value = "";
    this.customValue.value = "";
  }

  async _addExercise() {
    if (await fitness.addExercise(this.exerciseName.value)) {
      this.exerciseName.value = "";
      fitness.addingExercise.value = false;
    }
  }

  /** @param {CountEntry} entry */
  _countRow(entry) {
    const lang = language();
    const id = String(entry.exercise.id);
    const total = entry.adds.length > 0
      ? t("fitness.counts.today", { total: numberText(entry.total, lang) })
      : "";
    const caption = entry.adds.length > 0
      ? entry.adds.map((add) => t("fitness.counts.addAt", { reps: String(add.reps), time: clockOf(add.at, lang) })).join(" · ")
      : "";
    const custom = this.customFor.value === id;
    return key(id, html`
      <div class="fit-count" data-exercise=${id}>
        <div class="fit-count-main">
          <div class="fit-count-name">
            <span>${entry.exercise.name}</span>${total.length > 0 ? html`<span class="fit-count-total"> · ${total}</span>` : nothing}
          </div>
          ${caption.length > 0 ? html`<div class="fit-count-adds">${caption}</div>` : nothing}
          ${custom ? html`
            <div class="fit-custom">
              <lc-input type="number" inputmode="numeric" min="1" aria-label=${t("fitness.today.custom")}
                .value=${this.customValue.value}
                @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.customValue.value = event.detail.value; }}></lc-input>
              <button type="button" class="fit-custom-add" @click=${() => this._submitCustom(id)}>${t("fitness.command.add")}</button>
              <button type="button" class="fit-custom-cancel" @click=${() => this._cancelCustom()}>${t("fitness.command.cancel")}</button>
            </div>` : nothing}
        </div>
        <div class="fit-amounts">
          ${amountsFor(entry.exercise.step).map((amount) => html`
            <button type="button" class="fit-amount" data-exercise=${id} data-amount=${String(amount)}
              @pointerdown=${() => this._hold(id)}
              @pointerup=${() => this._release()}
              @pointerleave=${() => this._release()}
              @pointercancel=${() => this._release()}
              @click=${() => this._tap(id, amount)}>+${amount}</button>
          `)}
        </div>
      </div>
    `);
  }

  render() {
    const lang = language();
    const activity = fitness.activity.value ?? null;
    const shown = activity !== null && activity.available ? activity : null;
    const goal = fitness.stepGoal();
    const left = shown === null ? 0 : Math.max(0, goal - shown.steps);
    const bars = hourBars(shown?.byHour, new Date().getHours());
    const rows = fitness.counterRows();
    const sessions = fitness.todayWorkouts();
    const pending = fitness.pending.value;
    const session = workout.session.value;
    return html`
      <div class="fit-place">
        <div class="fit-body">
          ${session === null
            ? nothing
            : html`<button type="button" class="fit-running" @click=${() => navigate(workout.path())}>
                <span class="fit-record-dot"></span>
                ${t("fitness.today.running", { kind: t("fitness.kind." + session.kind) })}
              </button>`}
          <section class="fit-hero">
            ${shown !== null
              ? html`
                <div class="fit-steps-line">
                  <span class="fit-steps">${numberText(shown.steps, lang)}</span>
                  <span class="fit-steps-meta">
                    <span>${t("fitness.today.ofGoal", { goal: numberText(goal, lang), left: numberText(left, lang) })}</span>
                    <span>${t("fitness.today.active", { minutes: numberText(shown.activeMinutes, lang) })}</span>
                  </span>
                </div>
                <div class="fit-bars" aria-hidden="true">
                  ${bars.map((bar) => html`<span class=${"fit-bar" + (bar.current ? " current" : "")} style=${"height:" + String(Math.round(bar.level * 100)) + "%"}></span>`)}
                </div>
                <div class="fit-bars-labels" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
              `
              : html`<p class="fit-quiet">${t("fitness.today.noSteps")}</p>`}
          </section>

          <section class="fit-section">
            <h2 class="fit-label">${t("fitness.today.counts")}</h2>
            ${rows.map((entry) => this._countRow(entry))}
            ${fitness.addingExercise.value
              ? html`<div class="fit-add-field">
                  <lc-input aria-label=${t("fitness.today.exerciseName")} placeholder=${t("fitness.today.exerciseName")}
                    .value=${this.exerciseName.value}
                    @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.exerciseName.value = event.detail.value; }}></lc-input>
                  <button type="button" class="fit-add-save" @click=${() => this._addExercise()}>${t("fitness.command.add")}</button>
                </div>`
              : html`<button type="button" class="fit-add-exercise" @click=${() => { fitness.addingExercise.value = true; }}><lc-icon name="plus" size="16"></lc-icon>${t("fitness.today.addExercise")}</button>`}
          </section>

          ${pending === null
            ? nothing
            : html`<div class="fit-toast" role="status">
                <span>${t("fitness.counts.added", { reps: String(pending.reps), exercise: pending.exercise })}</span>
                <button type="button" class="fit-undo" @click=${() => void fitness.undo()}>${t("fitness.counts.undo")}</button>
              </div>`}

          <section class="fit-section">
            <h2 class="fit-label">${t("fitness.today.sessions")}</h2>
            ${sessions.length === 0
              ? html`<p class="fit-quiet">${t("fitness.history.empty")}</p>`
              : sessions.map((workout) => key(String(workout.id), html`<fitness-session .workout=${workout} when=${clockOf(workout.start, lang)}></fitness-session>`))}
          </section>
        </div>

        <carlos-command-bar .items=${this.commandItems()}
          @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => this._command(event)}></carlos-command-bar>

        <carlos-sheet ?open=${fitness.moreOpen.value} title=${t("fitness.settings.title")}
          @close=${() => this._closeMore()}>
          <div class="fit-sheet">
            <lc-input type="number" inputmode="numeric" min="1" label=${t("fitness.settings.stepGoal")}
              .value=${this.stepDraft.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.stepDraft.value = event.detail.value; }}></lc-input>
            <lc-input type="number" inputmode="numeric" min="1" label=${t("fitness.settings.maxHeartRate")}
              .value=${this.maxDraft.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.maxDraft.value = event.detail.value; }}></lc-input>
          </div>
          <div slot="actions" class="fit-sheet-actions">
            <button type="button" class="fit-sheet-cancel" @click=${() => this._closeMore()}>${t("fitness.settings.cancel")}</button>
            <button type="button" class="fit-sheet-save" @click=${() => this._saveSettings()}>${t("fitness.settings.save")}</button>
          </div>
        </carlos-sheet>
      </div>
    `;
  }
}

View.register("fitness-today", FitnessToday);
