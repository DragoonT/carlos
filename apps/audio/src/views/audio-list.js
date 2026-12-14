/**
 * @file The projects: each a row with its name, its duration after the cuts, and how many cuts it
 * has; New recording makes one and opens it, and Import asks the library for a sound or a video.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import audio from "../controllers/audio.js";
import { formatTime } from "../lib/audio.js";

class AudioList extends View {
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  creating = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  draft = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  importing = signal(false);

  /** @param {string} slug */
  async _open(slug) {
    await audio.open(slug);
    navigate("/project/" + encodeURIComponent(slug));
  }

  async _create() {
    const name = this.draft.value.trim();
    const made = await audio.create(name.length > 0 ? name : t("audio.list.untitled"));
    this.creating.value = false;
    this.draft.value = "";
    navigate("/project/" + encodeURIComponent(made.slug));
  }

  async _import() {
    if (this.importing.value) return;
    this.importing.value = true;
    try {
      const made = await audio.importLibrary();
      if (made !== null) navigate("/project/" + encodeURIComponent(made.slug));
    } finally {
      this.importing.value = false;
    }
  }

  render() {
    const rows = audio.rows.value;
    const note = audio.note.value;
    return html`
      <div class="aud-place">
        <div class="aud-scroll">
          <section class="aud-section">
            <div class="aud-section-head">
              <h2 class="aud-label">${t("audio.list.title")}</h2>
              <div class="aud-section-actions">
                <button type="button" class="aud-action ghost" ?disabled=${this.importing.value} @click=${() => void this._import()}>
                  ${this.importing.value ? t("audio.list.importing") : t("audio.list.import")}
                </button>
                <button type="button" class="aud-action primary" @click=${() => { this.draft.value = ""; this.creating.value = true; }}>${t("audio.list.new")}</button>
              </div>
            </div>
            ${!audio.ready.value
              ? html`<p class="aud-quiet">${t("audio.list.loading")}</p>`
              : rows.length === 0
                ? html`<p class="aud-quiet">${t("audio.list.empty")}</p>`
                : html`<div class="aud-rows">
                    ${rows.map((row) => key(row.slug, html`
                      <button type="button" class="aud-row" data-slug=${row.slug} @click=${() => void this._open(row.slug)}>
                        <span class="aud-row-mark" aria-hidden="true">${t("audio.list.mark")}</span>
                        <span class="aud-row-text">
                          <span class="aud-row-name">${row.name}</span>
                          <span class="aud-row-meta">${formatTime(row.duration)} · ${t("audio.list.cuts", { count: row.cuts })}</span>
                        </span>
                        <span class="aud-row-chevron" aria-hidden="true">›</span>
                      </button>
                    `))}
                  </div>`}
          </section>
          <p class="aud-hint-line">${t("audio.list.hint")}</p>
        </div>

        <carlos-sheet ?open=${this.creating.value} title=${t("audio.list.new")} @close=${() => { this.creating.value = false; }}>
          <div class="aud-sheet">
            <lc-input label=${t("audio.list.name")} .value=${this.draft.value}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.draft.value = event.detail.value; }}></lc-input>
          </div>
          <div slot="actions" class="aud-sheet-actions">
            <button type="button" class="aud-sheet-cancel" @click=${() => { this.creating.value = false; }}>${t("audio.command.cancel")}</button>
            <button type="button" class="aud-sheet-save" @click=${() => void this._create()}>${t("audio.command.create")}</button>
          </div>
        </carlos-sheet>
        ${note === null ? nothing : html`<p class="aud-note" role="status">${t(note.key, note)}</p>`}
      </div>
    `;
  }
}

View.register("audio-list", AudioList);
