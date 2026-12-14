/**
 * Studio's unit surface: the commands the palette and menus offer, the
 * context-menu item builders the views draw, and the settings sections the
 * settings page renders. Agent tools, workbench editors, tabs and resource
 * providers are gone: routes replace them.
 */

import { registerCommand } from "./commands.js";
import { dialogs } from "./host/index.js";
import { runningExtensions } from "@lightstart/app";
import { open } from "./uri.js";
import { notify } from "./controllers/doc/shared.js";
import { exportBrandText } from "./lib/brand-ai.js";
import { exportPositioningText } from "./lib/positioning-ai.js";

/** @import { Layer } from "./types.ts" */

/** Generated actions are not part of this package: an empty list. */
const generateActions = { items: { value: /** @type {Array<{ id: string, run: (asset: unknown) => Promise<unknown> }>} */ ([]) } };

/** A context-menu item the views draw. */
export const LAYER_ACTIONS = [
  { id: "studio.layer.duplicate", menuTitle: "Layer", label: "Duplicate", icon: "copy", command: "studio.layer.duplicate", when: { "selection.kind": "layer" }, group: "1_edit" },
  { id: "studio.layer.front", menuTitle: "Layer", label: "Bring to front", icon: "bring-to-front", command: "studio.layer.front", when: { "selection.kind": "layer" }, group: "2_order" },
  { id: "studio.layer.forward", menuTitle: "Layer", label: "Bring forward", icon: "arrow-up", command: "studio.layer.forward", when: { "selection.kind": "layer" }, group: "2_order" },
  { id: "studio.layer.backward", menuTitle: "Layer", label: "Send backward", icon: "arrow-down", command: "studio.layer.backward", when: { "selection.kind": "layer" }, group: "2_order" },
  { id: "studio.layer.back", menuTitle: "Layer", label: "Send to back", icon: "send-to-back", command: "studio.layer.back", when: { "selection.kind": "layer" }, group: "2_order" },
  { id: "studio.image.replace", menuTitle: "Layer", label: "Replace image", icon: "image", command: "studio.image.replace", when: { "selection.kind": "layer", "selection.type": "image" }, group: "4_image" },
  { id: "studio.image.removeBg", menuTitle: "Layer", label: "Remove background", icon: "scissors", command: "studio.image.removeBg", when: { "selection.kind": "layer", "selection.type": "image", generateAction: "bg-removal" }, group: "4_image" },
  { id: "studio.image.erase", menuTitle: "Layer", label: "Remove object", icon: "eraser", command: "studio.image.erase", when: { "selection.kind": "layer", "selection.type": "image", generateAction: "inpaint" }, group: "4_image" },
  { id: "studio.layer.delete", menuTitle: "Layer", label: "Delete", icon: "trash-2", command: "studio.layer.delete", when: { "selection.kind": "layer" }, group: "5_danger" },
];

const KIND_LABELS = /** @type {Record<string, string>} */ ({ image: "Image", video: "Video", carousel: "Carousel" });

/** @param {Record<string, unknown>} ctx */
const docTitle = (ctx) => KIND_LABELS[String(ctx["studio.projectKind"])] || "Document";

/** @param {Record<string, unknown>} ctx */
export const docActions = (ctx) => [
  { id: "studio.doc.export", menuTitle: docTitle(ctx), label: "Export…", icon: "image-down", command: "studio.doc.export", group: "1_export" },
  { id: "studio.doc.addText", menuTitle: docTitle(ctx), label: "Add text", icon: "type", command: "studio.doc.addText", group: "2_add" },
  { id: "studio.doc.addImage", menuTitle: docTitle(ctx), label: "Add image", icon: "image", command: "studio.doc.addImage", group: "2_add" },
  { id: "studio.doc.addShape", menuTitle: docTitle(ctx), label: "Add shape", icon: "shapes", command: "studio.doc.addShape", group: "2_add" },
  { id: "studio.doc.setCover", menuTitle: docTitle(ctx), label: "Set frame as cover", icon: "image-plus", command: "studio.doc.setCover", when: ctx["studio.projectKind"] === "video" ? {} : { kind: "missing" }, group: "3_manage" },
  { id: "studio.doc.rename", menuTitle: docTitle(ctx), label: "Rename…", icon: "pencil", command: "studio.doc.rename", group: "3_manage" },
  { id: "studio.doc.duplicate", menuTitle: docTitle(ctx), label: "Duplicate project", icon: "copy", command: "studio.doc.duplicate", group: "3_manage" },
  { id: "studio.doc.delete", menuTitle: docTitle(ctx), label: "Delete project", icon: "trash-2", command: "studio.doc.delete", group: "4_danger" },
];

