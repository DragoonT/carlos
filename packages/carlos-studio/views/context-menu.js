/**
 * Opens a shared `lc-context-menu` at a pointer or beside an element. One
 * menu element is reused across the editor so a right-click replaces whatever
 * menu was open, as the old host command did.
 */

/** @import { ContextMenuItem, ContextMenuHost } from "@lightstart/components/types.ts" */

let menu = /** @type {ContextMenuHost | null} */ (null);

const host = () => {
  if (menu?.isConnected) return menu;
  const el = /** @type {ContextMenuHost} */ (document.createElement("lc-context-menu"));
  document.body.appendChild(el);
  menu = el;
  return el;
};

/**
 * @param {MouseEvent | Event | null} event
 * @param {{ items: ContextMenuItem[], target?: unknown, point?: { x: number, y: number }, anchor?: Element | null, position?: string }} opts
 */
export const openContextMenu = (event, { items, target, point, anchor, position = "bottom-left" }) => {
  const at = point ?? (event ? { x: /** @type {MouseEvent} */ (event).clientX, y: /** @type {MouseEvent} */ (event).clientY } : { x: 0, y: 0 });
  const el = host();
  const beside = anchor ?? (event?.currentTarget instanceof Element ? event.currentTarget : null);
  if (beside) el.openFor(beside, { items, target, position });
  else el.openAt(at.x, at.y, { items, target });
};
