/**
 * @file The right-edge swipe's arithmetic: a press within 16 px of the window's right edge arms it,
 * a leftward move of more than 24 px that is more horizontal than vertical starts opening the tools
 * pane, the pane follows the finger as a progress of 0 to 1, and lifting past a third opens it. No
 * DOM, no signals.
 */

/** How close to the right edge a press must start. */
export const EDGE_PX = 16;
/** How far left a press must move before it becomes the gesture. */
export const MOVE_PX = 24;
/** How far open (0 to 1) the pane must be when the finger lifts to stay open. */
export const OPEN_AT = 1 / 3;

/** @typedef {"idle" | "armed" | "active"} EdgeStage */
/** @typedef {{ stage: EdgeStage, startX: number, startY: number, width: number, progress: number }} EdgeSwipeState */
/** @typedef {{ type: "down" | "move" | "up" | "cancel", x?: number, y?: number, width?: number }} EdgeSwipeInput */
/** @typedef {{ type: "pull", progress: number } | { type: "release", open: boolean } | { type: "cancel" } | null} EdgeSwipeAction */

/** The gesture at rest. @returns {EdgeSwipeState} */
export const idleEdgeSwipe = () => ({ stage: "idle", startX: 0, startY: 0, width: 1, progress: 0 });

/**
 * The next state and what to do from one pointer event.
 * @param {EdgeSwipeState} state
 * @param {EdgeSwipeInput} input
 * @returns {{ state: EdgeSwipeState, action: EdgeSwipeAction }}
 */
export const edgeSwipeStep = (state, input) => {
  const x = typeof input.x === "number" ? input.x : 0;
  const y = typeof input.y === "number" ? input.y : 0;
  if (input.type === "down") {
    const width = typeof input.width === "number" && Number.isFinite(input.width) && input.width > 0 ? input.width : 1;
    if (width - x > EDGE_PX) return { state: idleEdgeSwipe(), action: null };
    return { state: { stage: "armed", startX: x, startY: y, width, progress: 0 }, action: null };
  }
  if (state.stage === "idle") return { state, action: null };
  if (input.type === "cancel") {
    return { state: idleEdgeSwipe(), action: state.stage === "active" ? { type: "cancel" } : null };
  }
  if (input.type === "up") {
    const active = state.stage === "active";
    if (!active) return { state: idleEdgeSwipe(), action: null };
    const width = state.width > 0 ? state.width : 1;
    const progress = typeof input.x === "number" ? Math.min(1, Math.max(0, (state.startX - input.x) / width)) : state.progress;
    return { state: idleEdgeSwipe(), action: { type: "release", open: progress >= OPEN_AT } };
  }
  if (input.type !== "move") return { state, action: null };
  const dx = state.startX - x;
  const dy = y - state.startY;
  const width = state.width > 0 ? state.width : 1;
  if (state.stage === "armed") {
    const horizontal = Math.abs(dx);
    const vertical = Math.abs(dy);
    if (vertical > MOVE_PX && vertical > horizontal) return { state: idleEdgeSwipe(), action: null };
    if (dx <= MOVE_PX || dx <= vertical) return { state, action: null };
    const progress = Math.min(1, Math.max(0, dx / width));
    return { state: { ...state, stage: "active", progress }, action: { type: "pull", progress } };
  }
  if (dx < 0) return { state: idleEdgeSwipe(), action: { type: "cancel" } };
  const progress = Math.min(1, Math.max(0, dx / width));
  return { state: { ...state, progress }, action: { type: "pull", progress } };
};
