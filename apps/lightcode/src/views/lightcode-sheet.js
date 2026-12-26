import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import drive from "../controllers/drive.js";
import sessions from "../controllers/sessions.js";
import { CHOICES_SHOWN, choicesFrom } from "../lib/drive.js";
import { agentName, projectOf, recordOf, sessionRouteKey, stringOf } from "../lib/sessions.js";

/** @import { Offer } from "../lib/drive.js" */
/** @import { SessionSummary } from "../lib/sessions.js" */

class LightcodeSheet extends View.props({
  session: T.object(),
  where: T.string({ defaultValue: "" }),
}) {
  /** @param {Offer} offer @param {string} value @param {() => void} open */
  _row(offer, value, open) {
    return html`<lc-button class="lc-offer" flat ?disabled=${drive.busy.value} @click=${open}>
      <span class="lc-offername">${offer.title}</span>
      <span class="lc-offerval">${value}</span>
      <lc-icon name="chevron-right" size="15"></lc-icon>
    </lc-button>`;
  }

  /** @param {Offer} offer */
  _action(offer) {
    return html`<lc-button class="lc-offer" flat ?disabled=${drive.busy.value} @click=${() => drive.act(offer)}>
      <span class="lc-offername">${offer.title}${offer.detail.length > 0 ? html`<span class="lc-offersub">${offer.detail}</span>` : nothing}</span>
    </lc-button>`;
  }

  /** @param {SessionSummary} session */
  _rows(session) {
    const offers = drive.offers.value;
    if (offers === null) return html`<p class="lc-scap">This session offers nothing now.</p>`;
    return html`
      ${offers.settings.length > 0 ? html`<div class="lc-offers">${offers.settings.map((offer) => this._row(offer, offer.value, () => drive.openSetting(offer)))}</div>` : nothing}
      ${offers.pages.length > 0
        ? html`<div class="lc-offers">${offers.pages.map((offer) => this._row(offer, offer.detail || offer.value, () => drive.openPage(session.computer, sessionRouteKey(session), offer)))}</div>`
        : nothing}
      ${offers.actions.length > 0 ? html`<div class="lc-offers">${offers.actions.map((offer) => this._action(offer))}</div>` : nothing}`;
  }

  /** @param {Offer} offer */
  _choices(offer) {
    const choices = drive.choices.value;
    const search = drive.search.value;
    const searched = search.length > 0 || (choices !== null && choices.length > CHOICES_SHOWN);
    return html`
      ${searched
        ? html`<lc-input
            class="lc-waitinput"
            placeholder="Search"
            ariaLabel=${"Search " + offer.title}
            .value=${search}
            @input=${(event) => {
              const detail = recordOf(/** @type {CustomEvent<{ value: string }>} */ (/** @type {unknown} */ (event)).detail);
              drive.searchChoices(offer, detail !== null ? stringOf(detail["value"]) : "");
            }}
          ></lc-input>`
        : nothing}
      ${choices === null
        ? html`<p class="lc-scap">Loading…</p>`
        : choices.length === 0 && drive.sheetError.value.length === 0
          ? html`<p class="lc-scap">${search.length > 0 ? "Nothing matches." : "This agent has nothing to choose here."}</p>`
          : html`<div class="lc-offers lc-choices">
              ${choicesFrom(choices, offer.value).map(
                (choice) => html`<lc-button class="lc-offer" flat ?disabled=${drive.busy.value} aria-current=${choice.value === offer.value ? "true" : "false"} @click=${() => drive.choose(offer, choice)}>
                  <span class="lc-offername">${choice.label}${choice.detail.length > 0 && choice.detail !== "now" ? html`<span class="lc-offersub">${choice.detail}</span>` : nothing}</span>
                  ${choice.value === offer.value ? html`<lc-icon name="check" size="18"></lc-icon>` : nothing}
                </lc-button>`,
              )}
            </div>`}`;
  }

  render() {
    const sheet = drive.sheet.value;
    const session = /** @type {SessionSummary | null} */ (/** @type {unknown} */ (this.session ?? null));
    if (sheet === null || session === null) return nothing;
    const compact = sessions.compact.value;
    const title = sheet.view === "rows" ? "Session" : sheet.view === "choices" ? sheet.offer.title : sheet.title;
    const kind = [agentName(session.agent), projectOf(session), this.where].filter((part) => part.length > 0).join(" · ");
    const error = drive.sheetError.value;
    return html`<carlos-sheet class="lc-waitpanel" ?open=${true} ?grip=${compact} @close=${() => drive.closeSheet()}>
      <div class="lc-waitsheet lc-drive" role="dialog" aria-label=${title}>
        <div class="lc-skind"><lc-icon name="terminal" size="14"></lc-icon><span>${kind}</span></div>
        <div class="lc-stitle">${title}</div>
        ${sheet.view === "rows"
          ? this._rows(session)
          : sheet.view === "choices"
            ? this._choices(sheet.offer)
            : html`<p class="lc-scap">${sheet.ask}</p>
                <div class="lc-sacts">
                  <lc-button primary class="lc-confirm" size=${compact ? "lg" : "md"} ?disabled=${drive.busy.value} @click=${() => void drive.apply(sheet.text)}>${sheet.title}</lc-button>
                  <lc-button size=${compact ? "lg" : "md"} ?disabled=${drive.busy.value} @click=${() => drive.closeSheet()}>Cancel</lc-button>
                </div>`}
        ${error.length > 0 ? html`<div class="lc-waitnote error" role="alert">${error}</div>` : nothing}
      </div>
    </carlos-sheet>`;
  }
}

View.register("lightcode-sheet", LightcodeSheet);
