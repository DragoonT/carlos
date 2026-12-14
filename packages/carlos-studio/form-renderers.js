/**
 * The controls a clip's properties need that nothing generic provides: a
 * colour that can be linked to a brand token, a two-stop gradient, a pan, a
 * font picked from the brand's own list, a weight chip row and an icon name.
 *
 * Each is registered by the type a `PropsField` declares, so the props editor
 * asks the registry for a control the way every other form does, and each
 * reads whatever context it needs off the field: the brand kit for a token,
 * the brand's colours for the swatch row.
 *
 * Side-effect module: importing it once is the registration.
 */
import { registerFormFieldRenderer } from "@lightstart/components/form/field-renderers.js";
import { getFontByName } from "./fonts/loader.js";
import { resolveBrandToken } from "./lib/brand-tokens.js";
import { markupCapable, spansToMarkup } from "./clips/span-markup.js";

const isColorToken = (/** @type {unknown} */ v) => typeof v === "string" && v.startsWith("token:color.");
const isFontToken = (/** @type {unknown} */ v) => typeof v === "string" && v.startsWith("token:font.");
const tokenRole = (/** @type {unknown} */ v) => String(v).replace(/^token:color\./, "").split("|")[0];
const fontTokenRole = (/** @type {unknown} */ v) => String(v).replace(/^token:font\./, "").split("|")[0];

/** @import { FormField } from "@lightstart/components/types.ts" */
/** @import { BrandKit } from "./types.ts" */
/** @import { TextSpan } from "./types.ts" */

const kitOf = (/** @type {FormField} */ field) => /** @type {BrandKit | null} */ (field.brandKit ?? null);

const WEIGHTS = [300, 400, 500, 600, 700, 800];

const brandSwatches = (/** @type {FormField} */ field, /** @type {(value: string) => void} */ onPick, /** @type {any} */ html) => {
  const colors = /** @type {Array<{ name?: string, value: string, role?: string }>} */ (field.brandColors || []);
  if (!colors.length) return "";
  return html`
    <div class="brand-swatches">
      ${colors.map((color) => html`
        <button class="brand-swatch" title=${`${color.name || color.value}${color.role ? ` (${color.role}, brand-linked)` : ""}`}
          style="background:${color.value}"
          @click=${() => onPick(color.role ? `token:color.${color.role}|${color.value}` : color.value)}></button>
      `)}
    </div>
  `;
};

const linkedRow = (/** @type {string} */ role, /** @type {() => void} */ onUnlink, /** @type {any} */ html) => html`
  <span class="field-input flex items-center gap-1.5 text-xs">
    <lc-icon name="palette" size="12" class="text-primary"></lc-icon> Brand · ${role}
    <button class="ml-auto opacity-60 hover:opacity-100" title="Unlink from brand" @click=${onUnlink}>
      <lc-icon name="x" size="11"></lc-icon>
    </button>
  </span>
`;

registerFormFieldRenderer("clip-color", (field, value, onChange, html) => {
  const linked = isColorToken(value);
  const resolved = linked ? (resolveBrandToken(value, kitOf(field)) || "#000000") : (value || "#000000");
  return html`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${resolved} @input=${(/** @type {any} */ e) => onChange(e.target.value)} />
      ${linked
        ? linkedRow(tokenRole(value), () => onChange(resolved), html)
        : html`<input type="text" class="field-input flex-1 font-mono" .value=${value ?? ""}
            @input=${(/** @type {any} */ e) => onChange(e.target.value)} />`}
    </div>
    ${brandSwatches(field, onChange, html)}
  `;
});

registerFormFieldRenderer("clip-gradient", (_field, value, onChange, html) => {
  const v = /** @type {{ from?: string, to?: string, angle?: number }} */ (value || {});
  return html`
    <div class="flex gap-1.5 items-center">
      <input type="color" class="color-swatch" .value=${v.from || "#000000"}
        @input=${(/** @type {any} */ e) => onChange({ ...v, from: e.target.value })} />
      <span class="text-muted">→</span>
      <input type="color" class="color-swatch" .value=${v.to || "#000000"}
        @input=${(/** @type {any} */ e) => onChange({ ...v, to: e.target.value })} />
      <input type="number" placeholder="angle" class="field-input w-16 flex-none" .value=${String(v.angle ?? 180)}
        @input=${(/** @type {any} */ e) => onChange({ ...v, angle: Number(e.target.value) })} />
    </div>
  `;
});

registerFormFieldRenderer("clip-pan", (_field, value, onChange, html) => {
  const v = /** @type {{ scale?: number, x?: number, y?: number }} */ (value || { scale: 1, x: 0, y: 0 });
  return html`
    <div class="grid grid-cols-3 gap-1.5">
      <input type="number" step="0.01" placeholder="scale" class="field-input" .value=${String(v.scale ?? 1)}
        @input=${(/** @type {any} */ e) => onChange({ ...v, scale: Number(e.target.value) })} />
      <input type="number" step="5" placeholder="x" class="field-input" .value=${String(v.x ?? 0)}
        @input=${(/** @type {any} */ e) => onChange({ ...v, x: Number(e.target.value) })} />
      <input type="number" step="5" placeholder="y" class="field-input" .value=${String(v.y ?? 0)}
        @input=${(/** @type {any} */ e) => onChange({ ...v, y: Number(e.target.value) })} />
    </div>
  `;
});

