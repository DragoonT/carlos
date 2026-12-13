/**
 * @file A strength session: the exercise in progress, which set of how many and what was lifted
 * last time, the sets as rows with the current one's steppers for kilograms and repetitions, the
 * next exercise below, and Done set, which starts the rest.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import workout from "../controllers/workout.js";
import { kgText } from "../lib/strength.js";

/** @import { SetRow } from "../lib/strength.js" */

class FitnessStrength extends View {
  static icons = ["check", "minus", "plus", "dumbbell"];

  /** @param {SetRow} row */
  _steppers(row) {
    return html`<span class="fit-set-steppers">
      <span class="fit-step-group">
        <button type="button" class="fit-step" aria-label=${t("fitness.strength.lessKg")} @click=${() => void workout.adjustKg(-1)}><lc-icon name="minus" size="16"></lc-icon></button>
        <span class="fit-step-value">${kgText(row.kg)} kg</span>
        <button type="button" class="fit-step" aria-label=${t("fitness.strength.moreKg")} @click=${() => void workout.adjustKg(1)}><lc-icon name="plus" size="16"></lc-icon></button>
      </span>
      <span class="fit-step-times">×</span>
      <span class="fit-step-group">
        <button type="button" class="fit-step" aria-label=${t("fitness.strength.lessReps")} @click=${() => void workout.adjustReps(-1)}><lc-icon name="minus" size="16"></lc-icon></button>
        <span class="fit-step-value">${String(row.reps)}</span>
        <button type="button" class="fit-step" aria-label=${t("fitness.strength.moreReps")} @click=${() => void workout.adjustReps(1)}><lc-icon name="plus" size="16"></lc-icon></button>
      </span>
    </span>`;
  }

  /** @param {SetRow} row @param {number} index @param {boolean} current @param {boolean} done */
  _setRow(row, index, current, done) {
    const amount = html`<span class="fit-set-amount">${kgText(row.kg)} kg × ${String(row.reps)}</span>`;
    return key(String(row.id), html`<div class=${"fit-set-row" + (current ? " current" : "") + (done ? " done" : "")}>
      <span class="fit-set-number">${String(index + 1)}</span>
      ${current ? this._steppers(row) : amount}
      ${done ? html`<span class="fit-set-check"><lc-icon name="check" size="20"></lc-icon></span>` : nothing}
    </div>`);
  }

  render() {
    const session = workout.session.value;
    const view = workout.strengthView();
    if (session === null || session.kind !== "strength" || view === null)
      return html`<div class="fit-place"><div class="fit-body"><p class="fit-quiet">${t("fitness.strength.none")}</p></div></div>`;

    const setOf = t("fitness.strength.setOf", { set: String(view.setNumber), sets: String(view.setTotal) });
    const subtitle = view.last === null ? setOf : setOf + " · " + t("fitness.strength.lastWeek", { kg: kgText(view.last.kg), reps: String(view.last.reps) });
    const next = workout.nextExercise();
    return html`
      <div class="fit-place fit-strength-place">
        <div class="fit-body fit-strength-body">
          <h1 class="fit-strength-name">${view.name}</h1>
          <div class="fit-strength-sub">${subtitle}</div>

          <div class="fit-sets">
            ${view.rows.map((row, index) => this._setRow(row, index, row.index === view.current.index, row.done))}
          </div>

          ${next === null
            ? nothing
            : html`<div class="fit-next">
                <span class="fit-next-glyph"><lc-icon name="dumbbell" size="20"></lc-icon></span>
                <span class="fit-next-main">
                  <span class="fit-next-name">${t("fitness.strength.next", { exercise: next.name })}</span>
                  <span class="fit-next-detail">${t("fitness.strength.nextDetail", { sets: String(next.sets), reps: String(next.reps), kg: kgText(next.kg) })}</span>
                </span>
              </div>`}
        </div>

        <div class="fit-strength-actions">
          <button type="button" class="fit-primary" @click=${() => void workout.doneSet()}><lc-icon name="check" size="18"></lc-icon>${t("fitness.strength.doneSet")}</button>
        </div>
        ${workout.hint.value.length > 0 ? html`<div class="fit-hint" role="status">${workout.hint.value}</div>` : nothing}
      </div>
    `;
  }
}

View.register("fitness-strength", FitnessStrength);
