/**
 * Pure render functions for the props editor's Effects and Filters sections:
 * blend mode, the track matte, the GPU effect stack with its parameter sliders,
 * and the filter stack. Every edit calls a document method; the one callback is
 * the gallery modal the editor owns.
 *
 * Shape of `ctx`:
 *  {
 *    clip, layers,                 // the selected clip and the timeline's layers (mask candidates)
 *    on: { openGallery(kind) },
 *  }
 */
import { html, nothing } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import { EFFECT_LIST, getEffect } from "../../render/gl.js";
import { installedItemCard, paramSlider } from "../filter-stack.js";

/** @import { Layer } from "../../types.ts" */
/** @import { PropsSectionCtx } from "../../types.ts" */

const BLEND_OPTIONS = [
  { value: "normal", label: "Normal" }, { value: "multiply", label: "Multiply" },
  { value: "screen", label: "Screen" }, { value: "overlay", label: "Overlay" },
  { value: "darken", label: "Darken" }, { value: "lighten", label: "Lighten" },
  { value: "color-dodge", label: "Color dodge" }, { value: "color-burn", label: "Color burn" },
  { value: "hard-light", label: "Hard light" }, { value: "soft-light", label: "Soft light" },
  { value: "difference", label: "Difference" }, { value: "exclusion", label: "Exclusion" },
  { value: "hue", label: "Hue" }, { value: "saturation", label: "Saturation" },
  { value: "color", label: "Color" }, { value: "luminosity", label: "Luminosity" },
];
const MASK_TYPE_OPTIONS = [
  { value: "alpha", label: "Alpha (transparency)" }, { value: "luma", label: "Luma (brightness)" },
];

/** @param {PropsSectionCtx} ctx */
export const renderFiltersSection = ({ clip, on }) => {
  const doc = studioDoc;
    if (!clip.type || clip.type === "audio" || clip.type === "color-bg") return "";
    return html`
      <studio-filter-stack
        .filters=${clip.filters || []}
        .clipType=${clip.type}
        @filters-change=${(/** @type {CustomEvent<{ filters: import("../../types.ts").FilterEntry[] }>} */ e) => doc.updateClip(clip.id, { filters: e.detail.filters })}>
      </studio-filter-stack>
      <button class="text-xs px-2 py-1 rounded border border-primary text-primary self-start flex items-center gap-1 hover:bg-default-hover"
        @click=${() => on.openGallery("filters")}>
        <lc-icon name="grid-2x2" size="11"></lc-icon> Browse filters…
      </button>
    `;
};

/** @param {PropsSectionCtx} ctx */
export const renderEffectsSection = ({ clip, layers, on }) => {
  const doc = studioDoc;
    if (clip.type === "audio" || clip.type === "color-bg") return "";
    const effects = clip.effects || [];
    const blend = clip.blend || "normal";
    const mask = clip.mask || null;
    const maskCandidates = (/** @type {Layer[]} */ (layers || [])).filter((l) => l.id && l.id !== clip.id && l.type !== "group" && l.type !== "audio");
    return html`
      <div class="anim-section flex flex-col gap-3">
        <label class="filter-param">
          <span class="filter-param-label">Blend mode</span>
          <select class="field-input" @change=${(e) => doc.updateClip(clip.id, { blend: e.target.value })}>
            ${BLEND_OPTIONS.map((o) => html`<option value=${o.value} ?selected=${o.value === blend}>${o.label}</option>`)}
          </select>
        </label>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">Mask (track matte)</span>
          <select class="field-input" @change=${(e) => {
            const source = e.target.value;
            doc.updateClip(clip.id, { mask: source ? { type: mask?.type || "alpha", source, invert: mask?.invert || false } : null });
          }}>
            <option value="" ?selected=${!mask?.source}>None</option>
            ${maskCandidates.map((l) => html`<option value=${l.id} ?selected=${mask?.source === l.id}>${l.name || l.type} (${l.id})</option>`)}
          </select>
          ${mask?.source ? html`
            <div class="flex gap-2 items-center">
              <select class="field-input flex-1" @change=${(e) => doc.updateClip(clip.id, { mask: { ...mask, type: e.target.value } })}>
                ${MASK_TYPE_OPTIONS.map((o) => html`<option value=${o.value} ?selected=${(mask.type || "alpha") === o.value}>${o.label}</option>`)}
              </select>
              <label class="flex gap-1 items-center text-xs text-muted">
                <input type="checkbox" ?checked=${!!mask.invert} @change=${(e) => doc.updateClip(clip.id, { mask: { ...mask, invert: e.target.checked } })} /> Invert
              </label>
            </div>` : nothing}
        </div>

        <div class="flex flex-col gap-1">
          <span class="filter-param-label">GPU effects</span>
          ${effects.length === 0
            ? html`<div class="anim-empty">No effects. Add a color grade, chroma key, or look below.</div>`
            : html`<div class="anim-list">
              ${effects.map((fx, /** @type {number} */ i) => {
                const def = getEffect(fx.id);
                return installedItemCard({
                  icon: def?.icon || "sparkles",
                  name: def?.label,
                  unknown: def ? "" : `Unknown effect: ${fx.id}`,
                  onRemove: () => doc.removeFromClipList(clip.id, "effects", i),
                  body: def ? html`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(def.params || []).map((p) =>
                        paramSlider(p, /** @type {number | undefined} */ (fx.params?.[p.key]), (/** @type {unknown} */ v) => doc.patchClipListParams(clip.id, "effects", i, { [p.key]: v })))}
                    </div>
                  ` : null,
                });
              })}
            </div>`}
          <div class="flex flex-wrap gap-1 mt-1">
            <button class="text-xs px-2 py-1 rounded border border-primary text-primary flex items-center gap-1 hover:bg-default-hover"
              @click=${() => on.openGallery("effects")}>
              <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
            </button>
            ${EFFECT_LIST.map((def) => html`
              <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover"
                title=${def.label} @click=${() => doc.addEffect(clip.id, def.id)}>
                <lc-icon name=${def.icon || "sparkles"} size="11"></lc-icon> ${def.label}
              </button>`)}
          </div>
        </div>
      </div>
    `;
};
