/**
 * @file Rest between strength sets: the countdown large, how long the rest is, the next set and its
 * weight, +30 s and Skip. At zero it vibrates and goes back to the strength screen.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import workout from "../controllers/workout.js";
import { clockText } from "../lib/format.js";
import { kgText } from "../lib/strength.js";

class FitnessRest extends View {
  static icons = ["skip-forward"];

  render() {
    const resting = workout.resting.value;
    if (resting === null)
      return html`<div class="fit-place"><div class="fit-body"><p class="fit-quiet">${t("fitness.rest.none")}</p></div></div>`;

    return html`
      <div class="fit-place fit-rest-place">
        <div class="fit-body fit-rest-body">
          <div class="fit-rest-clock">${clockText(workout.restLeft())}</div>
          <div class="fit-rest-left">${t("fitness.rest.left", { time: clockText(resting.total) })}</div>

          <div class="fit-rest-next">
            <div class="fit-label">${t("fitness.rest.next", { exercise: resting.next.name, set: String(resting.next.set) })}</div>
            <div class="fit-rest-amount">${kgText(resting.nextKg)} kg × ${String(resting.nextReps)}</div>
          </div>
        </div>

        <div class="fit-rest-actions">
          <button type="button" class="fit-secondary" @click=${() => workout.addRest()}>${t("fitness.rest.more")}</button>
          <button type="button" class="fit-secondary" @click=${() => void workout.skipRest()}>${t("fitness.rest.skip")}</button>
        </div>
      </div>
    `;
  }
}

View.register("fitness-rest", FitnessRest);
