import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { getFilter, filterDefaultParams } from "../filters/registry.js";

/** @import { FilterEntry } from "../types.ts" */

/**
 * Labelled range slider for one filter/effect param definition: suffix-aware
 * display with step-derived precision.
 * @param {{ key: string, label: string, min: number, max: number, step: number, default: number, suffix?: string }} p
 * @param {number | undefined} value
 * @param {(value: number) => void} onInput
 */
export const paramSlider = (p, value, onInput) => {
  const v = value ?? p.default;
  const display = `${Number(v).toFixed(p.step >= 1 ? 0 : 2)}${p.suffix || ""}`;
  return html`
    <label class="filter-param">
      <span class="filter-param-label">${p.label} <span class="filter-param-value">${display}</span></span>
      <input type="range" class="filter-param-slider"
        min=${p.min} max=${p.max} step=${p.step}
        .value=${String(v)}
        @input=${(e) => onInput(Number(e.target.value))} />
    </label>
  `;
};

/**
 * One installed-item card (`.anim-item`): icon + name + remove button above an
 * optional fields body; renders the unknown-id fallback when `unknown` is set.
 * @param {{ icon?: string, name?: string, unknown?: string, onRemove: () => void, body?: unknown }} opts
 */
export const installedItemCard = ({ icon, name, unknown, onRemove, body }) => unknown
  ? html`
    <div class="anim-item anim-unknown">
      ${unknown}
      <button class="anim-remove" @click=${onRemove}><lc-icon name="x" size="11"></lc-icon></button>
    </div>
  `
  : html`
    <div class="anim-item">
      <div class="anim-item-header">
        <lc-icon name=${icon || "circle"} size="12" class="text-primary"></lc-icon>
        <span class="anim-name">${name}</span>
        <button class="anim-remove" title="Remove" @click=${onRemove}>
          <lc-icon name="x" size="11"></lc-icon>
        </button>
      </div>
      ${body ?? nothing}
    </div>
  `;

export default defineComponent({
  tag: "studio-filter-stack",
  style: true,
  props: {
    filters: /** @type {import("@lightstart/light/types").TypeDefinition<any[]>} */ (T.array({ defaultValue: [] })),
    clipType: "any",
    emptyText: "No filters yet. Add a color tweak, look preset, or effect below.",
  },

  events: {
    "filters-change": T.object({ filters: T.array() }),
  },

  /** @param {FilterEntry[]} filters */
  _emitChange(filters) {
    this.$emit("filters-change", { filters });
  },

  /** @param {string} id */
  _add(id) {
    this._emitChange([...(this.filters || []), { id, params: filterDefaultParams(id) }]);
  },

  /** @param {string} id */
  _replaceLast(id) {
    const filters = [...(this.filters || [])];
    const next = { id, params: filterDefaultParams(id) };
    if (filters.length === 0) filters.push(next);
    else filters[filters.length - 1] = next;
    this._emitChange(filters);
  },

  /** @param {number} index */
  _remove(index) {
    const filters = [...(this.filters || [])];
    filters.splice(index, 1);
    this._emitChange(filters);
  },

  /**
   * @param {number} index
   * @param {Record<string, unknown>} patch
   */
  _patchParams(index, patch) {
    this._emitChange((this.filters || []).map((f, i) =>
      i === index ? { ...f, params: { ...(f.params || {}), ...patch } } : f));
  },

  render() {
    const filters = /** @type {any[]} */ (this.filters || []);
    return html`
      <div class="anim-section">
        ${filters.length === 0
          ? html`<div class="anim-empty">${this.emptyText}</div>`
          : html`
            <div class="anim-list">
              ${filters.map((f, i) => {
                const def = getFilter(f.id);
                return installedItemCard({
                  icon: def?.icon,
                  name: def?.name,
                  unknown: def ? "" : `Unknown filter: ${f.id}`,
                  onRemove: () => this._remove(i),
                  body: def ? html`
                    <div class="anim-item-fields anim-item-fields-col">
                      ${(def.params || []).map((p) =>
                        paramSlider(/** @type {{ key: string, label: string, min: number, max: number, step: number, default: number, suffix?: string }} */ (p), f.params?.[p.key], (v) => this._patchParams(i, { [p.key]: v })))}
                    </div>
                  ` : null,
                });
              })}
            </div>
          `}
        <studio-filter-strip
          .filters=${filters}
          .clipType=${this.clipType}
          @filter-add=${(/** @type {CustomEvent<{ id: string }>} */ e) => this._add(e.detail.id)}
          @filter-replace=${(/** @type {CustomEvent<{ id: string }>} */ e) => this._replaceLast(e.detail.id)}>
        </studio-filter-strip>
      </div>
    `;
  },
});
