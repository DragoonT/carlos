/**
 * @file Carlos's rewrite in the keys' place, so the keyboard keeps its height: the rewrite to read,
 * scrolling when it is long, or what went wrong, over the buttons to keep the text as it is or to
 * take the rewrite. A tap is the board's press to read (the keyboard view handles it).
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

class KeyboardPanel extends View.props({
  phase: T.string({ defaultValue: "closed" }),
  proposal: T.string({ defaultValue: "" }),
  problem: T.string({ defaultValue: "" }),
  detail: T.string({ defaultValue: "" }),
  unchanged: T.boolean({ defaultValue: false }),
}) {
  _text() {
    if (this.phase === "asking") return html`<p class="panel-wait">${t("keyboard.assist.asking")}</p>`;
    if (this.phase === "failed")
      return html`<p class="panel-problem">${t("keyboard.assist.problem." + (this.problem === "" ? "model" : this.problem))}</p>
        ${this.detail !== "" ? html`<p class="panel-detail">${this.detail}</p>` : ""}`;
    return html`<p class="panel-proposal">${this.proposal}</p>
      ${this.unchanged ? html`<p class="panel-note">${t("keyboard.assist.same")}</p>` : ""}`;
  }

  render() {
    const use = this.phase === "ready" && !this.unchanged;
    const again = this.phase === "failed" && this.problem === "model";
    return html`<div class="panel" role="group" aria-label=${t("keyboard.assist.title")}>
      <div class="panel-text" aria-live="polite">${this._text()}</div>
      <div class="panel-buttons">
        <button type="button" tabindex="-1" class="panel-keep" data-assist="keep">${t("keyboard.assist.keep")}</button>
        ${use ? html`<button type="button" tabindex="-1" class="panel-use" data-assist="use">${t("keyboard.assist.use")}</button>` : ""}
        ${again ? html`<button type="button" tabindex="-1" class="panel-use" data-assist="again">${t("keyboard.assist.again")}</button>` : ""}
      </div>
    </div>`;
  }
}

View.register("carlos-keyboard-panel", KeyboardPanel);
