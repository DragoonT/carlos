/**
 * @file One routine: its exercises with their sets × reps × kg and rest. Add an exercise, rename
 * the routine, or delete it.
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import fitness from "../controllers/fitness.js";
import { clockText } from "../lib/format.js";

/** @typedef {{ key: number, name: string, sets: number, reps: number, kg: number, rest: number }} ExerciseLine */
/** @typedef {{ id: string | number, name: string, exercises: unknown[] }} RoutineRow */

/** @param {unknown} value @returns {number} */
const numberIn = (value) => (typeof value === "number" && Number.isFinite(value) ? value : 0);

class FitnessPlan extends View.props({ id: "" }) {
  static icons = ["plus", "pencil", "trash-2", "arrow-left", "x"];

  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  addOpen = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  renameOpen = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  deleteOpen = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  nameDraft = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  exName = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  exSets = signal("3");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  exReps = signal("10");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  exKg = signal("0");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  exRest = signal("60");

  commandItems() {
    return [
      { id: "add", icon: "plus", short: t("fitness.command.add"), long: t("fitness.plans.addExercise") },
      { id: "rename", icon: "pencil", short: t("fitness.command.rename"), long: t("fitness.plans.rename") },
      { id: "delete", icon: "trash-2", short: t("fitness.command.delete"), long: t("fitness.plans.delete") },
    ];
  }

  /** @param {CustomEvent<{ id: string }>} event */
  _command(event) {
    if (event.detail.id === "add") {
      this.exName.value = "";
      this.exSets.value = "3";
      this.exReps.value = "10";
      this.exKg.value = "0";
      this.exRest.value = "60";
      this.addOpen.value = true;
    } else if (event.detail.id === "rename") {
      this.nameDraft.value = fitness.routineFor(this.id)?.name ?? "";
      this.renameOpen.value = true;
    } else this.deleteOpen.value = true;
  }

  /** @param {RoutineRow} routine @returns {ExerciseLine[]} */
  _lines(routine) {
    const list = Array.isArray(routine.exercises) ? routine.exercises : [];
    return list.map((raw, index) => {
      const item = raw !== null && typeof raw === "object" ? /** @type {Record<string, unknown>} */ (raw) : {};
      const id = typeof item["exercise"] === "string" ? item["exercise"] : "";
      return {
        key: index,
        name: fitness.exerciseName(id) || id,
        sets: numberIn(item["sets"]),
        reps: numberIn(item["reps"]),
        kg: numberIn(item["kg"]),
        rest: numberIn(item["rest"]),
      };
    });
  }

  async _addExercise() {
    if (await fitness.addRoutineExercise(this.id, {
      name: this.exName.value,
      sets: Number(this.exSets.value),
      reps: Number(this.exReps.value),
      kg: Number(this.exKg.value),
      rest: Number(this.exRest.value),
    })) this.addOpen.value = false;
  }

  async _rename() {
    await fitness.renameRoutine(this.id, this.nameDraft.value);
    this.renameOpen.value = false;
  }

  async _delete() {
    await fitness.removeRoutine(this.id);
    this.deleteOpen.value = false;
    navigate("/plans");
  }

