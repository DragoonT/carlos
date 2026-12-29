/**
 * @file The Mustache home's arranging screen: the person's apps in two columns, the rest by name
 * under them, and the dock left at the foot. A word of the person's own held for a moment follows the
 * finger as a chip while the others make room; a keyboard moves, removes and adds through the same
 * buttons. Every change goes to carlOS at once through the arranging controller.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import home from "../controllers/home.js";
import arrange from "../controllers/arrange.js";
import { LIFT_MS, attachHold } from "@carlos/ui/home/hold.js";
import { mark } from "../lib/marks.js";
import { moveLocal, placeAt } from "../lib/arrange.js";
import { t } from "../lib/words.js";

/** @import { Point } from "@carlos/ui/home/hold.js" */

/** The app under the finger: where it was, where it would go, and the finger. @typedef {{ id: string, from: number, to: number, at: Point }} Drag */

const EDGE_PX = 48;

const CROSS = html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>`;
const PLUS = html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>`;
const CHECK = html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`;

class HomeArrange extends View {
  /** @type {Drag | null} */
  _drag = null;
  _focus = "";

  _frame = 0;

  connected() {
    this.$own(attachHold(this, {
      item: (target) => target.closest(".mh-arrange-main[data-id]"),
      delay: () => LIFT_MS,
      held: () => undefined,
      lifted: (item, point) => this._lift(/** @type {HTMLElement} */ (item).dataset.id ?? "", point),
      moved: (point) => {
        if (this._drag === null) return;
        this._drag.at = point;
        this._updatePlace();
        void this.$requestUpdate();
      },
      dropped: () => this._end(true),
      cancelled: () => this._end(false),
    }));
    const escape = (/** @type {KeyboardEvent} */ event) => {
      if (event.key !== "Escape" || this._drag !== null) return;
      event.preventDefault();
      event.stopPropagation();
      arrange.done();
    };
    document.addEventListener("keydown", escape);
    this.$own(() => {
      document.removeEventListener("keydown", escape);
      if (this._frame !== 0) cancelAnimationFrame(this._frame);
    });
    this.addEventListener("keydown", (/** @type {KeyboardEvent} */ event) => this._keys(event));
    return null;
  }

  updated() {
    const id = this._focus;
    if (id.length === 0) return;
    const button = [...this.querySelectorAll(".mh-arrange-main")].find((element) => element.getAttribute("data-id") === id);
    if (button instanceof HTMLElement) {
      this._focus = "";
      if (document.activeElement !== button) button.focus();
    }
  }

  /** @param {string} id @param {Point} at */
  _lift(id, at) {
    const from = arrange.pinned.peek().findIndex((app) => app.id === id);
    if (from < 0) return false;
    this._drag = { id, from, to: from, at };
    const tick = () => {
      this._frame = 0;
      if (this._drag === null) return;
      this._edgeScroll(this._drag);
      this._updatePlace();
      this._frame = requestAnimationFrame(tick);
    };
    this._frame = requestAnimationFrame(tick);
    void this.$requestUpdate();
    return true;
  }

  /** The finger let go: the app stays where it was shown, or goes back. @param {boolean} keep */
  _end(keep) {
    const drag = this._drag;
    if (drag === null) return;
    this._drag = null;
    if (keep && drag.to !== drag.from) arrange.move(drag.id, drag.to);
    void this.$requestUpdate();
  }

  /** @param {Drag} drag */
  _edgeScroll(drag) {
    const scroll = this.querySelector(".mh-arrange");
    if (!(scroll instanceof HTMLElement)) return;
    const box = scroll.getBoundingClientRect();
    const top = scroll.scrollTop;
    if (drag.at.y < box.top + EDGE_PX) scroll.scrollTop = Math.max(0, top - 10);
    else if (drag.at.y > box.bottom - EDGE_PX) scroll.scrollTop = Math.min(scroll.scrollHeight - scroll.clientHeight, top + 10);
  }

  _updatePlace() {
    const drag = this._drag;
    if (drag === null) return;
    const list = this.querySelector(".mh-arrange-pinned");
    if (!(list instanceof HTMLElement)) return;
    const boxes = [...list.querySelectorAll(".mh-arrange-slot:not(.mh-arrange-placeholder)")].map((element) => element.getBoundingClientRect());
    const to = placeAt(boxes, drag.at.x, drag.at.y);
    if (to === drag.to) return;
    drag.to = to;
    void this.$requestUpdate();
  }

  /** @param {KeyboardEvent} event */
  _keys(event) {
    if (this._drag !== null) return;
    const target = event.target instanceof Element ? event.target.closest(".mh-arrange-main[data-id]") : null;
    if (!(target instanceof HTMLElement)) return;
    const id = target.dataset.id ?? "";
    const pinned = arrange.pinned.peek();
    const at = pinned.findIndex((app) => app.id === id);
    if (at < 0) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      if (at > 0) {
        this._focus = id;
        arrange.move(id, at - 1);
      }
    } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      if (at < pinned.length - 1) {
        this._focus = id;
        arrange.move(id, at + 1);
      }
    } else if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      const next = pinned[at + 1] ?? pinned[at - 1];
      if (next !== undefined) this._focus = next.id;
      arrange.remove(id);
    }
  }

  render() {
    const language = home.language.value;
    const options = home.options.value;
    const marks = options.marks === "glyph" || options.marks === "plain" ? options.marks : "square";
    const drag = this._drag;
    const pinned = drag !== null ? moveLocal(arrange.pinned.value, drag.id, drag.to) : arrange.pinned.value;
    const others = arrange.others.value;
    const lifted = drag !== null ? arrange.pinned.value.find((app) => app.id === drag.id) ?? null : null;
    return html`<div class="mh-arrange">
      <div class="mh-top">
        <h1 class="mh-hi">${t(language, "arrange.title")}</h1>
        <button type="button" class="mh-done" @click=${() => arrange.done()}>${CHECK}${t(language, "arrange.done")}</button>
      </div>
      <p class="mh-say">${t(language, "arrange.caption")}</p>
      <div class="mh-arrange-list mh-arrange-pinned">
        ${pinned.map((app, index) => app.id === drag?.id
          ? key("place:" + app.id, html`<div class="mh-arrange-slot mh-arrange-item mh-arrange-placeholder" aria-hidden="true"></div>`)
          : key(app.id, html`<div class="mh-arrange-slot mh-arrange-item" data-id=${app.id}>
              <button type="button" class="mh-arrange-main" data-id=${app.id}
                aria-label=${t(language, "arrange.place", { name: app.name, n: index + 1, total: pinned.length })}
                aria-description=${t(language, "arrange.how")}>
                ${mark(app, marks)}<span class="mh-name">${app.name}</span>
              </button>
              <button type="button" class="mh-arrange-end" aria-label=${t(language, "arrange.remove", { name: app.name })}
                @click=${() => arrange.remove(app.id)}>${CROSS}</button>
            </div>`))}
      </div>
      <h2 class="mh-rest">${t(language, "arrange.rest")}</h2>
      <div class="mh-arrange-list mh-arrange-others">
        ${others.map((app) => key(app.id, html`<div class="mh-arrange-slot mh-arrange-item" data-id=${app.id}>
          ${mark(app, marks)}<span class="mh-name">${app.name}</span>
          <button type="button" class="mh-arrange-end" aria-label=${t(language, "arrange.add", { name: app.name })}
            @click=${() => arrange.add(app.id)}>${PLUS}</button>
        </div>`))}
      </div>
      ${lifted === null || drag === null ? nothing : html`<div class="mh-lift" aria-hidden="true" style=${"left:" + drag.at.x + "px;top:" + drag.at.y + "px"}>
        ${mark(lifted, marks)}<span class="mh-name">${lifted.name}</span>
      </div>`}
    </div>`;
  }
}

View.register("home-arrange", HomeArrange);
