/**
 * @file The carousels: each a row with its cover, its shape and how many slides; New makes one,
 * and the templates make a carousel whose designed cards Image makes.
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import carousel, { TEMPLATES } from "../controllers/carousel.js";

class CarouselList extends View {
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  creating = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  draft = signal("");

  /** @param {string} slug */
  async _open(slug) {
    await carousel.open(slug);
    navigate("/carousel/" + encodeURIComponent(slug));
  }

  async _create() {
    const name = this.draft.value.trim();
    const made = await carousel.create(name.length > 0 ? name : t("carousel.list.untitled"));
    this.creating.value = false;
    this.draft.value = "";
    navigate("/carousel/" + encodeURIComponent(made.slug));
  }

  /** @param {string} id */
  async _template(id) {
    const made = await carousel.createFromTemplate(id);
    if (made !== null) navigate("/carousel/" + encodeURIComponent(made.slug));
  }

  render() {
    const rows = carousel.rows.value;
    return html`
      <div class="car-place">
        <div class="car-scroll">
          <section class="car-section">
            <div class="car-section-head">
              <h2 class="car-label">${t("carousel.list.title")}</h2>
              <button type="button" class="car-action" @click=${() => { this.draft.value = ""; this.creating.value = true; }}>${t("carousel.list.new")}</button>
            </div>
            ${!carousel.ready.value
              ? html`<p class="car-quiet">${t("carousel.list.loading")}</p>`
              : rows.length === 0
                ? html`<p class="car-quiet">${t("carousel.list.empty")}</p>`
                : html`<div class="car-rows">
                    ${rows.map((row) => key(row.slug, html`
                      <button type="button" class="car-row" data-slug=${row.slug} @click=${() => this._open(row.slug)}>
                        <span class="car-row-cover" style=${"aspect-ratio:" + (row.shape === "1:1" ? "1 / 1" : "4 / 5")}>
                          ${row.cover.length > 0 ? html`<img src=${row.cover} alt="" />` : html`<span class="car-row-blank"></span>`}
                        </span>
                        <span class="car-row-text">
                          <span class="car-row-name">${row.name}</span>
                          <span class="car-row-meta">${t("carousel.list.slides", { count: row.count })} · ${row.shape}</span>
                        </span>
                        <span class="car-row-chevron" aria-hidden="true">›</span>
                      </button>
                    `))}
                  </div>`}
          </section>

          <section class="car-section">
            <h2 class="car-label">${t("carousel.list.templates")}</h2>
            <div class="car-templates">
              ${TEMPLATES.map((template) => html`
                <button type="button" class="car-template" data-template=${template.id} @click=${() => this._template(template.id)}>
                  <span class="car-template-name">${template.name}</span>
                  <span class="car-template-text">${template.description}</span>
                </button>
              `)}
            </div>
            <p class="car-hint-line">${t("carousel.list.templatesNote")}</p>
          </section>
        </div>

        <carlos-sheet ?open=${this.creating.value} title=${t("carousel.list.new")} @close=${() => { this.creating.value = false; }}>
          <div class="car-sheet">
            <lc-input label=${t("carousel.list.name")} .value=${this.draft.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.draft.value = event.detail.value; }}></lc-input>
          </div>
          <div slot="actions" class="car-sheet-actions">
            <button type="button" class="car-sheet-cancel" @click=${() => { this.creating.value = false; }}>${t("carousel.command.cancel")}</button>
            <button type="button" class="car-sheet-save" @click=${() => this._create()}>${t("carousel.command.create")}</button>
          </div>
        </carlos-sheet>
      </div>
    `;
  }
}

View.register("carousel-list", CarouselList);