/** @param {Record<string, unknown>} ctx @param {Record<string, unknown>} when */
const whenMatches = (ctx, when) => {
  for (const [key, value] of Object.entries(when)) {
    if (key === "unit") {
      if (!runningExtensions.value.includes(String(value))) return false;
      continue;
    }
    if (key === "generateAction") {
      if (!generateActions.items.value.some((action) => action.id === String(value))) return false;
      continue;
    }
    if (ctx[key] !== value) return false;
  }
  return true;
};

/**
 * The layer items a context menu draws for `ctx`.
 * @param {Record<string, unknown>} ctx
 */
export const layerContextItems = (ctx) => LAYER_ACTIONS.filter((item) => item.when === undefined || whenMatches(ctx, /** @type {Record<string, unknown>} */ (item.when)));

/**
 * The document items a context menu draws for `ctx`.
 * @param {Record<string, unknown>} ctx
 */
export const docContextItems = (ctx) => docActions(ctx).filter((item) => item.when === undefined || whenMatches(ctx, /** @type {Record<string, unknown>} */ (item.when)));

/** Settings sections the `/studio/settings` view renders. */
export const studioSettingsSections = [
  { id: "studio", title: "Studio", icon: "clapperboard", order: 40, component: "studio-settings-section" },
  { id: "social", title: "Social", icon: "send", order: 50, component: "social-settings-view" },
];

/** @param {unknown} clip */
const isImageClip = (clip) => clip !== null && typeof clip === "object" && (/** @type {Record<string, unknown>} */ (clip)).type === "image";

/** @returns {Promise<import("./controllers/controller-types.d.ts").StudioDocController>} */
const docHandle = async () => /** @type {import("./controllers/controller-types.d.ts").StudioDocController} */ (/** @type {unknown} */ ((await import("./controllers/studio-doc.js")).default));

/** @param {string} text @param {string} title */
const copyForAi = async (text, title) => {
  try {
    await navigator.clipboard.writeText(text);
    notify({ title, body: "Paste it at the start of any AI conversation." });
  } catch {
    notify({ title: "Copy failed", body: "The clipboard is not available here.", level: "warning" });
  }
};

/**
 * Open a modal element the views register, when the DOM is present.
 * @param {string} tag @param {Record<string, unknown>} [props]
 */
const openModal = (tag, props = {}) => {
  if (typeof document === "undefined") return;
  document.querySelector(tag)?.remove();
  const element = /** @type {Record<string, unknown> & Element} */ (/** @type {unknown} */ (document.createElement(tag)));
  for (const [key, value] of Object.entries(props)) element[key] = value;
  element.setAttribute("open", "");
  element.addEventListener("close", () => element.remove());
  document.body.appendChild(element);
};

/** @param {string} id */
const runGenerate = async (id) => {
  const action = generateActions.items.value.find((item) => item.id === id);
  if (!action) return;
  const doc = await docHandle();
  const src = doc.selectedClip?.src;
  if (!src) return;
  await action.run(/** @type {import("./host/types.ts").LibraryAsset} */ (/** @type {unknown} */ ({ uri: String(src), hash: "", ext: "", size: 0, mimeType: "", kind: "image", companions: {}, tags: [], derivedFrom: [] })));
};

const openImagePicker = () => {
  if (typeof document === "undefined") return;
  const element = /** @type {Record<string, unknown> & Element} */ (/** @type {unknown} */ (document.createElement("library-asset-picker-modal")));
  element.setAttribute("data-replace", "");
  element.acceptKinds = ["image"];
  element.setAttribute("open", "");
  element.addEventListener("pick", () => element.remove());
  element.addEventListener("close", () => element.remove());
  document.body.appendChild(element);
};

/**
 * Register the unit's commands once. Answers the unregister functions.
 * @returns {Array<() => boolean>}
 */
