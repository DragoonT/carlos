/**
 * @file The carry's drawing: the mustache above the finger, the ring around the pointed thing, the
 * outline left in the bar in its place, and the dim with one line over a refused thing. It takes no
 * pointer events and draws nothing while the carry is idle.
 */
import View from "@lightstart/light";
import { html, nothing, svg } from "@lightstart/light/html";
import carry from "../controllers/carry.js";
import system from "../controllers/system.js";
import { label } from "../lib/carlos-work.js";
import { ringBox } from "../lib/carry.js";
import { pointAt } from "../attach/point.js";
import { MUSTACHE } from "./carlos-boot.js";

class CarlosCarry extends View {
  connected() {
    carry.usePointer((aim, ask) => pointAt(aim, ask));
    this.$own(() => carry.usePointer(null));
    return null;
  }

  render() {
    const state = carry.carry.value;
    if (state.phase === "idle") return nothing;
    const thing = carry.thing.value;
    const refused = carry.refused.value;
    const mark = html`<div class="mark" style=${"transform:translate(" + state.aim.x + "px," + state.aim.y + "px) translate(-50%,-50%)"}>
      <svg viewBox="6 76 244 102" width="48" aria-hidden="true">${svg`<path d=${MUSTACHE}></path>`}</svg>
    </div>`;
    const hole = html`<div class="hole" aria-hidden="true">
      <svg viewBox="6 76 244 102" width="26" aria-hidden="true">${svg`<path d=${MUSTACHE}></path>`}</svg>
    </div>`;
    const box = thing !== null && refused === "" ? ringBox(thing.box, system.viewport()) : null;
    const ring = box !== null
      ? html`<div class="ring" style=${"transform:translate(" + box.x + "px," + box.y + "px);width:" + box.w + "px;height:" + box.h + "px"}></div>`
      : null;
    const dim = refused === ""
      ? null
      : html`<div class="refuse"><div class="refuse-line">${this._refused(refused)}</div></div>`;
    return html`<div class="carry" aria-hidden="true">${dim}${ring}${hole}${mark}</div>`;
  }

  /** @param {"" | "secret" | "private"} refused @returns {string} */
  _refused(refused) {
    return refused === "secret" ? label("carlos.carrySecret", "I never read a secret") : label("carlos.carryPrivate", "I never read a private tab");
  }
}

View.register("carlos-carry", CarlosCarry);
