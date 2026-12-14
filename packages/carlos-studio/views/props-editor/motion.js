/**
 * Pure render functions for the props editor's Animations and Keyframes
 * sections: the preset animations on a clip with their range and duration,
 * the add menu, and the keyframe channels with their keys. Every edit calls a
 * document method; the callbacks are the two pieces of editor state the menu
 * and the gallery modal need.
 *
 * Shape of `ctx`:
 *  {
 *    clip, addAnimOpen,
 *    on: { openGallery(kind), toggleAddAnimation() },
 *  }
 */
import { html, nothing } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import { presetsFor, getPreset } from "../../animations/registry.js";
import { KEYFRAME_PROPS } from "../../lib/clip-edits.js";
import { installedItemCard } from "../filter-stack.js";

/** @import { PropsSectionCtx } from "../../types.ts" */

const RANGE_OPTIONS = [
  { value: "in", label: "Intro (in)" },
  { value: "out", label: "Outro (out)" },
  { value: "ambient", label: "Ambient (full)" },
];
const EASING_OPTIONS = ["linear", "easeIn", "easeOut", "easeInOut", "easeOutBack", "easeInOutBack", "easeOutBounce", "easeOutElastic"];

/** @param {PropsSectionCtx} ctx */
export const renderKeyframesSection = ({ clip }) => {
  const doc = studioDoc;
    if (clip.type === "audio" || clip.type === "color-bg") return "";
    const channels = clip.keyframes || [];
    const used = new Set(channels.map((c) => c.prop));
    const available = KEYFRAME_PROPS.filter((p) => !used.has(p.value) && (p.value !== "textReveal" || clip.type === "text"));
    return html`
      <div class="anim-section flex flex-col gap-3">
        ${channels.length === 0 ? html`<div class="anim-empty">No keyframes. Add a property track below to animate it over time (t in ms from clip start).</div>` : nothing}
        ${channels.map((c, ci) => {
          const meta = KEYFRAME_PROPS.find((p) => p.value === c.prop);
          return html`
            <div class="anim-item flex flex-col gap-1">
              <div class="anim-item-header">
                <lc-icon name="spline" size="12" class="text-primary"></lc-icon>
                <span class="anim-name">${meta?.label || c.prop}</span>
                <button class="anim-remove" title="Remove track" @click=${() => doc.removeKeyframeChannel(clip.id, ci)}><lc-icon name="x" size="11"></lc-icon></button>
              </div>
              <div class="flex flex-col gap-1">
                ${c.channel.map((k, /** @type {number} */ ki) => html`
                  <div class="flex gap-1 items-center text-xs">
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(k.t ?? 0)} step="50" title="Time (ms)"
                      @change=${(e) => doc.patchKeyframe(clip.id, ci, ki, { t: Number(e.target.value) })} />
                    <input type="number" class="field-input" style="width:4.5rem" .value=${String(k.value ?? 0)} step=${meta?.step || 0.05} title="Value"
                      @change=${(e) => doc.patchKeyframe(clip.id, ci, ki, { value: Number(e.target.value) })} />
                    <select class="field-input flex-1" title="Easing into next key" @change=${(e) => doc.patchKeyframe(clip.id, ci, ki, { easing: e.target.value })}>
                      ${EASING_OPTIONS.map((es) => html`<option value=${es} ?selected=${(k.easing || "linear") === es}>${es}</option>`)}
                    </select>
                    <button class="anim-remove" title="Remove key" @click=${() => doc.removeKeyframe(clip.id, ci, ki)}><lc-icon name="x" size="10"></lc-icon></button>
                  </div>`)}
                <button class="text-xs px-2 py-1 rounded border border-default self-start flex items-center gap-1 hover:bg-default-hover" @click=${() => doc.addKeyframe(clip.id, ci)}>
                  <lc-icon name="plus" size="11"></lc-icon> Add key
                </button>
              </div>
            </div>`;
        })}
        ${available.length ? html`
          <div class="flex flex-col gap-1">
            <span class="filter-param-label">Animate a property</span>
            <div class="flex flex-wrap gap-1">
              ${available.map((p) => html`
                <button class="text-xs px-2 py-1 rounded border border-default flex items-center gap-1 hover:bg-default-hover" @click=${() => doc.addKeyframeChannel(clip.id, p.value)}>
                  <lc-icon name="plus" size="11"></lc-icon> ${p.label}
                </button>`)}
            </div>
          </div>` : nothing}
      </div>
    `;
};

/** @param {PropsSectionCtx} ctx */
export const renderAnimationsSection = ({ clip, addAnimOpen, on }) => {
  const doc = studioDoc;
    if (clip.type === "audio") return "";
    const animations = clip.animations || [];

    return html`
      <div class="anim-section">

        ${animations.length === 0
          ? html`<div class="anim-empty">No animations yet. Add one below to make this clip move.</div>`
          : html`
            <div class="anim-list">
              ${animations.map((a, /** @type {number} */ i) => {
                const preset = getPreset(a.presetId);
                const dur = a.params?.duration ?? preset?.defaultParams.duration ?? 400;
                return installedItemCard({
                  icon: preset?.icon,
                  name: preset?.label,
                  unknown: preset ? "" : `Unknown preset: ${a.presetId}`,
                  onRemove: () => doc.removeFromClipList(clip.id, "animations", i),
                  body: preset ? html`
                    <div class="anim-item-fields">
                      <select class="anim-input" .value=${a.range || "in"}
                        @change=${(e) => doc.patchClipListItem(clip.id, "animations", i, { range: e.target.value })}>
                        ${RANGE_OPTIONS.map((o) => html`<option value=${o.value}>${o.label}</option>`)}
                      </select>
                      <input type="number" class="anim-input" min="0" step="50" placeholder="ms" .value=${String(dur)}
                        @input=${(e) => doc.patchClipListParams(clip.id, "animations", i, { duration: Number(e.target.value) })} />
                    </div>
                  ` : null,
                });
              })}
            </div>
          `}

        <div class="anim-add-wrap flex items-center gap-1">
          <button class="anim-add-trigger" @click=${() => on.toggleAddAnimation()}>
            <lc-icon name="plus" size="11"></lc-icon> Add animation
          </button>
          <button class="anim-add-trigger" @click=${() => on.openGallery("presets")}>
            <lc-icon name="grid-2x2" size="11"></lc-icon> Browse…
          </button>
          ${addAnimOpen ? html`
            <div class="anim-add-menu">
              ${(/** @type {const} */ (["in", "out", "ambient"])).map((cat) => {
                const items = presetsFor(clip.type, cat);
                if (!items.length) return "";
                return html`
                  <div class="anim-cat-label">${cat}</div>
                  ${items.map((p) => html`
                    <button class="anim-cat-item" @click=${() => { doc.addAnimation(clip.id, p.id, cat); on.toggleAddAnimation(); }}>
                      <lc-icon name=${p.icon || "circle"} size="11" class="text-primary"></lc-icon> ${p.label}
                    </button>
                  `)}
                `;
              })}
            </div>
          ` : ""}
        </div>
      </div>
    `;
};
