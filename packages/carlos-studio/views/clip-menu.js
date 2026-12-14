import studioDoc from "../controllers/studio-doc.js";
import { run } from "../commands.js";
import { openContextMenu } from "./context-menu.js";

/** @import { Layer } from "../types.ts" */

/**
 * @param {Layer} layer
 * @param {string} command
 */
const imageOp = (layer, command) => {
  studioDoc.selectClip(layer.id, "set");
  setTimeout(() => run(command), 0);
};

/**
 * @param {Layer} layer
 * @param {{ onRename?: (layer: Layer) => void }} [opts]
 */
export const buildClipMenuItems = (layer, { onRename } = {}) => {
  const doc = studioDoc;
  if (layer.type === "group")
    return [
      { label: "Rename group", icon: "pencil", group: "1", action: () => onRename?.(layer) },
      { label: layer.locked ? "Unlock group" : "Lock group", icon: layer.locked ? "lock-open" : "lock", group: "1", action: () => doc.toggleLock(layer.id) },
      { label: "Save as snippet…", icon: "bookmark-plus", group: "1", action: () => doc.saveGroupAsSnippet(layer.id) },
      { label: "Ungroup", icon: "ungroup", group: "1", action: () => doc.ungroup(layer.id) },
      { label: "Delete group + children", icon: "trash-2", group: "9", action: () => doc.deleteGroupCascade(layer.id) },
    ];

  const items = [
    { label: "Rename", icon: "pencil", group: "1", action: () => onRename?.(layer) },
    { label: "Duplicate", icon: "copy", group: "1", action: () => doc.duplicateLayer(layer.id) },
    { label: layer.locked ? "Unlock" : "Lock", icon: layer.locked ? "lock-open" : "lock", group: "1", action: () => doc.toggleLock(layer.id) },
    { label: "Split at playhead", icon: "scissors", group: "1", action: () => doc.splitLayers([layer.id]) },
  ];
  if (layer.parentId)
    items.push({ label: "Remove from group", icon: "folder-minus", group: "2", action: () => doc.removeFromGroup(layer.id) });
  items.push(
    { label: "Bring to front", icon: "chevrons-up", group: "3", action: () => doc.layerFront(layer.id) },
    { label: "Bring forward", icon: "chevron-up", group: "3", action: () => doc.layerUp(layer.id) },
    { label: "Send backward", icon: "chevron-down", group: "3", action: () => doc.layerDown(layer.id) },
    { label: "Send to back", icon: "chevrons-down", group: "3", action: () => doc.layerBack(layer.id) },
  );
  if (layer.type === "image")
    items.push(
      { label: "Replace image", icon: "image", group: "4", action: () => imageOp(layer, "studio.image.replace") },
      { label: "Remove background", icon: "scissors", group: "4", action: () => imageOp(layer, "studio.image.removeBg") },
      { label: "Remove object", icon: "eraser", group: "4", action: () => imageOp(layer, "studio.image.erase") },
    );
  items.push({ label: "Delete", icon: "trash-2", group: "9", action: () => doc.deleteClip(layer.id) });
  return items;
};

/**
 * @param {Layer} layer
 * @param {{ x: number, y: number }} position
 * @param {{ onRename?: (layer: Layer) => void }} [opts]
 */
export const openClipContextMenu = (layer, position, opts) => {
  openContextMenu(null, { items: buildClipMenuItems(layer, opts), target: layer, point: position });
};
