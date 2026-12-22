/**
 * @file The phone's bar (design/GUIDELINES.md, "The navigation bar"), Windows Phone's order with
 * carlOS's mark: Back (held, the switcher; with the keyboard up, it closes the keyboard), the
 * mustache (Start; tapped twice, or once on the home itself, the switcher) and Search. A swipe up from the bar opens the
 * switcher too. A finger landing on a button gives a short vibration on carlOS, as on Android.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { withPointerDrag } from "@lightstart/components/mixins/pointer-drag.js";
import keyboard from "../controllers/keyboard.js";
import windows from "../controllers/windows.js";
import { HOLD_MS, held, homeOpensSwitcher, secondTap, swipedUp } from "../lib/navbar.js";
import start from "../controllers/start.js";
import device from "../controllers/device.js";
import carlos from "../controllers/carlos.js";
import carlosAi from "../controllers/carlos-ai.js";
import carry from "../controllers/carry.js";
import system from "../controllers/system.js";

const NavBarBase = View.createClass("carlos-navbar", { mixins: [withPointerDrag({})] });

class NavBar extends NavBarBase {
  static $trackRender = true;
  static $methodHooks = true;

  /** @type {{ at: number } | null} */
  _press = null;
  /** @type {{ x: number, y: number }} */
  _at = { x: 0, y: 0 };
  /** @type {ReturnType<typeof setTimeout> | null} */
  _hold = null;
  _consumed = false;
  _carlos = false;
  /** @type {number | null} */
  _lastHome = null;

  connected() {
    this.$own(() => this._cancelHold());
    return null;
  }

  _cancelHold() {
    if (this._hold === null) return;
    clearTimeout(this._hold);
    this._hold = null;
  }

  /** The carry's view: the layout screen and the bar's own height, both in layout pixels. @returns {{ height: number, bar: number }} */
  _carryView() {
    const view = system.viewport();
    return { height: view.height, bar: this.getBoundingClientRect().height / view.zoom };
  }

  /** The mustache back in the bar: nothing was asked, so nothing is said about it. @returns {void} */
  _putBack() {
    carry.cancel();
    carlos.cancel();
    if (carlos.phase.peek() === "cancelled") carlos.dismiss();
  }

  /** @param {number} x @param {number} y @returns {{ x: number, y: number }} */
  _layoutAt(x, y) {
    const { zoom } = system.viewport();
    return { x: x / zoom, y: y / zoom };
  }

  /** @param {{ event: Event, x: number, y: number }} start */
  onDragStart({ event, x, y }) {
    this._press = { at: event.timeStamp };
    this._at = { x, y };
    this._consumed = false;
    const target = event.target instanceof Element ? event.target.closest("button") : null;
    if (target !== null) device.tap();
    if (target?.dataset.nav === "back" && !keyboard.shown.value)
      this._hold = setTimeout(() => {
        this._hold = null;
        this._consumed = true;
        void windows.switcher();
      }, HOLD_MS);
    else if (target?.dataset.nav === "home" && carlosAi.enabled.value)
      this._hold = setTimeout(() => {
        this._hold = null;
        this._carlos = true;
        carry.lift(this._layoutAt(this._at.x, this._at.y));
        carlos.startListening();
        void device.vibrate("tap");
      }, HOLD_MS);
  }

  /** @param {{ x: number, y: number, dx: number, dy: number }} move */
  onDragMove({ x, y, dx, dy }) {
    this._at = { x, y };
    if (this._carlos) {
      carry.move(this._layoutAt(x, y), this._carryView());
      return;
    }
    if (this._consumed || this._press === null) return;
    if (!swipedUp(dx, dy)) return;
    this._cancelHold();
    this._consumed = true;
    void windows.switcher();
  }

  /** @param {{ x: number, y: number, cancelled: boolean }} end */
  onDragEnd({ x, y, cancelled }) {
    const press = this._press;
    const listening = this._carlos;
    this._press = null;
    this._carlos = false;
    this._cancelHold();
    if (listening) {
      if (!cancelled) carry.move(this._layoutAt(x, y), this._carryView());
      if (cancelled || carry.end() === "cancel") this._putBack();
      else void carlos.stopListening();
      return;
    }
    if (cancelled || press === null || this._consumed || held(press.at, performance.now())) return;
    const target = document.elementFromPoint(x, y)?.closest("carlos-navbar button");
    if (target instanceof HTMLElement) this._tap(target.dataset.nav ?? "", performance.now());
  }

  /** @param {CustomEvent<{ id: string, keyed: boolean }>} event */
  _keyboard(event) {
    if (!event.detail.keyed) return;
    this._tap(event.detail.id, event.timeStamp);
  }

  /**
   * @param {string} which
   * @param {number} now
   */
  _tap(which, now) {
    if (which === "back") windows.back();
    else if (which === "home") {
      if (homeOpensSwitcher({
        app: windows.front.value !== null,
        search: document.querySelector("carlos-search:not([hidden])") !== null,
        quick: document.querySelector("#quicksettings.open") !== null,
        switcher: document.querySelector("#switcher:not([hidden])") !== null,
        list: start.listShown.value,
        locked: document.body.classList.contains("locked"),
      })) {
        this._lastHome = null;
        void windows.switcher();
        return;
      }
      if (secondTap(this._lastHome, now)) {
        this._lastHome = null;
        void windows.switcher();
        return;
      }
      this._lastHome = now;
      windows.home();
    } else if (which === "search") void this._search();
  }

  async _search() {
    const { default: search } = await import("../controllers/search.js");
    search.open();
  }

  render() {
    const carrying = carry.carry.value.phase !== "idle";
    return html`<carlos-nav-bar class=${carrying ? "carrying" : ""} ?keyboard=${keyboard.shown.value} @press=${(/** @type {CustomEvent<{ id: string, keyed: boolean }>} */ event) => this._keyboard(event)}></carlos-nav-bar>`;
  }
}

View.register("carlos-navbar", NavBar);
