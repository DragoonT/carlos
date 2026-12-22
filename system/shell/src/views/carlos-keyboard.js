/**
 * @file The on-screen keyboard: the line of the text being typed, the bar above the keys (tools,
 * words, logins or extra keys), the layer of keys, the key preview and the long-press alternates,
 * sliding in and out; it keeps the presses of every finger, mapping a point to a key across the
 * rows, and wires them to the keyboard controller. Carlos's rewrite takes the bar and the keys'
 * place while it is open; translation's chip sits in the line and its tool in the bar.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { withPointerDrag } from "@lightstart/components/mixins/pointer-drag.js";
import assist from "../controllers/keyboard-assist.js";
import keyboard from "../controllers/keyboard.js";
import keyboardLook from "../controllers/keyboard-look.js";
import translate from "../controllers/keyboard-translate.js";
import { CARET_STEP, REPEAT_DELAY, REPEAT_EVERY, VARIANT_DELAY } from "../lib/keyboard.js";
import { attachKeyboardSlide } from "../attach/keyboard-slide.js";
import { boxAt, keyOf, nearestBox, popupOver, previewOver } from "../lib/keyboard-board.js";

/** @import { Box, Key, Rect } from "../lib/keyboard-board.js" */
/** @import { Preview } from "./carlos-keyboard-preview.js" */
/** @import { Popup } from "./carlos-keyboard-variants.js" */

/**
 * A finger on the keyboard. On the space bar, where it landed and how many characters its slide has
 * moved the caret (a slide types no space).
 * @typedef {{ id: number, key: Key, timer: number | null, preview: Preview | null, popup: Popup | null, origin: number, steps: number, boxes: Box[], host: Rect }} Press
 */

const KeyboardBase = View.createClass("carlos-keyboard", { mixins: [withPointerDrag({ multiple: true })] });

class KeyboardView extends KeyboardBase {
  static $trackRender = true;
  static $methodHooks = true;

  /** @type {Map<number, Press>} */
  _presses = new Map();
  /** @type {{ to: (shown: boolean) => void, stop: () => void } | null} */
  _slide = null;
  _lastShown = false;

  connected() {
    this.classList.add("keyboard");
    this.id = "keyboard";
    this.hidden = !keyboard.shown.value;
    this._lastShown = keyboard.shown.value;
    const slide = attachKeyboardSlide(this);
    this._slide = slide;
    this.$own(() => {
      this._clearPresses();
      slide.stop();
    });
  }

  updated() {
    const shown = keyboard.shown.value;
    if (shown === this._lastShown) return;
    this._lastShown = shown;
    this._slide?.to(shown);
  }

  _paint() {
    void this.$requestUpdate();
  }

  /** @returns {Box[]} */
  _boxes() {
    /** @type {Box[]} */
    const boxes = [];
    for (const element of this.$$("button.key")) {
      const id = element.getAttribute("data-key");
      if (id === null) continue;
      const rect = element.getBoundingClientRect();
      boxes.push({ id, left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom });
    }
    return boxes;
  }

  /** @returns {Rect} */
  _hostRect() {
    const rect = this.getBoundingClientRect();
    return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
  }

  /**
   * @param {ReadonlyArray<Box>} boxes
   * @param {number} x
   * @param {number} y
   * @returns {Key | null}
   */
  _keyAt(boxes, x, y) {
    const id = nearestBox(boxes, x, y);
    if (id === null) return null;
    const key = keyOf(keyboard.board.value, id);
    if (key !== null) return key;
    return keyboard.extraRow.value.find((one) => one.id === id) ?? null;
  }

  /**
   * @param {Press} press
   * @param {number} x
   * @param {number} y
   * @returns {string | null}
   */
  _variantAt(press, x, y) {
    /** @type {Box[]} */
    const boxes = [];
    for (const element of this.$$('[data-press="' + String(press.id) + '"] .variant')) {
      const id = element.getAttribute("data-char");
      if (id === null) continue;
      const rect = element.getBoundingClientRect();
      boxes.push({ id, left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom });
    }
    return boxAt(boxes, x, y);
  }

  /** @param {Press} press */
  _showPreview(press) {
    const box = press.boxes.find((one) => one.id === press.key.id);
    if (box === undefined) return;
    press.preview = { text: press.key.char ?? "", ...previewOver(box, press.host) };
    this._paint();
  }

