/**
 * @file Plans: the person's strength routines, each opening to its exercises. New makes a routine;
 * the sheet asks for its name.
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import fitness from "../controllers/fitness.js";

class FitnessPlans extends View {
  static icons = ["plus"];

  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  creating = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  draft = signal("");

  commandItems() {
    return [{ id: "add", icon: "plus", short: t("fitness.command.add"), long: t("fitness.plans.newRoutine") }];
  }

  /** @param {CustomEvent<{ id: string }>} event */
  _command(event) {
    if (event.detail.id === "add") {
      this.draft.value = "";
      this.creating.value = true;
    }
  }

  async _create() {
    await fitness.createRoutine(this.draft.value);
    this.creating.value = false;
    this.draft.value = "";
  }

  render() {
    const routines = fitness.routines.value;
    return html`
      <div class="fit-place">
        <div class="fit-body">
          <section class="fit-section fit-plans">
            <h2 class="fit-label">${t("fitness.plans.title")}</h2>
            ${routines.length === 0
              ? html`<p class="fit-quiet">${t("fitness.plans.empty")}</p>`
              : routines.map((routine) => key(String(routine.id), html`
                  <lc-list-row href=${"/plan/" + encodeURIComponent(String(routine.id))}
                    label=${routine.name}
                    hint=${t("fitness.plans.exercises", { count: Array.isArray(routine.exercises) ? routine.exercises.length : 0 })}
                    chevron></lc-list-row>
                `))}
          </section>
        </div>
        <carlos-command-bar .items=${this.commandItems()}
          @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => this._command(event)}></carlos-command-bar>
        <carlos-sheet ?open=${this.creating.value} title=${t("fitness.plans.newRoutine")} @close=${() => { this.creating.value = false; }}>
          <div class="fit-sheet">
            <lc-input label=${t("fitness.plans.name")} .value=${this.draft.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.draft.value = event.detail.value; }}></lc-input>
          </div>
          <div slot="actions" class="fit-sheet-actions">
            <button type="button" class="fit-sheet-cancel" @click=${() => { this.creating.value = false; }}>${t("fitness.command.cancel")}</button>
            <button type="button" class="fit-sheet-save" @click=${() => this._create()}>${t("fitness.command.create")}</button>
          </div>
        </carlos-sheet>
      </div>
    `;
  }
}

View.register("fitness-plans", FitnessPlans);