  render() {
    const routine = fitness.routineFor(this.id);
    if (routine === null) return html`<div class="fit-place"><div class="fit-body"><p class="fit-quiet">${t("fitness.plans.missing")}</p></div></div>`;
    const lines = this._lines(routine);
    return html`
      <div class="fit-place">
        <div class="fit-body">
          <section class="fit-routine-head">
            <button type="button" class="fit-back" @click=${() => navigate("/plans")}><lc-icon name="arrow-left" size="18"></lc-icon>${t("fitness.command.back")}</button>
            <h1 class="fit-routine-name">${routine.name}</h1>
          </section>
          <section class="fit-section">
            <h2 class="fit-label">${t("fitness.plans.title")}</h2>
            ${lines.length === 0
              ? html`<p class="fit-quiet">${t("fitness.plans.empty")}</p>`
              : lines.map((line) => key(line.key, html`
                  <div class="fit-routine-exercise">
                    <span class="fit-routine-exercise-main">
                      <span class="fit-routine-exercise-name">${line.name}</span>
                      <span class="fit-routine-exercise-detail">${line.sets} × ${line.reps} × ${line.kg} kg · ${t("fitness.plans.restline", { time: clockText(line.rest) })}</span>
                    </span>
                    <button type="button" class="fit-routine-remove" aria-label=${t("fitness.plans.remove")}
                      @click=${() => void fitness.removeRoutineExercise(this.id, line.key)}><lc-icon name="x" size="16"></lc-icon></button>
                  </div>
                `))}
          </section>
        </div>
        <carlos-command-bar .items=${this.commandItems()}
          @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => this._command(event)}></carlos-command-bar>

        <carlos-sheet ?open=${this.addOpen.value} title=${t("fitness.plans.addExercise")} @close=${() => { this.addOpen.value = false; }}>
          <div class="fit-sheet">
            <lc-input label=${t("fitness.plans.exercise")} .value=${this.exName.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.exName.value = event.detail.value; }}></lc-input>
            <div class="fit-sheet-row">
              <lc-input type="number" inputmode="numeric" min="1" label=${t("fitness.plans.sets")} .value=${this.exSets.value}
                @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.exSets.value = event.detail.value; }}></lc-input>
              <lc-input type="number" inputmode="numeric" min="1" label=${t("fitness.plans.reps")} .value=${this.exReps.value}
                @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.exReps.value = event.detail.value; }}></lc-input>
            </div>
            <div class="fit-sheet-row">
              <lc-input type="number" inputmode="numeric" min="0" label=${t("fitness.plans.kg")} .value=${this.exKg.value}
                @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.exKg.value = event.detail.value; }}></lc-input>
              <lc-input type="number" inputmode="numeric" min="0" label=${t("fitness.plans.rest")} .value=${this.exRest.value}
                @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.exRest.value = event.detail.value; }}></lc-input>
            </div>
          </div>
          <div slot="actions" class="fit-sheet-actions">
            <button type="button" class="fit-sheet-cancel" @click=${() => { this.addOpen.value = false; }}>${t("fitness.command.cancel")}</button>
            <button type="button" class="fit-sheet-save" @click=${() => this._addExercise()}>${t("fitness.command.add")}</button>
          </div>
        </carlos-sheet>

        <carlos-sheet ?open=${this.renameOpen.value} title=${t("fitness.plans.rename")} @close=${() => { this.renameOpen.value = false; }}>
          <div class="fit-sheet">
            <lc-input label=${t("fitness.plans.name")} .value=${this.nameDraft.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.nameDraft.value = event.detail.value; }}></lc-input>
          </div>
          <div slot="actions" class="fit-sheet-actions">
            <button type="button" class="fit-sheet-cancel" @click=${() => { this.renameOpen.value = false; }}>${t("fitness.command.cancel")}</button>
            <button type="button" class="fit-sheet-save" @click=${() => this._rename()}>${t("fitness.command.save")}</button>
          </div>
        </carlos-sheet>

        <carlos-sheet ?open=${this.deleteOpen.value} title=${t("fitness.plans.delete")} caption=${t("fitness.plans.deleteAsk", { name: routine.name })}
          @close=${() => { this.deleteOpen.value = false; }}>
          <div slot="actions" class="fit-sheet-actions">
            <button type="button" class="fit-sheet-cancel" @click=${() => { this.deleteOpen.value = false; }}>${t("fitness.command.cancel")}</button>
            <button type="button" class="fit-sheet-delete" @click=${() => this._delete()}>${t("fitness.command.delete")}</button>
          </div>
        </carlos-sheet>
      </div>
    `;
  }
}

View.register("fitness-plan", FitnessPlan);
