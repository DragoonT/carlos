/** @import { Layer, PropsSectionCtx } from "../types.ts" */
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { resolveProjectAssetUri } from "../timeline/ops.js";
import { assetUrl } from "../host/assets.js";

import { mergeBrand } from "../lib/brand-tokens.js";
import "../form-renderers.js";
import { coerceFieldValue, formFieldsFor } from "../lib/props-form.js";
import { renderEffectsSection, renderFiltersSection } from "./props-editor/effects.js";
import { renderAnimationsSection, renderKeyframesSection } from "./props-editor/motion.js";
import { renderLayoutSection } from "./props-editor/layout.js";

import studioDoc from "../controllers/studio-doc.js";
import { importToLibrary } from "../library.js";
import { generateActions } from "../library.js";
import { run } from "../commands.js";
import { runningExtensions } from "@lightstart/app";

const takePendingTextFocus = () => studioDoc.takePendingTextFocus();

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { BrandKit } from "../types.ts" */

/** @param {BrandKit | null} kit */
const brandColorsOf = (kit) => mergeBrand(kit).colors.filter((c) => c.value);

const GALLERY_CATEGORY = /** @type {Record<string, string>} */ ({ effects: "effects", filters: "filters", presets: "animations" });

/** @param {string} id */
const generateActionFor = (id) => generateActions.items.value.find((action) => action.id === id) ?? null;

/**
 * @param {string} uri
 * @returns {import("../host/types.ts").LibraryAsset}
 */
const generateSourceOf = (uri) => ({ uri, hash: "", ext: "", size: 0, mimeType: "", kind: "image", companions: {}, tags: [], derivedFrom: [] });

export default defineComponent({
  tag: "studio-props-editor",
  style: true,
  props: {
    clip: /** @type {import("@lightstart/light/types").TypeDefinition<any>} */ (T.object()),
    fields: /** @type {import("@lightstart/light/types").TypeDefinition<any[]>} */ (T.array({ defaultValue: [] })),
    slug: "",
    thumbs: /** @type {import("@lightstart/light/types").TypeDefinition<Record<string, any>>} */ (T.object({ defaultValue: {} })),
    addAnimOpen: false,
    section: "fields",
    brandKit: /** @type {Prop<BrandKit | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    layers: [],
  },

  connected() {
    this._maybeFocusText();
  },

  updated() {
    this._maybeFocusText();
  },

  _maybeFocusText() {
    if (this.clip?.type !== "text") return;
    const pid = takePendingTextFocus();
    if (pid && pid === this.clip.id) this._focusTextField();
  },

  _focusTextField(tries = 0) {
    const ta = /** @type {HTMLTextAreaElement} */ (this.querySelector("textarea.field-textarea"));
    if (ta) { ta.focus(); ta.select?.(); return; }
    if (tries < 8) requestAnimationFrame(() => this._focusTextField(tries + 1));
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  async willUpdate({ changedProps }) {
    if (this.section !== "fields") return;
    if (!changedProps.has("clip") && !changedProps.has("slug")) return;
    if (!this.clip || !this.slug) return;
    const fileFields = (this.fields || []).filter((f) => f.type === "file");
    if (fileFields.length === 0) return;
    const next = { ...this.thumbs };
    let changed = false;
    for (const f of fileFields) {
      const v = this.clip[f.key];
      const key = `${f.key}:${v}`;
      if (!v) continue;
      if (next[key]) continue;
      const url = await assetUrl(resolveProjectAssetUri(this.slug, v));
      if (url) { next[key] = url; changed = true; }
    }
    if (changed) this.thumbs = next;
  },

  /** @param {string} key @param {File} file */
  async _onUpload(key, file) {
    if (!file || !this.slug) return;
    const uri = await importToLibrary(file);
    studioDoc.updateClip(this.clip.id, { [key]: uri });
  },

  /**
   * Run a generate action the library advertises on the clip's source.
   * @param {{ id: string, title: string, run: (asset: import("../host/types.ts").LibraryAsset) => unknown }} action
   * @param {string} key
   * @param {string} value
   */
  async _runGenerate(action, key, value) {
    if (!value || !this.slug) return;
    const result = await action.run(generateSourceOf(resolveProjectAssetUri(this.slug, value)));
    if (typeof result === "string" && result) studioDoc.updateClip(this.clip.id, { [key]: result });
  },

  _formFields() {
    const clip = /** @type {Layer | null} */ (this.clip);
    const installed = (/** @type {string} */ id) => runningExtensions.value.includes(id);
    const bg = generateActionFor("bg-removal");
    const inpaint = generateActionFor("inpaint");
    return formFieldsFor(this.fields || [], clip).map((field) => {
      if (field.cmsType === "clip-file")
        return {
          ...field,
          thumbUrl: this.thumbs[`${field.name}:${this.clip?.[field.name]}`],
          onUpload: (/** @type {File} */ file) => this._onUpload(field.name, file),
          ...(installed("library") ? { onReplace: () => run("studio.image.replace") } : {}),
          ...(bg ? { onRemoveBg: (/** @type {string} */ uri) => this._runGenerate(bg, field.name, uri) } : {}),
          ...(inpaint ? { onErase: (/** @type {string} */ uri) => this._runGenerate(inpaint, field.name, uri) } : {}),
        };
      if (field.cmsType === "clip-markup") return { ...field, spans: clip?.type === "text" ? clip.spans : null };
      if (field.cmsType?.startsWith("clip-"))
        return { ...field, brandKit: this.brandKit, brandColors: brandColorsOf(this.brandKit), fontFamily: this.clip?.fontFamily };
      return field;
    });
  },

  render() {
    if (!this.clip)
      return html`<p class="text-xs text-muted">No clip selected.</p>`;
    /** @type {PropsSectionCtx} */
    const ctx = {
      clip: /** @type {Layer} */ (this.clip),
      layers: /** @type {Layer[]} */ (this.layers || []),
      addAnimOpen: this.addAnimOpen,
      on: {
        openGallery: (kind) => studioDoc.openInsertBrowser("effects", GALLERY_CATEGORY[kind] || "effects"),
        toggleAddAnimation: () => { this.addAnimOpen = !this.addAnimOpen; },
      },
    };
    if (this.section === "layout")
      return html`<div class="props-root flex flex-col gap-2.5">${renderLayoutSection(ctx)}</div>`;
    if (this.section === "style")
      return html`<div class="props-root flex flex-col gap-2.5">${renderFiltersSection(ctx)}${renderEffectsSection(ctx)}</div>`;
    if (this.section === "motion")
      return html`<div class="props-root flex flex-col gap-2.5">${renderAnimationsSection(ctx)}${renderKeyframesSection(ctx)}</div>`;
    const fields = this._formFields();
    return html`
      <div class="props-root flex flex-col gap-2.5">
        <lc-form layout="stacked" .fields=${fields} .data=${this.clip}
          @field-change=${(/** @type {CustomEvent<{ name: string, value: unknown }>} */ e) =>
            studioDoc.setClipField(this.clip.id, e.detail.name, coerceFieldValue(fields.find((f) => f.name === e.detail.name), e.detail.value))}>
        </lc-form>
      </div>
    `;
  },
});