  /** @param {Press} press */
  _showVariants(press) {
    press.timer = null;
    press.preview = null;
    const box = press.boxes.find((one) => one.id === press.key.id);
    if (box === undefined) return;
    press.popup = { ...popupOver(box, press.host, press.key.variants.length), chars: press.key.variants, over: press.key.preselect };
    this._paint();
  }

  /** @param {Press} press */
  _endPress(press) {
    this._presses.delete(press.id);
    if (press.timer !== null) {
      window.clearTimeout(press.timer);
      window.clearInterval(press.timer);
      press.timer = null;
    }
    press.preview = null;
    press.popup = null;
    this._paint();
  }

  /** @param {Press} press @param {string} char */
  _typeFrom(press, char) {
    this._endPress(press);
    keyboard.typeChar(char);
  }

  _clearPresses() {
    for (const press of this._presses.values())
      if (press.timer !== null) {
        window.clearTimeout(press.timer);
        window.clearInterval(press.timer);
      }
    this._presses.clear();
  }

  /** @param {Press} press @param {Key} key */
  _onEntry(press, key) {
    if (press.timer !== null) {
      window.clearTimeout(press.timer);
      press.timer = null;
    }
    press.key = key;
    press.timer = key.variants.length > 0 ? window.setTimeout(() => this._showVariants(press), VARIANT_DELAY) : null;
    this._showPreview(press);
  }

  /** @param {{ x: number, y: number, event: Event, pointerId: number }} start */
  onDragStart({ x, y, event, pointerId }) {
    keyboard.pressStarted();
    if (event.target instanceof Element) {
      if (event.target.closest("[data-translate-swap]") !== null) {
        translate.swap();
        return;
      }
      if (event.target.closest("[data-translate-retry]") !== null) {
        translate.retry();
        return;
      }
      if (event.target.closest(".line") !== null) return;
      const asked = event.target.closest("[data-assist]");
      if (asked !== null) {
        const what = asked.getAttribute("data-assist");
        if (what === "use") void assist.accept();
        else if (what === "again") void assist.again();
        else assist.dismiss();
        return;
      }
      const rewrite = event.target.closest("[data-rewrite]");
      if (rewrite !== null) {
        void assist.choose(rewrite.getAttribute("data-rewrite") ?? "");
        return;
      }
      if (event.target.closest(".panel") !== null) return;
      if (event.target.closest("[data-toggle-extra]") !== null) {
        keyboard.toggleExtra();
        return;
      }
      const tool = event.target.closest("[data-tool]");
      if (tool !== null) {
        const id = tool.getAttribute("data-tool") ?? "";
        keyboard.useTool(id);
        if (id === "translate") translate.toggle();
        else if (id === "carlos") {
          translate.end();
          void assist.rewrite();
        }
        return;
      }
      if (event.target.closest("[data-tools]") !== null) {
        keyboard.pickTools();
        return;
      }
      const offer = event.target.closest("[data-offer]");
      if (offer !== null) {
        void keyboard.acceptOffer(Number(offer.getAttribute("data-offer")));
        return;
      }
    }
    for (const other of [...this._presses.values()]) {
      const char = other.key.char;
      if (char !== null && other.popup === null) this._typeFrom(other, char);
    }
    const boxes = this._boxes();
    const host = this._hostRect();
    const key = this._keyAt(boxes, x, y);
    if (key === null) return;
    const press = /** @type {Press} */ ({
      id: pointerId,
      key,
      timer: null,
      preview: null,
      popup: null,
      origin: x,
      steps: 0,
      boxes,
      host,
    });
    this._presses.set(pointerId, press);
    if (key.action === "space") {
      this._paint();
      return;
    }
    if (key.char === null) {
      keyboard.act(key.action);
      if (key.repeat)
        press.timer = window.setTimeout(() => {
          press.timer = window.setInterval(() => keyboard.act(key.action), REPEAT_EVERY);
        }, REPEAT_DELAY);

      this._paint();
      return;
    }
    this._showPreview(press);
    if (key.variants.length > 0) press.timer = window.setTimeout(() => this._showVariants(press), VARIANT_DELAY);
  }

