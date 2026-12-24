/**
 * @file The keyboard's line: the text being typed around the caret, in a field of the keyboard's
 * own, always in the same place and size whatever the app's own field looks like. A password shows
 * as dots and an empty field its own label. A text longer than the line scrolls to keep the caret in
 * view, with "…" at its start while some of it is hidden there. It also says where in its text a
 * point is, for the finger that puts the caret there (`carlos-keyboard`). While translation is on, the line ends with a chip naming the two languages; a tap
 * swaps them.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { nearestStop, scrollForCaret } from "../lib/keyboard.js";

/** @import { FieldText } from "../lib/field-text.js" */

export class KeyboardLine extends View.props({
  text: /** @type {import("@lightstart/light/types").TypeDefinition<FieldText | null>} */ (T.object({ attribute: false, defaultValue: null })),
  chip: /** @type {import("@lightstart/light/types").TypeDefinition<{ from: string, to: string } | null>} */ (T.object({ attribute: false, defaultValue: null })),
  state: T.string({ defaultValue: "" }),
}) {
  static $methodHooks = true;

  /** @type {boolean} */
  _wider = false;

  updated() {
    const view = /** @type {HTMLElement | null} */ (this.$(".line-view"));
    const caret = /** @type {HTMLElement | null} */ (this.$(".line-caret, .line-selected"));
    if (view !== null && caret !== null) view.scrollLeft = scrollForCaret(view.scrollLeft, caret.offsetLeft, view.clientWidth);
    const wider = view !== null && view.scrollLeft > 0;
    if (wider === this._wider) return;
    this._wider = wider;
    void this.$requestUpdate();
  }

  /**
   * Where the caret can stand in the text shown, from the text's left, and which of those it is at
   * (the start of what is selected); null while there is no text.
   * @returns {{ stops: number[], at: number } | null}
   */
  measure() {
    const run = this.$(".line-run");
    if (this.text === null || !(run instanceof HTMLElement)) return null;
    const left = run.getBoundingClientRect().left;
    const range = document.createRange();
    const characters = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const stops = [0];
    let at = 0;
    for (const part of [".line-text", ".line-selected", ".line-after"]) {
      for (const node of this.$(part)?.childNodes ?? []) {
        if (!(node instanceof Text)) continue;
        for (const { index, segment } of characters.segment(node.data)) {
          range.setStart(node, index);
          range.setEnd(node, index + segment.length);
          stops.push(range.getBoundingClientRect().right - left);
        }
      }
      if (part === ".line-text") at = stops.length - 1;
    }
    return { stops, at };
  }

  /**
   * The stop nearest a point on the screen, as the line is scrolled now.
   * @param {ReadonlyArray<number>} stops
   * @param {number} x
   * @returns {number}
   */
  stopAt(stops, x) {
    return nearestStop(stops, x - (this.$(".line-run")?.getBoundingClientRect().left ?? 0));
  }

  /** How far a point is from the nearer end of the text in view, less than nothing past it. @param {number} x @returns {number} */
  fromEnd(x) {
    const view = this.$(".line-view")?.getBoundingClientRect();
    return view === undefined ? Infinity : Math.min(x - view.left, view.right - x);
  }

  _chip() {
    const chip = this.chip;
    if (chip === null) return "";
    if (this.state === "failed")
      return html`<button type="button" tabindex="-1" class="line-chip failed" data-translate-retry="true">${t("keyboard.translate.failed")}</button>`;
    return html`<button type="button" tabindex="-1" class=${"line-chip" + (this.state === "waiting" ? " waiting" : "")} data-translate-swap="true" aria-label=${t("keyboard.translate.swap", { from: chip.from, to: chip.to })}><span>${chip.from}</span><lc-icon name="os-chevron"></lc-icon><span>${chip.to}</span></button>`;
  }

  render() {
    const text = this.text;
    if (text === null) return html`<div class="line" aria-hidden="true"><div class="line-box">${this._chip()}</div></div>`;
    const empty = text.before === "" && text.selected === "" && text.after === "";
    return html`
      <div class="line" aria-hidden="true">
        <div class="line-box">
          ${this._wider ? html`<span class="line-more">…</span>` : ""}
          <span class="line-view"><span class="line-run">
            <span class="line-text">${text.before}</span>
            ${text.selected !== "" ? html`<span class="line-selected">${text.selected}</span>` : html`<span class="line-caret"></span>`}
            ${empty && text.label !== "" ? html`<span class="line-label">${text.label}</span>` : html`<span class="line-after">${text.after}</span>`}
          </span></span>
          ${this._chip()}
        </div>
      </div>
    `;
  }
}

View.register("carlos-keyboard-line", KeyboardLine);
