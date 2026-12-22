/**
 * @file Holding the mustache lifts it; the finger carries it over the screen and it aims at what
 * is under the mark; letting go asks about that thing or opens the card. Pure numbers in and out:
 * no DOM, no signals.
 */

/** @typedef {{ x: number, y: number }} Point */
/** @typedef {{ x: number, y: number, w: number, h: number }} Box */
/** @typedef {"idle" | "lifted" | "carrying" | "returning"} CarryPhase */
/** @typedef {{ phase: CarryPhase, at: Point, aim: Point }} Carry */
/** @typedef {{ height: number, bar: number }} CarryView */
/** @typedef {"plain" | "ask" | "cancel"} CarryEnd */
/** @typedef {{ type: string, declared: boolean, id?: string, box: Box }} CarriedLevel */

/** How far above the finger the mark points, in pixels. */
export const AIM_RISE = 64;

/** How far the finger must pass the bar's zone before carrying begins, in pixels. */
export const BAR_SLACK = 12;

/** Nothing lifted: the mustache rests in the bar. @type {Carry} */
export const IDLE = Object.freeze({
  phase: /** @type {CarryPhase} */ ("idle"),
  at: Object.freeze({ x: 0, y: 0 }),
  aim: Object.freeze({ x: 0, y: 0 }),
});

/**
 * Where the mark points: AIM_RISE above the finger.
 * @param {Point} at
 * @returns {Point}
 */
export const aimOf = (at) => ({ x: at.x, y: at.y - AIM_RISE });

/**
 * Whether a finger is in the bar's zone at the bottom of the screen.
 * @param {Point} at
 * @param {CarryView} view
 * @returns {boolean}
 */
export const inBar = (at, view) => at.y >= view.height - view.bar;

/**
 * The mustache lifted by a completed hold, the finger still on the bar.
 * @param {Point} at
 * @returns {Carry}
 */
export const lift = (at) => ({ phase: "lifted", at, aim: aimOf(at) });

/**
 * The carry after the finger moved to `at`: the finger drives the phase, crossing the bar's zone
 * with BAR_SLACK before it starts carrying.
 * @param {Carry} carry
 * @param {Point} at
 * @param {CarryView} view
 * @returns {Carry}
 */
export const move = (carry, at, view) => {
  if (carry.phase === "idle") return IDLE;
  const phase = nextPhase(carry.phase, at, view);
  return { phase, at, aim: aimOf(at) };
};

/**
 * @param {Exclude<CarryPhase, "idle">} phase
 * @param {Point} at
 * @param {CarryView} view
 * @returns {CarryPhase}
 */
const nextPhase = (phase, at, view) => {
  if (phase === "carrying") return inBar(at, view) ? "returning" : "carrying";
  return at.y < view.height - view.bar - BAR_SLACK ? "carrying" : phase;
};

/**
 * How letting go ends the carry: a plain ask when it never left the bar, asking about the pointed
 * thing while carrying, and a cancel when returning to the bar or idle.
 * @param {Carry} carry
 * @returns {CarryEnd}
 */
export const end = (carry) => {
  if (carry.phase === "lifted") return "plain";
  if (carry.phase === "carrying") return "ask";
  return "cancel";
};

/**
 * Whether the carry points at the thing under the aim.
 * @param {Carry} carry
 * @returns {boolean}
 */
export const pointing = (carry) => carry.phase === "carrying";

/**
 * Whether two answers name the same innermost level: both absent, or the same declared id, or
 * matching type and boxes within a pixel on each side.
 * @param {CarriedLevel | null} a
 * @param {CarriedLevel | null} b
 * @returns {boolean}
 */
export const sameThing = (a, b) => {
  if (a === null && b === null) return true;
  if (a === null || b === null) return false;
  if (a.type !== b.type) return false;
  if (a.declared && b.declared && a.id !== undefined && b.id !== undefined) return a.id === b.id;
  return (
    Math.abs(a.box.x - b.box.x) <= 1 &&
    Math.abs(a.box.y - b.box.y) <= 1 &&
    Math.abs(a.box.w - b.box.w) <= 1 &&
    Math.abs(a.box.h - b.box.h) <= 1
  );
};

/**
 * The aim in a frame's own pixels; null when it is outside the frame's box on the shell's screen.
 * @param {Point} aim
 * @param {Box} frame
 * @param {number} scale
 * @returns {Point | null}
 */
export const frameAim = (aim, frame, scale) => {
  if (aim.x < frame.x || aim.x > frame.x + frame.w || aim.y < frame.y || aim.y > frame.y + frame.h) return null;
  return { x: (aim.x - frame.x) / scale, y: (aim.y - frame.y) / scale };
};

/**
 * A box in the frame's pixels brought to the shell's screen.
 * @param {Box} box
 * @param {Box} frame
 * @param {number} scale
 * @returns {Box}
 */
export const shellBox = (box, frame, scale) => ({
  x: frame.x + box.x * scale,
  y: frame.y + box.y * scale,
  w: box.w * scale,
  h: box.h * scale,
});

/** How far the ring is drawn outside its thing, in layout pixels. */
export const RING = 4;

/**
 * Where the ring goes for a thing: around it, and on the screen where the thing meets or passes an edge.
 * @param {Box} box
 * @param {{ width: number, height: number }} screen
 * @returns {Box}
 */
export const ringBox = (box, screen) => {
  const x = Math.min(Math.max(box.x, RING), screen.width - RING);
  const y = Math.min(Math.max(box.y, RING), screen.height - RING);
  return {
    x,
    y,
    w: Math.max(0, Math.min(box.x + box.w, screen.width - RING) - x),
    h: Math.max(0, Math.min(box.y + box.h, screen.height - RING) - y),
  };
};
