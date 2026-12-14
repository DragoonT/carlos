import T from "@lightstart/light/types";
import { brandRevision, onRevision } from "../signals.js";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { getFontList, ensureFontLoaded } from "../fonts/loader.js";
import { mergeBrand } from "../lib/brand-tokens.js";
import studio from "../controllers/studio.js";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "sans-serif", label: "Sans" },
  { id: "serif", label: "Serif" },
  { id: "display", label: "Display" },
  { id: "handwriting", label: "Script" },
  { id: "monospace", label: "Mono" },
];

export default defineComponent({
  tag: "studio-font-picker",
  style: true,
  props: {
    value: "",
    open: false,
    fonts: [],
    brandFonts: [],
    category: "all",
    search: "",
  },

  events: { "pick": T.object({ family: T.string(), value: T.string() }) },

  async connected() {
    this.fonts = await getFontList();
    if (this.value) ensureFontLoaded(this.value);
    this._loadBrand();
    this.$own(onRevision(brandRevision, () => this._loadBrand()));
  },

  async _loadBrand() {
    const kit = await studio.getBrandKit();
    this.brandFonts = mergeBrand(kit).fonts.filter((/** @type {any} */ f) => f.family);
    for (const f of /** @type {Array<{ family: string, weights: number[] }>} */ (this.brandFonts)) ensureFontLoaded(f.family, f.weights);
  },

  _filtered() {
    let list = /** @type {Array<{family: string, category: string}>} */ (this.fonts);
    if (this.category !== "all") list = list.filter((f) => f.category === this.category);
    if (this.search) {
      const q = this.search.toLowerCase();
      list = list.filter((f) => f.family.toLowerCase().includes(q));
    }
    return list;
  },

  /**
   * @param {string} family
   * @param {string} [role]
   */
  _pick(family, role) {
    ensureFontLoaded(family);
    this.value = family;
    this.open = false;
    this.$emit("pick", { family, value: role ? `token:font.${role}|${family}` : family });
  },

  /** @param {string} family */
  _onItemHover(family) {
    ensureFontLoaded(family);
  },

  render() {
    return html`
      <div class="fp-wrap">
        <button class="fp-trigger" @click=${() => this.open = !this.open}>
          <span class="fp-value" style="font-family:'${this.value || "system-ui"}', system-ui, sans-serif;">
            ${this.value || "Pick a font"}
          </span>
          <lc-icon name=${this.open ? "chevron-up" : "chevron-down"} size="12"></lc-icon>
        </button>
        ${this.open ? html`
          <div class="fp-pop">
            <input type="text" class="fp-search" placeholder="Search fonts…"
              .value=${this.search}
              @input=${(e) => this.search = e.target.value} />
            <div class="fp-chips">
              ${CATEGORIES.map((c) => html`
                <button class="fp-chip ${this.category === c.id ? "is-active" : ""}"
                  @click=${() => this.category = c.id}>${c.label}</button>
              `)}
            </div>
            <div class="fp-list">
              ${(/** @type {any[]} */ (this.brandFonts)).length && !this.search ? html`
                <div class="fp-group-label">Brand / Theme</div>
                ${(/** @type {any[]} */ (this.brandFonts)).map((f) => html`
                  <button class="fp-item ${this.value === f.family ? "is-active" : ""}"
                    @mouseenter=${() => this._onItemHover(f.family)}
                    @click=${() => this._pick(f.family, f.role)}>
                    <span class="fp-sample" style="font-family:'${f.family}', system-ui, sans-serif;">${f.family}</span>
                    <span class="fp-cat">${f.role || "brand"}</span>
                  </button>
                `)}
                <div class="fp-group-label">All fonts</div>
              ` : ""}
              ${this._filtered().map((f) => html`
                <button class="fp-item ${this.value === f.family ? "is-active" : ""}"
                  @mouseenter=${() => this._onItemHover(f.family)}
                  @click=${() => this._pick(f.family)}>
                  <span class="fp-sample" style="font-family:'${f.family}', system-ui, sans-serif;">${f.family}</span>
                  <span class="fp-cat">${f.category}</span>
                </button>
              `)}
              ${this._filtered().length === 0 ? html`<div class="fp-empty">No fonts match.</div>` : ""}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  },
});