registerFormFieldRenderer("clip-font", (field, value, onChange, html) => {
  const linked = isFontToken(value);
  const resolved = linked ? (resolveBrandToken(value, kitOf(field)) || "") : (value || "");
  return html`
    ${linked ? html`<div class="mb-1">${linkedRow(fontTokenRole(value), () => onChange(resolved), html)}</div>` : ""}
    <studio-font-picker .value=${resolved}
      @pick=${(/** @type {any} */ e) => onChange(e.detail.value ?? e.detail.family)}></studio-font-picker>
  `;
});

registerFormFieldRenderer("clip-weight", (field, value, onChange, html) => {
  const family = /** @type {string | undefined} */ (resolveBrandToken(/** @type {string | undefined} */ (field.fontFamily), kitOf(field)));
  const weights = (family ? getFontByName(family)?.variants : null) || WEIGHTS;
  const current = Number(value) || 400;
  return html`
    <div class="weight-row">
      ${weights.map((/** @type {number} */ weight) => html`
        <button class="weight-chip ${current === weight ? "is-active" : ""}"
          @click=${() => onChange(weight)}>${weight}</button>
      `)}
    </div>
  `;
});

registerFormFieldRenderer("clip-icon", (_field, value, onChange, html) => html`
  <div class="flex gap-1.5 items-center">
    <input type="text" class="field-input flex-1 font-mono" placeholder="e.g. star, heart, zap"
      .value=${value ?? ""} @input=${(/** @type {any} */ e) => onChange(e.target.value)} />
  </div>
`);

registerFormFieldRenderer("clip-markup", (field, value, onChange, html) => {
  const spans = /** @type {TextSpan[] | null | undefined} */ (field.spans);
  const richLocked = Array.isArray(spans) && spans.length > 0 && !markupCapable(spans);
  const display = !richLocked && markupCapable(spans) ? spansToMarkup(spans) : value ?? "";
  return html`
    <textarea rows="3" class="field-input field-textarea" .value=${display} ?disabled=${richLocked}
      @input=${(/** @type {any} */ e) => onChange(e.target.value)}></textarea>
    ${richLocked ? html`<span class="text-xs text-muted">Styled text: edit via the slide's design form.</span>` : ""}
    ${!richLocked && markupCapable(spans) ? html`<span class="text-xs text-muted">==word== renders in the accent color.</span>` : ""}
  `;
});

/**
 * A clip's file field: the asset's thumbnail, its reference, and the actions
 * the editor offers on an image. The editor attaches the thumbnail and the
 * callbacks to the field, since they need the project and its modals; replace,
 * remove-background and erase are absent when their unit is not installed.
 * @typedef {{ thumbUrl?: string, onUpload: (file: File) => void, onReplace?: () => void, onRemoveBg?: (uri: string) => void, onErase?: (uri: string) => void }} ClipFileContext
 */
registerFormFieldRenderer("clip-file", (field, value, onChange, html) => {
  const uri = typeof value === "string" ? value : "";
  const { thumbUrl, onUpload, onReplace, onRemoveBg, onErase } = /** @type {ClipFileContext} */ (/** @type {unknown} */ (field));
  const isImage = (field.accept || "image/*").includes("image");
  return html`
    <div class="flex gap-2 items-start">
      <div class="file-thumb" style=${thumbUrl ? `background-image:url(${thumbUrl});` : ""}>
        ${thumbUrl ? "" : html`<lc-icon name="image" size="16" class="text-muted"></lc-icon>`}
      </div>
      <div class="flex-1 flex flex-col gap-1">
        <input type="text" class="field-input font-mono" placeholder="assets/your-image.png" .value=${uri}
          @input=${(/** @type {any} */ e) => onChange(e.target.value)} />
        <div class="flex gap-1">
          <label class="file-upload-label">
            Upload
            <input type="file" accept=${field.accept || "image/*"}
              @change=${(/** @type {any} */ e) => { const f = e.target.files?.[0]; if (f) onUpload(f); e.target.value = ""; }} />
          </label>
          ${uri ? html`<button class="file-clear-button" @click=${() => onChange("")}>Clear</button>` : ""}
          ${uri && isImage ? html`
            ${onReplace ? html`<button class="file-clear-button" @click=${onReplace}><lc-icon name="image" size="11"></lc-icon> Replace</button>` : ""}
            ${onRemoveBg ? html`<button class="file-clear-button" @click=${() => onRemoveBg(uri)}><lc-icon name="scissors" size="11"></lc-icon> Remove BG</button>` : ""}
            ${onErase ? html`<button class="file-clear-button" @click=${() => onErase(uri)}><lc-icon name="eraser" size="11"></lc-icon> Erase</button>` : ""}
          ` : ""}
        </div>
      </div>
    </div>
  `;
});
