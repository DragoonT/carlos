import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { withWindowKeys } from "./with-window-keys.js";
import { allFilters, FILTER_CATEGORIES, getFilter, filterDefaultParams } from "../filters/registry.js";

/** @param {string} [clipType] */
const groupedFilters = (clipType) => {
  const groups = /** @type {Map<string, { label: string, items: ReturnType<typeof allFilters> }>} */ (new Map());
  for (const cat of FILTER_CATEGORIES) groups.set(cat.id, { label: cat.label, items: [] });
  for (const f of allFilters()) {
    if (f.appliesTo !== "any" && clipType && !f.appliesTo.includes(clipType)) continue;
    const g = groups.get(f.category);
    if (g) g.items.push(f);
  }
  return [...groups.values()].filter((g) => g.items.length > 0);
};

export default defineComponent({
  tag: "studio-filter-strip",
  mixins: [withWindowKeys("_onKey")],
  style: true,
  props: {
    filters: /** @type {import("@lightstart/light/types").TypeDefinition<any[]>} */ (T.array({ defaultValue: [] })),
    clipType: "",
    mode: "add",
    focused: false,
  },

  events: {
    "filter-add": T.object({ id: T.string() }),
    "filter-replace": T.object({ id: T.string() }),
  },

  /** @param {KeyboardEvent} e */
  _onKey(e) {
    if (this.mode !== "cycle") return;
    if (!this.focused) return;
    const t = /** @type {HTMLElement} */ (e.target);
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const items = this._allFilterIds();
    if (!items.length) return;
    const current = this._activeFilterId();
    const idx = current ? items.indexOf(current) : -1;
    const nextIdx = e.key === "ArrowRight"
      ? (idx + 1) % items.length
      : (idx - 1 + items.length) % items.length;
    this._pick(items[nextIdx]);
  },

  _allFilterIds() {
    return groupedFilters(this.clipType).flatMap((g) => g.items.map((f) => f.id));
  },

  _activeFilterId() {
    if (!this.filters.length) return null;
    return this.filters[this.filters.length - 1]?.id || null;
  },

  /** @param {string} id */
  _pick(id) {
    if (this.mode === "cycle") this.$emit("filter-replace", { id });
    else this.$emit("filter-add", { id });
  },

  render() {
    const groups = groupedFilters(this.clipType);
    const active = this.mode === "cycle" ? this._activeFilterId() : null;
    return html`
      <div class="fs-root" @mouseenter=${() => this.focused = true} @mouseleave=${() => this.focused = false}>
        <div class="fs-modes">
          <button class="fs-mode ${this.mode === "add" ? "is-active" : ""}"
            title="Click a filter to add it to the stack"
            @click=${() => this.mode = "add"}>
            <lc-icon name="plus" size="10"></lc-icon> Add
          </button>
          <button class="fs-mode ${this.mode === "cycle" ? "is-active" : ""}"
            title="Click a filter to replace the last in stack. Arrow keys cycle."
            @click=${() => this.mode = "cycle"}>
            <lc-icon name="repeat" size="10"></lc-icon> Cycle
          </button>
          ${this.mode === "cycle" ? html`
            <span class="fs-hint">← → to cycle</span>
          ` : ""}
        </div>
        ${groups.map((g) => html`
          <div class="fs-group">
            <div class="fs-cat-label">${g.label}</div>
            <div class="fs-chips">
              ${g.items.map((f) => html`
                <button class="fs-chip ${active === f.id ? "is-active" : ""}"
                  title=${f.name}
                  @click=${() => this._pick(f.id)}>
                  <lc-icon name=${f.icon || "circle"} size="11"></lc-icon>
                  <span>${f.name}</span>
                </button>
              `)}
            </div>
          </div>
        `)}
      </div>
    `;
  },
});

export { filterDefaultParams, getFilter };
