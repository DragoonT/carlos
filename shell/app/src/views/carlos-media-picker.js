/**
 * @file The system's media picker: an app asks for images, videos or sounds, and this sheet shows
 * the library's places, one search and a grid, handing back only what the person picked.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import mediaPicker from "../controllers/media-picker.js";

/** @typedef {import("../lib/media-picker.js").MediaItem} MediaItem */

const PLACE_ICON = /** @type {Record<string, string>} */ ({
  recent: "os-clock",
  photos: "os-image",
  videos: "os-play",
  music: "os-music",
  recordings: "os-camera",
});

const KIND_ICON = /** @type {Record<string, string>} */ ({ image: "os-image", video: "os-play", audio: "os-music" });

/** @param {string} id @returns {string} */
const placeLabel = (id) => t("mediaPicker.places." + id);

/** @param {string} kind @returns {string} */
const kindLabel = (kind) => t("mediaPicker.kind." + kind);

/** @param {string} id @param {string} current */
const placeButton = (id, current) => html`<button type="button" class="media-picker-place" data-place=${id}
  aria-current=${current === id ? "true" : "false"}
  @click=${() => mediaPicker.setPlace(id)}>
  <lc-icon name=${PLACE_ICON[id] ?? "os-grid"} size="18"></lc-icon>
  <span>${placeLabel(id)}</span>
</button>`;

/** @param {MediaItem} item */
const tile = (item) => {
  const number = mediaPicker.pickNumber(item.hash);
  const picked = number > 0;
  const duration = mediaPicker.duration(item.duration);
  const thumb = mediaPicker.thumbs.value[item.hash];
  return html`<button type="button" class="media-picker-item" data-media-item data-hash=${item.hash}
    aria-pressed=${picked ? "true" : "false"} @click=${() => mediaPicker.select(item.hash)}>
    <span class="media-picker-thumb">
      ${typeof thumb === "string" && thumb.length > 0
        ? html`<img src=${thumb} alt="" />`
        : html`<lc-icon name=${KIND_ICON[item.kind] ?? "os-doc"} size="32"></lc-icon>`}
    </span>
    <span class="media-picker-title">${item.title || item.name || item.hash}</span>
    ${duration.length > 0 ? html`<span class="media-picker-duration">${duration}</span>` : nothing}
    ${picked ? html`<span class="media-picker-check">${number}</span>` : nothing}
  </button>`;
};

/**
 * Move with the arrows, toggle with Space, add with Enter.
 * @param {KeyboardEvent} event
 */
const gridKey = (event) => {
  const grid = event.currentTarget;
  if (!(grid instanceof HTMLElement)) return;
  const target = event.target instanceof Element ? event.target.closest("[data-media-item]") : null;
  if (!(target instanceof HTMLElement)) return;
  const tiles = [...grid.querySelectorAll("[data-media-item]")];
  const at = tiles.indexOf(target);
  if (at < 0) return;
  let next = at;
  if (event.key === "ArrowLeft") next = Math.max(0, at - 1);
  else if (event.key === "ArrowRight") next = Math.min(tiles.length - 1, at + 1);
  else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").filter((part) => part.length > 0).length || 1;
    next = event.key === "ArrowUp" ? Math.max(0, at - columns) : Math.min(tiles.length - 1, at + columns);
  } else if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    if (event.key === "Enter") mediaPicker.confirm();
    else {
      const hash = target.getAttribute("data-hash") ?? "";
      if (hash.length > 0) mediaPicker.select(hash);
    }
    return;
  } else return;
  event.preventDefault();
  const nextTile = tiles[next];
  if (nextTile instanceof HTMLElement) nextTile.focus();
};

class MediaPickerView extends View {
  render() {
    const request = mediaPicker.request.value;
    if (request === null) return nothing;
    const shown = mediaPicker.shown.value;
    const loading = mediaPicker.loading.value;
    const query = mediaPicker.query.value.trim();
    const places = mediaPicker.places.value;
    const choices = mediaPicker.choices.value;
    const count = shown.length;
    const picked = mediaPicker.selected.value.length;
    const match = mediaPicker.transcriptMatch.value;
    const place = mediaPicker.place.value;

    /** @type {import("@lightstart/light/html").TemplateResult | typeof nothing} */
    let body = nothing;
    if (loading) body = html`<p class="media-picker-status">${t("mediaPicker.loading")}</p>`;
    else if (count === 0)
      body = html`<p class="media-picker-status">${query.length > 0 ? t("mediaPicker.noResults", { query }) : t("mediaPicker.empty")}</p>`;
    else body = html`<div class="media-picker-grid" role="listbox" aria-multiselectable=${request.options.multiple ? "true" : "false"}
      aria-label=${t("mediaPicker.kindLabel")} @keydown=${gridKey}>
      ${shown.map((item) => key(item.hash, tile(item)))}
    </div>`;

    return html`<carlos-sheet class="media-picker-sheet" ?open=${true} ?grip=${true}
      title=${mediaPicker.title(request, t)} caption=${t("mediaPicker.caption", { app: request.appName })}
      @close=${() => mediaPicker.cancel()}>
      <button type="button" class="media-picker-close" aria-label=${t("mediaPicker.close")} @click=${() => mediaPicker.cancel()}>
        <lc-icon name="os-x" size="20"></lc-icon>
      </button>
      <lc-search class="media-picker-search" block size="lg" .query=${mediaPicker.query.value}
        placeholder=${t("mediaPicker.search")} aria-label=${t("mediaPicker.search")}
        @search-input=${(/** @type {CustomEvent<string>} */ event) => mediaPicker.setQuery(event.detail)}></lc-search>
      ${match === null ? nothing : html`<div class="media-picker-transcript">
        <lc-icon name="os-doc" size="16"></lc-icon>
        <span class="media-picker-transcript-label">${t("mediaPicker.transcript")}</span>
        <span class="media-picker-transcript-text">${match.item.title || match.item.name} — “${match.snippet}”</span>
      </div>`}
      <div class="media-picker-layout">
        <nav class="media-picker-places" aria-label=${t("mediaPicker.placesLabel")}>
          ${places.map((id) => key(id, placeButton(id, place)))}
        </nav>
        <div class="media-picker-main">
          <lc-segmented class="media-picker-kinds" label=${t("mediaPicker.kindLabel")}
            .options=${choices.map((id) => ({ value: id, label: kindLabel(id) }))} value=${mediaPicker.kind.value}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => mediaPicker.setKind(String(event.detail.value))}></lc-segmented>
          ${body}
        </div>
      </div>
      <div slot="actions" class="media-picker-actions">
        <div class="media-picker-summary">
          <span class="media-picker-picked">${picked === 1 ? t("mediaPicker.pickedOne") : t("mediaPicker.picked", { count: picked })}</span>
          <span class="media-picker-where">${placeLabel(place)} · ${count === 1 ? t("mediaPicker.itemOne") : t("mediaPicker.items", { count })}</span>
        </div>
        <lc-button class="media-picker-cancel" @click=${() => mediaPicker.cancel()}>${t("mediaPicker.cancel")}</lc-button>
        <lc-button class="media-picker-add" primary ?disabled=${picked === 0} @click=${() => mediaPicker.confirm()}>${t("mediaPicker.add", { count: picked })}</lc-button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-media-picker", MediaPickerView);