  /** @param {{ x: number, y: number, pointerId: number }} move */
  onDragMove({ x, y, pointerId }) {
    const press = this._presses.get(pointerId);
    if (press === undefined) return;
    if (press.key.action === "space") {
      const steps = Math.trunc((x - press.origin) / CARET_STEP);
      for (; press.steps < steps; press.steps += 1) keyboard.moveCaret(false);
      for (; press.steps > steps; press.steps -= 1) keyboard.moveCaret(true);
      return;
    }
    if (press.key.char === null) return;
    if (press.popup !== null) {
      const next = this._variantAt(press, x, y);
      if (next !== press.popup.over) {
        press.popup.over = next;
        this._paint();
      }
      return;
    }
    const key = this._keyAt(press.boxes, x, y);
    if (key === null) return;
    if (key.id !== press.key.id && key.char !== null) this._onEntry(press, key);
  }

  /** @param {{ x: number, y: number, cancelled: boolean, pointerId: number }} end */
  onDragEnd({ x, y, cancelled, pointerId }) {
    const press = this._presses.get(pointerId);
    if (press === undefined) return;
    if (press.key.action === "space") {
      const slid = press.steps !== 0 || Math.abs(x - press.origin) >= CARET_STEP;
      this._endPress(press);
      if (!cancelled && !slid) keyboard.typeSpace();
      return;
    }
    if (cancelled || press.key.char === null) {
      this._endPress(press);
      return;
    }
    if (press.popup !== null) {
      const choice = this._variantAt(press, x, y) ?? press.popup.over;
      const key = this._keyAt(press.boxes, x, y);
      if (choice !== null) this._typeFrom(press, choice);
      else if (key !== null && key.id === press.key.id) this._typeFrom(press, press.key.char);
      else this._endPress(press);
      return;
    }
    this._typeFrom(press, press.key.char);
  }

  render() {
    if (keyboardLook.shown.value !== null) return html`<carlos-keyboard-package></carlos-keyboard-package>`;
    const shown = keyboard.shown.value;
    const offers = keyboard.offers.value;
    const bar = keyboard.bar.value;
    const terminal = keyboard.terminal.value;
    const rewriting = assist.phase.value !== "closed";
    const presses = [...this._presses.values()];
    const down = presses.map((press) => press.key.id);
    const previews = presses.flatMap((press) => (press.preview === null ? [] : [press.preview]));
    const popups = presses.flatMap((press) => {
      const popup = press.popup;
      if (popup === null) return [];
      return [{ id: press.id, left: popup.left, bottom: popup.bottom, chars: popup.chars, over: popup.over }];
    });
    return html`
      <carlos-keyboard-line .text=${keyboard.line.value} .chip=${translate.on.value ? translate.names.value : null} .state=${translate.failed.value ? "failed" : translate.asking.value ? "waiting" : ""}></carlos-keyboard-line>
      ${rewriting
        ? html`<carlos-keyboard-rewrite .kind=${assist.kind.value}></carlos-keyboard-rewrite>`
        : bar === "extra"
          ? html`<carlos-keyboard-extra .toggle=${!terminal} .on=${true} .keys=${keyboard.extraRow.value} .down=${down}></carlos-keyboard-extra>`
          : bar === "tools"
            ? html`<carlos-keyboard-tools .tools=${keyboard.tools.value}></carlos-keyboard-tools>`
            : html`<carlos-keyboard-strip .offers=${offers} .logins=${keyboard.logins.value} .shown=${shown} .toggle=${!terminal} .fix=${keyboard.fix.value}></carlos-keyboard-strip>`}
      ${rewriting
        ? html`<carlos-keyboard-panel .phase=${assist.phase.value} .proposal=${assist.proposal.value} .problem=${assist.problem.value} .detail=${assist.detail.value} .unchanged=${assist.unchanged.value}></carlos-keyboard-panel>`
        : html`<carlos-keyboard-board .rows=${keyboard.board.value} .down=${down}></carlos-keyboard-board>`}
      <carlos-keyboard-preview .items=${previews}></carlos-keyboard-preview>
      <carlos-keyboard-variants .items=${popups}></carlos-keyboard-variants>
    `;
  }
}

View.register("carlos-keyboard", KeyboardView);
