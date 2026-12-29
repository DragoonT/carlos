/**
 * @file Arranging Start by hand (docs/homes.md): what under a finger can be held, where a lifted
 * tile would go, and the pages turning under it at the screen's edge. What a change does is the
 * controller's (controllers/start.js).
 */
import { HOLD_MS, LIFT_MS, attachHold } from "@carlos/ui/home/hold.js";
import device from "../controllers/device.js";
import start from "../controllers/start.js";

/** @import { HomeChange } from "@carlos/ui/home/arrange.js" */
/** @import { Point } from "@carlos/ui/home/hold.js" */

/** How near the edge a lifted tile turns the page, how long it waits there, and how long before the next. */
const EDGE_PX = 34;
const TURN_MS = 450;
const TURN_AGAIN_MS = 900;
/** How long a lifted tile rests over a place before the others make room. */
const ROOM_MS = 90;

/** @param {DOMRect} box @param {Point} at */
const inside = (box, at) => at.x >= box.left && at.x < box.right && at.y >= box.top && at.y < box.bottom;

/**
 * @param {HTMLElement} host Start's element
 * @returns {() => void}
 */
export const attachStartArrange = (host) => {
  /** @type {ReturnType<typeof setTimeout> | null} */
  let turning = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let making = null;
  /** @type {Point} */
  let at = { x: 0, y: 0 };
  let wanted = "";

  const follow = () => {
    const lift = /** @type {HTMLElement | null} */ (host.querySelector(":scope > .start-lift"));
    if (lift === null) return;
    const box = host.getBoundingClientRect();
    lift.style.translate = String(Math.round(at.x - box.left)) + "px " + String(Math.round(at.y - box.top)) + "px";
  };

  /** Where the lifted item would go from here, or null to leave things as they are. @returns {HomeChange | null} */
  const placeHere = () => {
    const lifted = start.lifted.peek();
    if (lifted === null) return null;
    const from = lifted.dock ? { from: /** @type {const} */ ("dock") } : {};
    const move = { do: /** @type {const} */ ("move"), id: lifted.id, ...from };
    const dock = host.querySelector(":scope > .start-foot .dock4");
    if (dock !== null && at.y >= dock.getBoundingClientRect().top - 6) {
      if (lifted.id.includes(":")) return null;
      const box = dock.getBoundingClientRect();
      const slot = Math.max(0, Math.min(3, Math.floor(((at.x - box.left) / box.width) * 4)));
      return { ...move, dock: slot };
    }
    const place = start.place();
    if (place >= start.pages.peek().length) return { ...move, page: "new" };
    const page = host.querySelectorAll(":scope > .start-pages > .start-page-tiles")[place];
    if (page === undefined) return null;
    const tiles = /** @type {HTMLElement[]} */ ([...page.querySelectorAll("[data-id]:not([data-id^='live:'])")]);
    const over = tiles.find((tile) => inside(tile.getBoundingClientRect(), at));
    const own = tiles.findIndex((tile) => tile.dataset.id === lifted.id);
    if (over !== undefined) {
      if (over.dataset.id === lifted.id) return null;
      const box = over.getBoundingClientRect();
      // On its own page a tile takes the place of the one it is over; from another it goes to the side it is on.
      const later = own >= 0 ? tiles.indexOf(over) > own : at.x > box.left + box.width / 2;
      return { ...move, [later ? "after" : "before"]: over.dataset.id };
    }
    const others = tiles.filter((tile) => tile.dataset.id !== lifted.id);
    const last = others.at(-1);
    if (last === undefined || own === tiles.length - 1) return null;
    const box = last.getBoundingClientRect();
    return at.y >= box.bottom || (at.y >= box.top && at.x >= box.right) ? { ...move, after: last.dataset.id } : null;
  };

  const makeRoom = () => {
    making = null;
    const change = placeHere();
    if (change !== null) start.showPlace(change);
  };

  const stopTurning = () => {
    if (turning !== null) clearTimeout(turning);
    turning = null;
  };
  /** @param {-1 | 1} way */
  const turn = (way) => {
    start.goTo(start.place() + way);
    turning = setTimeout(() => turn(way), TURN_AGAIN_MS);
  };

  const over = () => {
    follow();
    const box = host.getBoundingClientRect();
    const dock = host.querySelector(":scope > .start-foot .dock4");
    const onDock = dock !== null && at.y >= dock.getBoundingClientRect().top - 6;
    const way = onDock ? 0 : at.x < box.left + EDGE_PX ? -1 : at.x > box.right - EDGE_PX ? 1 : 0;
    if (way === 0) stopTurning();
    else if (turning === null) turning = setTimeout(() => turn(way), TURN_MS);
    if (way !== 0) return;
    const change = JSON.stringify(placeHere());
    if (change === wanted && making !== null) return;
    wanted = change;
    if (making !== null) clearTimeout(making);
    making = setTimeout(makeRoom, ROOM_MS);
  };

  const settle = () => {
    stopTurning();
    if (making !== null) clearTimeout(making);
    making = null;
    wanted = "";
  };

  const detach = attachHold(host, {
    item: (target) => {
      if (target.closest(".start-handles, .start-cmds, .start-lift, .start-marks, button.ctl, .box, .add") !== null) return null;
      const item = target.closest(".start-page-tiles [data-id], .dock4 [data-id], .start-page-list [data-id]");
      return item instanceof HTMLElement && !(item.dataset.id ?? "").startsWith("live:") ? item : null;
    },
    delay: () => (start.arranging.peek() ? LIFT_MS : HOLD_MS),
    held: (item) => {
      const id = /** @type {HTMLElement} */ (item).dataset.id ?? "";
      void device.vibrate("tap");
      if (item.closest(".start-page-list") !== null) start.openMenu(id, item.getAttribute("label") ?? id);
      else start.arrange(id, item.closest(".dock4") !== null);
    },
    lifted: (item, point) => {
      if (!start.arranging.peek()) return false;
      at = point;
      start.lift(/** @type {HTMLElement} */ (item).dataset.id ?? "", item.closest(".dock4") !== null);
      requestAnimationFrame(follow);
      return true;
    },
    moved: (point) => {
      at = point;
      over();
    },
    dropped: (point) => {
      at = point;
      if (turning === null) makeRoom();
      settle();
      void start.drop();
    },
    cancelled: () => {
      settle();
      start.putBack();
    },
  });

  /** While arranging, a tap marks a tile and opens nothing. @param {Event} event */
  const click = (event) => {
    if (!start.arranging.peek() || !(event.target instanceof Element)) return;
    if (event.target.closest(".start-handles, .start-cmds, .start-marks") !== null) return;
    event.preventDefault();
    event.stopPropagation();
    const item = /** @type {HTMLElement | null} */ (event.target.closest(".start-page-tiles [data-id], .dock4 [data-id]"));
    const id = item?.dataset.id ?? "";
    if (id.length === 0 || id.startsWith("live:")) start.held.value = null;
    else start.arrange(id, item?.closest(".dock4") !== null);
  };

  /** Without a finger: the arrows move the focused tile, Delete removes it, Enter marks it, Escape ends. @param {KeyboardEvent} event */
  const key = (event) => {
    if (!start.arranging.peek() || !(event.target instanceof Element)) return;
    if (event.key === "Escape") start.done();
    else {
      const item = /** @type {HTMLElement | null} */ (event.target.closest(".start-page-tiles [data-id], .dock4 [data-id]"));
      const id = item?.dataset.id ?? "";
      if (item === null || id.length === 0 || id.startsWith("live:") || event.target.closest(".start-handles") !== null) return;
      const dock = item.closest(".dock4") !== null;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") void start.step(id, dock, -1);
      else if (event.key === "ArrowRight" || event.key === "ArrowDown") void start.step(id, dock, 1);
      else if (event.key === "Delete" || event.key === "Backspace") void start.remove(id, dock);
      else if (event.key === "Enter" || event.key === " ") start.arrange(id, dock);
      else return;
    }
    event.preventDefault();
    event.stopPropagation();
  };
  host.addEventListener("click", click, true);
  host.addEventListener("keydown", key, true);
  return () => {
    settle();
    detach();
    host.removeEventListener("click", click, true);
    host.removeEventListener("keydown", key, true);
  };
};