export const registerStudioCommands = () => {
  /** @type {Array<() => boolean>} */
  const offs = [];
  /** @param {string} id @param {(args?: unknown) => unknown} fn @param {{ title?: string, icon?: string, palette?: boolean }} [options] */
  const add = (id, fn, options) => offs.push(registerCommand(id, fn, options));

  add("studio.newMedia", () => openModal("studio-new-media-modal", { kind: "" }), { title: "Create new media…", icon: "plus", palette: true });
  add("studio.openTemplates", () => open("studio://templates"), { title: "Open templates", icon: "layout-template", palette: true });
  add("studio.openBrand", () => open("studio://brand"), { title: "Open Brand Kit", icon: "palette" });
  add("studio.openPositioning", () => open("studio://positioning"), { title: "Open Positioning", icon: "target" });
  add("studio.copyBrandContext", async () => copyForAi(exportBrandText(await (await import("./controllers/studio.js")).default.getBrandKit()), "Brand context copied"), { title: "Copy the brand as AI context", icon: "copy" });
  add("studio.copyPositioningContext", async () => copyForAi(exportPositioningText(await (await import("./controllers/studio.js")).default.getPositioning()), "Positioning copied"), { title: "Copy the positioning as an AI prompt", icon: "copy" });
  add("studio.importMedia", () => openModal("library-import-modal"), { title: "Import media…", icon: "upload", palette: true });

  add("studio.layer.duplicate", async () => { const doc = await docHandle(); const id = doc.selectedClipIds[0]; if (id) await doc.duplicateLayer(id); }, { title: "Duplicate layer", icon: "copy" });
  add("studio.layer.delete", async () => { const doc = await docHandle(); const id = doc.selectedClipIds[0]; if (id) await doc.deleteClip(id); }, { title: "Delete layer", icon: "trash-2" });
  add("studio.layer.front", async () => { const doc = await docHandle(); const id = doc.selectedClipIds[0]; if (id) await doc.layerFront(id); }, { title: "Bring layer to front", icon: "bring-to-front" });
  add("studio.layer.forward", async () => { const doc = await docHandle(); const id = doc.selectedClipIds[0]; if (id) await doc.layerUp(id); }, { title: "Bring layer forward", icon: "arrow-up" });
  add("studio.layer.backward", async () => { const doc = await docHandle(); const id = doc.selectedClipIds[0]; if (id) await doc.layerDown(id); }, { title: "Send layer backward", icon: "arrow-down" });
  add("studio.layer.back", async () => { const doc = await docHandle(); const id = doc.selectedClipIds[0]; if (id) await doc.layerBack(id); }, { title: "Send layer to back", icon: "send-to-back" });
  add("studio.image.replace", async () => { const doc = await docHandle(); const clip = doc.selectedClip; if (isImageClip(clip)) openImagePicker(); }, { title: "Replace image", icon: "image" });
  add("studio.image.removeBg", () => runGenerate("bg-removal"), { title: "Remove background", icon: "scissors" });
  add("studio.image.erase", () => runGenerate("inpaint"), { title: "Remove object", icon: "eraser" });

  add("studio.doc.export", async () => { const doc = await docHandle(); await doc.startRender({ slug: doc.activeSlug }); }, { title: "Export project", icon: "image-down" });
  add("studio.doc.addText", async () => { const doc = await docHandle(); await doc.addClip({ type: "text" }); }, { title: "Add text", icon: "type" });
  add("studio.doc.addImage", async () => { const doc = await docHandle(); await doc.addClip({ type: "image" }); }, { title: "Add image", icon: "image" });
  add("studio.doc.addShape", async () => { const doc = await docHandle(); await doc.addClip({ type: "shape", shape: "rect" }); }, { title: "Add shape", icon: "shapes" });
  add("studio.doc.setCover", async () => { const doc = await docHandle(); await doc.setCover(); }, { title: "Set frame as cover", icon: "image-plus" });
  add("studio.doc.rename", async () => {
    const doc = await docHandle();
    const name = await dialogs.prompt("Rename project", { value: doc.activeProject?.name || "" });
    if (name?.trim()) await doc.renameProject(name.trim());
  }, { title: "Rename project", icon: "pencil" });
  add("studio.doc.duplicate", async () => { const doc = await docHandle(); await doc.duplicateProject(doc.activeSlug); }, { title: "Duplicate project", icon: "copy" });
  add("studio.doc.delete", async () => { const doc = await docHandle(); await doc.deleteProject(doc.activeSlug); }, { title: "Delete project", icon: "trash-2" });

  return offs;
};

/** @param {Layer[]} layers */
export const layerMenuItemsFor = (layers) => layerContextItems({ "selection.kind": layers.length ? "layer" : undefined, "selection.type": layers[0]?.type ?? "" });
