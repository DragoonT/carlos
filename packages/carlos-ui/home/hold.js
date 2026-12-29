/**
 * @file Holding and dragging on a home, one gesture for every look (docs/homes.md): a finger or a
 * mouse button kept still on an item holds it, moving after that lifts it, letting go drops it. A
 * finger that moves first scrolls, as always. The menu key and a right click hold too.
 */

/** How long a finger rests on an item before it is held. */
export const HOLD_MS = 450;
/** How long it rests to lift an item of a home that is already being arranged. */
export const LIFT_MS = 180;
/** How far a resting finger may stray. */
const STILL_PX = 10;
/** How far a held item is moved before it lifts. */
const LIFT_PX = 6;

/**
 * @typedef {{ x: number, y: number }} Point
 * @typedef {{
 *   item: (target: Element) => Element | null,
 *   delay: (item: Element) => number,
 *   held: (item: Element) => void,
 *   lifted: (item: Element, point: Point) => boolean,
 *   moved: (point: Point) => void,
 *   dropped: (point: Point) => void,
 *   cancelled: () => void,
 * }} HoldActions
 */

/**
 * Listens for the gesture on `host`. `item` answers what under a target can be held, `delay` how
 * long to rest on it, and `lifted` whether it may move at all.
 * @param {HTMLElement} host
 * @param {HoldActions} actions
 * @returns {() => void} takes the listeners down
 */
export const attachHold = (host, actions) => {
  /** @type {{ id: number, item: Element, target: EventTarget | null, from: Point, at: Point, state: "resting" | "held" | "lifted" } | null} */
  let press = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timer = null;
  let swallow = false;

  /** @param {Event} event */
  const still = (event) => {
    if (press !== null && press.state !== "resting" && event.cancelable) event.preventDefault();
  };
  const release = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    press?.target?.removeEventListener("touchmove", still);
    press = null;
  };
  const cancel = () => {
    const lifted = press?.state === "lifted";
    release();
    if (lifted) actions.cancelled();
  };
  const hold = () => {
    timer = null;
    if (press === null) return;
    press.state = "held";
    press.from = press.at;
    // The item may be drawn again on another page while it moves: the page's own element keeps the pointer.
    try {
      host.setPointerCapture(press.id);
    } catch {
      // The pointer is already up.
    }
    actions.held(press.item);
  };

  /** @param {PointerEvent} event */
  const down = (event) => {
    if (press !== null) return cancel();
    swallow = false;
    if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return;
    const item = actions.item(event.target);
    if (item === null) return;
    const at = { x: event.clientX, y: event.clientY };
    press = { id: event.pointerId, item, target: event.target, from: at, at, state: "resting" };
    // Touch events go on to the element the touch began on, even once it is out of the page.
    event.target.addEventListener("touchmove", still, { passive: false });
    timer = setTimeout(hold, actions.delay(item));
  };
  /** @param {PointerEvent} event */
  const move = (event) => {
    if (press === null || event.pointerId !== press.id) return;
    press.at = { x: event.clientX, y: event.clientY };
    const far = Math.hypot(press.at.x - press.from.x, press.at.y - press.from.y);
    if (press.state === "resting") {
      if (far > STILL_PX) release();
      return;
    }
    if (press.state === "held") {
      if (far <= LIFT_PX) return;
      if (!actions.lifted(press.item, press.from)) return;
      press.state = "lifted";
    }
    actions.moved(press.at);
  };
  /** @param {PointerEvent} event */
  const up = (event) => {
    if (press === null || event.pointerId !== press.id) return;
    const { state } = press;
    const at = { x: event.clientX, y: event.clientY };
    release();
    if (state === "resting") return;
    swallow = true;
    setTimeout(() => { swallow = false; }, 80);
    if (state === "lifted") actions.dropped(at);
  };
  /** @param {PointerEvent} event */
  const lost = (event) => {
    if (press !== null && event.pointerId === press.id) cancel();
  };
  /** The click that ends a hold opens nothing. @param {Event} event */
  const click = (event) => {
    if (!swallow) return;
    swallow = false;
    event.preventDefault();
    // The host's own listeners too: the pages step back under the finger, which now rests on another item.
    event.stopImmediatePropagation();
  };
  /** @param {Event} event */
  const menu = (event) => {
    if (!(event.target instanceof Element)) return;
    const item = actions.item(event.target);
    if (item === null) return;
    event.preventDefault();
    if (press === null) actions.held(item);
  };
  /** @param {KeyboardEvent} event */
  const key = (event) => {
    if (event.key !== "Escape" || press === null || press.state === "resting") return;
    event.stopPropagation();
    cancel();
  };

  host.addEventListener("pointerdown", down);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerup", up);
  host.addEventListener("pointercancel", lost);
  host.addEventListener("click", click, true);
  host.addEventListener("contextmenu", menu);
  window.addEventListener("keydown", key, true);
  // A touch's first moves can be kept from scrolling only where a listener said so before it began.
  host.addEventListener("touchmove", still, { passive: false });
  return () => {
    cancel();
    host.removeEventListener("pointerdown", down);
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerup", up);
    host.removeEventListener("pointercancel", lost);
    host.removeEventListener("click", click, true);
    host.removeEventListener("contextmenu", menu);
    window.removeEventListener("keydown", key, true);
    host.removeEventListener("touchmove", still);
  };
};
