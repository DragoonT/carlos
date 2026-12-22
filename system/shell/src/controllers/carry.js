/**
 * @file The carry: the mustache lifted off the bar, carried over the screen while it asks what is
 * under its aim, and let go to ask about that thing. Holds the carry's state, the thing under the
 * aim and the refusal, one ask at a time with the newest aim winning, and the final full ask kept
 * for the steps after. No DOM and no page.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import device from "./device.js";
import { VIBRATE_EFFECTS } from "../lib/host-api.js";
import { IDLE, end as carryEnd, lift as carryLift, move as carryMove, pointing, sameThing } from "../lib/carry.js";

/** @import { Signal } from "@lightstart/light/signals" */
/** @import { Box, Carry, CarryEnd, Point } from "../lib/carry.js" */
/** @import { ThingAnswer } from "../lib/thing-script.js" */
/** @import { ThingOwner } from "@carlos/ai" */

/** @typedef {{ answer: ThingAnswer, box: Box, where: "shell" | "frame", own: boolean, owner: ThingOwner }} Thing */
/** @typedef {{ thing: Thing | null, refused: "" | "secret" | "private" }} PointResult */
/** @typedef {(aim: Point, ask: { text: boolean }) => Promise<PointResult> | PointResult} Pointer */

/** How long a final ask may take before the last light answer stays, in milliseconds. */
const FINAL_MS = 400;

/** How long an ask may take while the finger moves before the next one goes on without it, in milliseconds. */
const ASK_MS = 1000;

/** The shortest gap between two ticks, in milliseconds. */
const TICK_MS = 80;

/** The lightest effect the phone accepts. @type {"tap" | "drop" | "win"} */
const LIGHTEST = /** @type {"tap" | "drop" | "win"} */ (VIBRATE_EFFECTS[0] ?? "tap");

/**
 * An answer, or null when it takes longer than `ms`: a frame on its way to another page never answers.
 * @param {Promise<PointResult> | PointResult} answer
 * @param {number} ms
 * @returns {Promise<PointResult | null>}
 */
const withinTime = async (answer, ms) => {
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  /** @type {Promise<null>} */
  const late = new Promise((resolve) => {
    timer = setTimeout(() => resolve(null), ms);
  });
  try {
    return await Promise.race([answer, late]);
  } finally {
    clearTimeout(timer);
  }
};

class CarryController extends Controller {
  /** @type {Signal<Carry>} */
  carry = signal(IDLE);
  /** @type {Signal<Thing | null>} */
  thing = signal(/** @type {Thing | null} */ (null));
  /** @type {Signal<"" | "secret" | "private">} */
  refused = signal(/** @type {"" | "secret" | "private"} */ (""));
  /** The thing let go on, as the final full ask gave it, kept while Carlos's card is about it. @type {Signal<Thing | null>} */
  pointed = signal(/** @type {Thing | null} */ (null));

  /** @type {Pointer | null} */
  _pointer = null;
  _epoch = 0;
  _asking = false;
  _lifts = 0;
  /** @type {Point | null} */
  _askedAim = null;
  _lastTick = -Infinity;
  _finalEpoch = 0;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _finalTimer = null;
  /** @type {(() => void)[]} */
  _waiting = [];

  constructor() {
    super("carry");
  }

  /** The view hands in how to ask what is under an aim, or null. @param {Pointer | null} fn @returns {void} */
  usePointer(fn) {
    this._pointer = fn;
  }

  /** Lift the mustache at a point in layout pixels. @param {Point} at @returns {void} */
  lift(at) {
    this._epoch += 1;
    this._lifts += 1;
    this._asking = false;
    this._askedAim = null;
    this._clearFinal();
    this.carry.value = carryLift(at);
    this.thing.value = null;
    this.refused.value = "";
  }

  /** Move the finger to a point in layout pixels, in a view whose bar height is in layout pixels. @param {Point} at @param {{ height: number, bar: number }} view @returns {void} */
  move(at, view) {
    const before = this.carry.peek();
    const next = carryMove(before, at, view);
    const was = pointing(before);
    const now = pointing(next);
    this.carry.value = next;
    if (was !== now) {
      this._epoch += 1;
      this._askedAim = null;
      this.thing.value = null;
      this.refused.value = "";
    }
    if (now) this._ask();
  }

