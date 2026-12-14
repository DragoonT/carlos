import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";

const FORMATS = [
  { id: "png", mime: "image/png", ext: "png", label: "PNG", supportsAlpha: true, supportsQuality: false },
  { id: "jpg", mime: "image/jpeg", ext: "jpg", label: "JPG", supportsAlpha: false, supportsQuality: true },
  { id: "webp", mime: "image/webp", ext: "webp", label: "WebP", supportsAlpha: true, supportsQuality: true },
];

export default defineComponent({
  tag: "studio-image-export-modal",
  style: true,
  props: {
    open: false,
    meta: T.object(),
    format: "png",
    quality: 0.92,
    transparent: false,
    scale: 1,
  },

  events: {
    "close": T.any(),
    "export": T.object({ props: { format: T.string(), quality: T.number(), transparent: T.boolean(), scale: T.number() } }),
  },

  _formatDef() {
    return FORMATS.find((f) => f.id === this.format) || FORMATS[0];
  },

  _close() {
    this.open = false;
    this.$emit("close");
  },

  _submit() {
    const def = this._formatDef();
    this.$emit("export", {
      format: def.id,
      quality: def.supportsQuality ? this.quality : 1,
      transparent: def.supportsAlpha && this.transparent,
      scale: this.scale || 1,
    });
    this.open = false;
  },

  render() {
    if (!this.open) return html``;
    const def = this._formatDef();
    const w = this.meta?.width || 0;
    const h = this.meta?.height || 0;
    return html`
      <lc-modal size="sm" ?open=${this.open}
        @modal-close=${() => this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="image-down" size="16"></lc-icon> Export image
        </div>

        <div class="iexp-body">
          <div class="iexp-row">
            <div class="iexp-label">Format</div>
            <div class="iexp-format-row">
              ${FORMATS.map((f) => html`
                <button class="iexp-format ${this.format === f.id ? "is-active" : ""}"
                  @click=${() => this.format = f.id}>${f.label}</button>
              `)}
            </div>
          </div>

          <div class="iexp-row">
            <div class="iexp-label">Size</div>
            <div class="iexp-format-row">
              ${[0.5, 1, 2].map((factor) => html`
                <button class="iexp-format ${this.scale === factor ? "is-active" : ""}"
                  @click=${() => this.scale = factor}>${factor}×</button>
              `)}
            </div>
          </div>

          ${def.supportsQuality ? html`
            <div class="iexp-row">
              <div class="iexp-label">Quality · ${Math.round(this.quality * 100)}%</div>
              <input type="range" class="iexp-slider"
                min="0.5" max="1" step="0.01"
                .value=${String(this.quality)}
                @input=${(e) => this.quality = Number(e.target.value)} />
            </div>
          ` : ""}

          ${def.supportsAlpha ? html`
            <label class="iexp-toggle">
              <input type="checkbox" .checked=${this.transparent}
                @change=${(e) => this.transparent = e.target.checked} />
              Transparent background
            </label>
          ` : ""}

          <div class="iexp-info">
            <lc-icon name="image" size="11"></lc-icon> ${Math.round(Number(w) * (this.scale || 1))}×${Math.round(Number(h) * (this.scale || 1))} · ${def.label}
          </div>
        </div>

        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button ghost size="sm" @click=${() => this._close()}>Cancel</lc-button>
          <lc-button primary size="sm" @click=${() => this._submit()}>
            <lc-icon name="download" size="13"></lc-icon> Export
          </lc-button>
        </div>
      </lc-modal>
    `;
  },
});
