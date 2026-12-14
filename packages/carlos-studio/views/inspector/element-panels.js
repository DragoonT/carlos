/**
 * Pure render functions for the inspector's element-scope panel bodies: the
 * group panel (name, child count, hide-cascade) and the per-clip panels,
 * which mount the captions panel or the props editor on the selected clip
 * (`properties`, `layout`, `motion`, `style`).
 *
 * Shape of `ctx` (the `PanelCtx` the inspector builds once per render):
 *  {
 *    clip, slug, timeline,
 *  }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import { CLIP_TYPES } from "../../clips/index.js";

/** @import { PanelCtx } from "../../types.ts" */

/**
 * @param {{ id: string, name?: string | null, hidden?: boolean }} group
 * @param {PanelCtx} ctx
 */
export const groupPanelBody = (group, { timeline }) => {
  const doc = studioDoc;
  const childCount = (timeline?.layers || []).filter((l) => l.parentId === group.id).length;
  return html`
    <div class="flex flex-col gap-2">
      <label class="text-[10px] uppercase tracking-wider text-muted font-semibold">Group name</label>
      <lc-input type="text" size="sm" fullWidth placeholder="Group"
        .value=${group.name || ""}
        @input=${(/** @type {any} */ e) => doc.updateClip(group.id, { name: (e.detail.value || "").trim() || null })}></lc-input>
      <div class="text-[11px] text-muted">${childCount} child${childCount === 1 ? "" : "ren"} · click an item in the layer list (or double-click on canvas) to edit individually.</div>
      <label class="flex items-center gap-1.5 mt-2 text-xs text-muted cursor-pointer">
        <input type="checkbox" .checked=${!!group.hidden}
          @change=${(/** @type {Event} */ e) => doc.updateClip(group.id, { hidden: /** @type {HTMLInputElement} */ (e.target).checked })} />
        Hide group (cascades to all children)
      </label>
    </div>
  `;
};

/** @param {string} id @param {PanelCtx} ctx */
export const elementPanelBody = (id, { clip, slug, timeline }) => {
  if (id === "captions") return html`<studio-captions-panel .clip=${clip} .slug=${slug}></studio-captions-panel>`;
  const def = clip?.type ? /** @type {any} */ (CLIP_TYPES)[clip.type] : null;
  const section = id === "properties" ? "fields" : id;
  return html`<studio-props-editor .clip=${clip} .fields=${def?.fields || []} .layers=${timeline?.layers || []} .slug=${slug} section=${section}></studio-props-editor>`;
};