  /**
   * Let go: "ask" asks once more in full, "plain" (never carried) keeps what was pointed at before,
   * so a hold says more about the same thing, and "cancel" drops it, as letting go on what is never
   * read does.
   * @returns {CarryEnd}
   */
  end() {
    const current = this.carry.peek();
    const how = this.refused.peek() === "" ? carryEnd(current) : "cancel";
    const aim = current.aim;
    const last = this.thing.peek();
    this._epoch += 1;
    this._askedAim = null;
    this.carry.value = IDLE;
    this.thing.value = null;
    this.refused.value = "";
    if (how === "ask") this._finalAsk(aim, last);
    else {
      this._clearFinal();
      if (how === "cancel") this.pointed.value = null;
    }
    return how;
  }

  /** When the final full ask is over, or at once when none runs. @returns {Promise<void>} */
  settled() {
    if (this._finalTimer === null) return Promise.resolve();
    return new Promise((resolve) => this._waiting.push(resolve));
  }

  /** Let go of what was pointed at, when nothing is about it any more. @returns {void} */
  forget() {
    this._clearFinal();
    this.pointed.value = null;
  }

  /** Put the carry back in the bar and clear what it pointed at. @returns {void} */
  cancel() {
    this._epoch += 1;
    this._askedAim = null;
    this.carry.value = IDLE;
    this.thing.value = null;
    this.refused.value = "";
    this._clearFinal();
    this.pointed.value = null;
  }

  _ask() {
    const current = this.carry.peek();
    if (!pointing(current) || this._asking) return;
    const aim = current.aim;
    if (this._askedAim !== null && this._askedAim.x === aim.x && this._askedAim.y === aim.y) return;
    const pointer = this._pointer;
    if (pointer === null) return;
    this._asking = true;
    this._askedAim = aim;
    const epoch = this._epoch;
    const lift = this._lifts;
    void (async () => {
      /** @type {PointResult | null} */
      let result = null;
      try {
        result = await withinTime(pointer(aim, { text: false }), ASK_MS);
      } catch {
        result = null;
      }
      if (lift !== this._lifts) return;
      if (result !== null && epoch === this._epoch && pointing(this.carry.peek())) this._apply(result);
      this._asking = false;
      this._ask();
    })();
  }

  /** @param {PointResult} result */
  _apply(result) {
    const previous = this.thing.peek()?.answer.chain[0] ?? null;
    const next = result.thing?.answer.chain[0] ?? null;
    if (sameThing(previous, next)) {
      if (this.refused.peek() !== result.refused) this.refused.value = result.refused;
      return;
    }
    this.thing.value = result.thing;
    this.refused.value = result.refused;
    if (next !== null) this._tick();
  }

  _tick() {
    const now = Date.now();
    if (now - this._lastTick < TICK_MS) return;
    this._lastTick = now;
    void device.vibrate(LIGHTEST);
  }

  /** @param {Point} aim @param {Thing | null} last */
  _finalAsk(aim, last) {
    this._clearFinal();
    const epoch = this._finalEpoch;
    this.pointed.value = last;
    const pointer = this._pointer;
    if (pointer === null) return;
    this._finalTimer = setTimeout(() => {
      if (epoch !== this._finalEpoch) return;
      this.pointed.value = last;
      this._clearFinal();
    }, FINAL_MS);
    void (async () => {
      /** @type {PointResult | null} */
      let result = null;
      try {
        result = await pointer(aim, { text: true });
      } catch {
        result = null;
      }
      if (epoch !== this._finalEpoch) return;
      if (result === null) this.pointed.value = last;
      else if (result.refused !== "") {
        this.refused.value = result.refused;
        this.pointed.value = null;
      } else this.pointed.value = result.thing ?? last;
      this._clearFinal();
    })();
  }

  _clearFinal() {
    if (this._finalTimer !== null) {
      clearTimeout(this._finalTimer);
      this._finalTimer = null;
    }
    this._finalEpoch += 1;
    for (const resolve of this._waiting.splice(0)) resolve();
  }
}

export { CarryController };
export default new CarryController();
