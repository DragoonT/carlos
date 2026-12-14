/**
 * Pure render function for the props editor's Layout section: alignment,
 * position, dimensions for the clip types that have them, rotation and
 * opacity, each written through setClipField.
 *
 * Shape of `ctx`: { clip }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";

/** @import { PropsSectionCtx } from "../../types.ts" */

export const LAYOUT_CAPABLE = new Set(["text", "image", "video", "shape", "gif", "lottie", "scene", "captions"]);
const HAS_DIMENSIONS = new Set(["shape", "gif", "lottie", "scene"]);

const ALIGN_BUTTONS = [
  { axis: "x", value: 0,   icon: "align-start-vertical",      title: "Align left" },
  { axis: "x", value: 0.5, icon: "align-center-vertical",     title: "Align center horizontally" },
  { axis: "x", value: 1,   icon: "align-end-vertical",        title: "Align right" },
  { axis: "y", value: 0,   icon: "align-start-horizontal",    title: "Align top" },
  { axis: "y", value: 0.5, icon: "align-center-horizontal",   title: "Align middle vertically" },
  { axis: "y", value: 1,   icon: "align-end-horizontal",      title: "Align bottom" },
];

/** @param {PropsSectionCtx} ctx */
export const renderLayoutSection = ({ clip }) => {
  const doc = studioDoc;
    if (!LAYOUT_CAPABLE.has(clip.type)) return "";
    const box = clip.box || {};
    const xVal = box.x ?? 0.5;
    const yVal = box.y ?? 0.5;
    const rot = clip.rotation || 0;
    const op = clip.opacity != null ? clip.opacity : 1;
    const hasDims = HAS_DIMENSIONS.has(clip.type);

    return html`
      <div class="layout-section">

        <div class="layout-subgroup">
          <div class="layout-sublabel">Alignment</div>
          <div class="align-row">
            ${ALIGN_BUTTONS.map((b) => html`
              <button class="align-button" title=${b.title}
                @click=${() => doc.setClipField(clip.id, `box.${b.axis}`, b.value)}>
                <lc-icon name=${b.icon} size="13"></lc-icon>
              </button>
            `)}
          </div>
        </div>

        <div class="layout-subgroup">
          <div class="layout-sublabel">Position</div>
          <div class="grid grid-cols-2 gap-1.5">
            <label class="xy-input">
              <span>X</span>
              <input type="number" step="0.01" class="field-input" .value=${String(xVal)}
                @input=${(e) => doc.setClipField(clip.id, "box.x", e.target.value === "" ? null : Number(e.target.value))} />
            </label>
            <label class="xy-input">
              <span>Y</span>
              <input type="number" step="0.01" class="field-input" .value=${String(yVal)}
                @input=${(e) => doc.setClipField(clip.id, "box.y", e.target.value === "" ? null : Number(e.target.value))} />
            </label>
          </div>
        </div>

        ${hasDims ? html`
          <div class="layout-subgroup">
            <div class="layout-sublabel">Dimensions (0–1)</div>
            <div class="grid grid-cols-2 gap-1.5">
              <label class="xy-input">
                <span>W</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(box.w ?? "")}
                  @input=${(e) => doc.setClipField(clip.id, "box.w", e.target.value === "" ? null : Number(e.target.value))} />
              </label>
              <label class="xy-input">
                <span>H</span>
                <input type="number" min="0.01" max="1" step="0.01" class="field-input" .value=${String(box.h ?? "")}
                  @input=${(e) => doc.setClipField(clip.id, "box.h", e.target.value === "" ? null : Number(e.target.value))} />
              </label>
            </div>
          </div>
        ` : ""}

        <div class="layout-subgroup">
          <div class="layout-sublabel">Rotation</div>
          <div class="rot-row">
            <input type="number" step="1" class="field-input flex-1" .value=${String(rot)}
              @input=${(e) => doc.setClipField(clip.id, "rotation", e.target.value === "" ? 0 : Number(e.target.value))} />
            <button class="icon-btn" title="Reset rotation" @click=${() => doc.setClipField(clip.id, "rotation", 0)}>
              <lc-icon name="rotate-ccw" size="12"></lc-icon>
            </button>
          </div>
        </div>

        <div class="layout-subgroup">
          <div class="layout-sublabel">Opacity · ${Math.round(op * 100)}%</div>
          <input type="range" min="0" max="1" step="0.01" class="opacity-slider"
            .value=${String(op)}
            @input=${(e) => doc.setClipField(clip.id, "opacity", Number(e.target.value))} />
        </div>
      </div>
    `;
};
