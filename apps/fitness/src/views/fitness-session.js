/**
 * @file One workout as a row: its kind's glyph, its name and when it was, then the distance (or
 * sets) and its duration on the right. Shared by today and history.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { language, t } from "@lightstart/i18n";
import fitness from "../controllers/fitness.js";
import { kilometres, sessionDuration } from "../lib/format.js";

/** @typedef {{ id: string | number, kind: string, start: number, movingSeconds: number, meters: number }} WorkoutRow */

class FitnessSession extends View.props({
  workout: /** @type {import("@lightstart/light/types").TypeDefinition<WorkoutRow | null>} */ (T.object({ attribute: false, defaultValue: null })),
  when: T.string({ defaultValue: "" }),
}) {
  static icons = ["footprints", "person-standing", "dumbbell", "bike", "activity"];

  /** @param {string} kind @returns {string} */
  _icon(kind) {
    if (kind === "run") return "footprints";
    if (kind === "walk") return "person-standing";
    if (kind === "strength") return "dumbbell";
    if (kind === "ride") return "bike";
    return "activity";
  }

  /** @param {string} kind @returns {string} */
  _name(kind) {
    if (kind === "run" || kind === "walk" || kind === "ride" || kind === "strength") return t("fitness.kind." + kind);
    return t("fitness.kind.other");
  }

  render() {
    const workout = this.workout;
    if (workout === null) return nothing;
    const amount = workout.kind === "strength"
      ? t("fitness.sessions.count", { count: fitness.setCount(workout.id) })
      : workout.meters > 0
        ? kilometres(workout.meters, language()) + " km"
        : "";
    return html`
      <div class="fit-session" data-kind=${workout.kind}>
        <span class="fit-session-glyph"><lc-icon name=${this._icon(workout.kind)} size="20"></lc-icon></span>
        <span class="fit-session-main">
          <span class="fit-session-name">${this._name(workout.kind)}</span>
          <span class="fit-session-when">${this.when}</span>
        </span>
        <span class="fit-session-figures">
          <span class="fit-session-amount">${amount}</span>
          <span class="fit-session-duration">${sessionDuration(workout.kind, workout.movingSeconds)}</span>
        </span>
      </div>
    `;
  }
}

View.register("fitness-session", FitnessSession);
