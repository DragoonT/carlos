/**
 * @file Start: the kind to move, the last one used first and chosen, the routine a strength session
 * follows, what the run needs (a GPS fix and a heart strap), and the button that starts it.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import fitness from "../controllers/fitness.js";
import workout from "../controllers/workout.js";

const KINDS = ["run", "walk", "ride", "strength", "other"];

class FitnessStart extends View {
  static icons = ["map-pin", "heart-pulse", "play", "chevron-right"];

  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  routinesOpen = signal(false);

  /** @returns {string[]} */
  _order() {
    const last = fitness.lastKind();
    const first = KINDS.includes(last) ? last : "run";
    return [first, ...KINDS.filter((entry) => entry !== first)];
  }

  async _start() {
    const kind = workout.chosenKind.value;
    if (kind === "strength" && workout.chosenRoutineRow() === null) {
      this.routinesOpen.value = true;
      return;
    }
    if (await workout.begin(kind)) navigate(kind === "strength" ? "/strength" : "/run");
  }

  /** @param {string} kind */
  _choose(kind) {
    workout.choose(kind);
    if (kind === "strength" && workout.chosenRoutineRow() === null) this.routinesOpen.value = true;
  }

  /** @param {string} kind */
  _row(kind) {
    const chosen = workout.chosenKind.value === kind;
    const routine = kind === "strength" ? workout.chosenRoutineRow() : null;
    const subtitle = routine === null
      ? ""
      : routine.name + " · " + t("fitness.plans.exercises", { count: Array.isArray(routine.exercises) ? routine.exercises.length : 0 });
    return key(kind, html`
      <button type="button" class="fit-kind${chosen ? " chosen" : ""}" data-kind=${kind} @click=${() => this._choose(kind)}>
        <span class="fit-kind-name">${t("fitness.kind." + kind)}</span>
        ${kind === fitness.lastKind() ? html`<span class="fit-kind-last">${t("fitness.start.lastUsed")}</span>` : nothing}
        ${subtitle.length > 0 ? html`<span class="fit-kind-sub">${subtitle}</span>` : nothing}
      </button>
    `);
  }

  render() {
    const kind = workout.chosenKind.value;
    const system = workout.system.value;
    const heart = workout.heart.value;
    const accuracy = workout.accuracy.value;
    const routine = workout.chosenRoutineRow();
    const startLabel = t("fitness.start.start", { kind: t("fitness.kind." + kind).toLocaleLowerCase() });
    return html`
      <div class="fit-place fit-start-place">
        <div class="fit-body fit-start-body">
          <div class="fit-kinds">${this._order().map((entry) => this._row(entry))}</div>

          ${kind === "strength"
            ? html`<button type="button" class="fit-need fit-routine-pick" @click=${() => { this.routinesOpen.value = true; }}>
                <span class="fit-need-glyph"><lc-icon name="dumbbell" size="20"></lc-icon></span>
                <span class="fit-need-main">
                  <span class="fit-need-name">${t("fitness.start.routine")}</span>
                  <span class="fit-need-detail">${routine === null ? t("fitness.start.chooseRoutine") : routine.name}</span>
                </span>
                <span class="fit-need-value"><lc-icon name="chevron-right" size="18"></lc-icon></span>
              </button>`
            : nothing}

          <section class="fit-needs">
            <h2 class="fit-label">${t("fitness.start.needs")}</h2>
            ${kind === "strength"
              ? nothing
              : html`<div class="fit-need">
                  <span class="fit-need-glyph"><lc-icon name="map-pin" size="20"></lc-icon></span>
                  <span class="fit-need-main">
                    <span class="fit-need-name">${t("fitness.start.gps")}</span>
                    <span class="fit-need-detail">${t("fitness.start.gpsDetail")}</span>
                  </span>
                  <span class="fit-need-value">${system ? (accuracy > 0 ? t("fitness.start.gpsAccuracy", { accuracy: String(Math.round(accuracy)) }) : t("fitness.start.gpsReady")) : t("fitness.start.gpsFinding")}</span>
                </div>`}
            <div class="fit-need">
              <span class="fit-need-glyph"><lc-icon name="heart-pulse" size="20"></lc-icon></span>
              <span class="fit-need-main">
                <span class="fit-need-name">${t("fitness.start.heart")}</span>
                <span class="fit-need-detail">${t("fitness.start.heartDetail")}</span>
              </span>
              ${heart === null
                ? html`<button type="button" class="fit-need-action" @click=${() => void workout.pickStrap()}>${t("fitness.start.add")}</button>`
                : html`<button type="button" class="fit-need-action" @click=${() => void workout.pickStrap()}>
                    ${heart.battery === undefined ? heart.name : t("fitness.start.heartBattery", { name: heart.name, battery: String(Math.round(heart.battery)) })}
                  </button>`}
            </div>
          </section>

          ${system ? nothing : html`<p class="fit-quiet">${t("fitness.start.noLock")}</p>`}

          <button type="button" class="fit-primary fit-start-button" @click=${() => this._start()}>
            <lc-icon name="play" size="18"></lc-icon>${startLabel}
          </button>
        </div>

        <carlos-sheet ?open=${this.routinesOpen.value} title=${t("fitness.start.chooseRoutine")}
          @close=${() => { this.routinesOpen.value = false; }}>
          <div class="fit-routines">
            ${fitness.routines.value.length === 0
              ? html`<p class="fit-quiet">${t("fitness.plans.empty")}</p>`
              : fitness.routines.value.map((entry) => key(String(entry.id), html`
                  <lc-list-row label=${entry.name}
                    hint=${t("fitness.plans.exercises", { count: Array.isArray(entry.exercises) ? entry.exercises.length : 0 })}
                    ?selected=${String(workout.chosenRoutine.value) === String(entry.id)}
                    @click=${() => { workout.chooseRoutine(String(entry.id)); this.routinesOpen.value = false; }}></lc-list-row>
                `))}
          </div>
        </carlos-sheet>
      </div>
    `;
  }
}

View.register("fitness-start", FitnessStart);
