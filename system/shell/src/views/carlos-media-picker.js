/**
 * @file The system's media picker: an app asks for images, videos or sounds, and this sheet shows
 * the library's places, one search and a grid, handing back only what the person picked. Discover
 * searches a stock provider and imports what is picked into the library.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import mediaPicker from "../controllers/media-picker.js";
import { providerLicence } from "../lib/media-picker.js";

/** @typedef {import("../lib/media-picker.js").MediaItem} MediaItem */
/** @typedef {{ id: string, provider: string, kind: string, title: string, author: string, licence: string, url: string, preview: string, page: string, width?: number, height?: number, duration?: number }} StockItemLike */

const PLACE_ICON = /** @type {Record<string, string>} */ ({
  recent: "os-clock",
  photos: "os-image",
  videos: "os-play",
  music: "os-music",
  recordings: "os-camera",
  discover: "os-star",
});

const KIND_ICON = /** @type {Record<string, string>} */ ({ image: "os-image", video: "os-play", audio: "os-music", gif: "os-image" });

/** @param {string} id @returns {string} */
const placeLabel = (id) => t("mediaPicker.places." + id);

/** @param {string} kind @returns {string} */
const kindLabel = (kind) => t("mediaPicker.kind." + kind);

/** @param {string} id @returns {string} */
const providerLabel = (id) => t("mediaPicker.discover.provider." + id);

/** @param {string[]} ids @returns {string} */
const providersLine = (ids) => ids.map(providerLabel).join(" · ");

/** @param {string} id @param {string} current @param {string[]} providers */
const placeButton = (id, current, providers) => {
  const extra = id === "discover" && providers.length > 0 ? html`<span class="media-picker-providers-inline">${providersLine(providers)}</span>` : nothing;
  return html`<button type="button" class="media-picker-place" data-place=${id}
    aria-current=${current === id ? "true" : "false"}
    @click=${() => mediaPicker.setPlace(id)}>
    <lc-icon name=${PLACE_ICON[id] ?? "os-grid"} size="18"></lc-icon>
    <span class="media-picker-place-text"><span>${placeLabel(id)}</span>${extra}</span>
  </button>`;
};

/** @param {MediaItem} item */
const tile = (item) => {
  const number = mediaPicker.pickNumber(item.hash);
  const picked = number > 0;
  const duration = mediaPicker.duration(item.duration);
  const thumb = mediaPicker.thumbs.value[item.hash];
  return html`<button type="button" class="media-picker-item" data-media-item data-key=${item.hash}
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

/** @param {StockItemLike} item */
const resultTile = (item) => {
  const number = mediaPicker.pickNumber(item.id);
  const picked = number > 0;
  const byline = [String(item.author ?? "").trim(), String(item.licence ?? "").trim()].filter((part) => part.length > 0).join(" · ");
  const preview = typeof item.preview === "string" ? item.preview : "";
  return html`<button type="button" class="media-picker-item media-picker-result" data-media-item data-key=${item.id}
    aria-pressed=${picked ? "true" : "false"} @click=${() => mediaPicker.select(item.id)}>
    <span class="media-picker-thumb">
      ${preview.length > 0
        ? html`<img src=${preview} alt="" loading="lazy" />`
        : html`<lc-icon name=${KIND_ICON[item.kind] ?? "os-doc"} size="32"></lc-icon>`}
    </span>
    <span class="media-picker-result-text">
      <span class="media-picker-title">${item.title || item.id}</span>
      ${byline.length > 0 ? html`<span class="media-picker-byline">${byline}</span>` : nothing}
    </span>
    ${picked ? html`<span class="media-picker-check">${number}</span>` : nothing}
  </button>`;
};

/** @param {string} id @param {string} current */
const providerButton = (id, current) => html`<button type="button" class="media-picker-provider" data-provider=${id}
  aria-current=${current === id ? "true" : "false"} @click=${() => mediaPicker.setProvider(id)}>
  <span class="media-picker-provider-name">${providerLabel(id)}</span>
  <span class="media-picker-provider-licence">${providerLicence(id)}</span>
</button>`;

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
      const chosen = target.getAttribute("data-key") ?? "";
      if (chosen.length > 0) mediaPicker.select(chosen);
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
    const place = mediaPicker.place.value;
    const discover = place === "discover";
    const shown = discover ? mediaPicker.discoverShown.value : mediaPicker.shown.value;
    const loading = discover ? mediaPicker.discoverLoading.value : mediaPicker.loading.value;
    const query = mediaPicker.query.value.trim();
    const places = mediaPicker.places.value;
    const providers = mediaPicker.providers.value;
    const choices = mediaPicker.choices.value;
    const count = shown.length;
    const picked = mediaPicker.selected.value.length;
    const match = mediaPicker.transcriptMatch.value;
    const error = mediaPicker.error.value;
    const unavailable = mediaPicker.discoverUnavailable.value;
    const progress = mediaPicker.importProgress.value;

    /** @type {import("@lightstart/light/html").TemplateResult | typeof nothing} */
    let body = nothing;
    if (error.length > 0) body = html`<p class="media-picker-status media-picker-error">${error}</p>`;
    else if (discover && progress !== null) body = html`<p class="media-picker-status">${t("mediaPicker.discover.importing", { done: progress.done, total: progress.total })}</p>`;
    else if (discover && unavailable.length > 0) body = html`<p class="media-picker-status media-picker-unavailable">${unavailable}</p>`;
    else if (loading) body = html`<p class="media-picker-status">${t("mediaPicker.loading")}</p>`;
    else if (count === 0)
      body = html`<p class="media-picker-status">${query.length > 0
        ? t(discover ? "mediaPicker.discover.noResults" : "mediaPicker.noResults", { query })
        : discover ? t("mediaPicker.discover.hint") : t("mediaPicker.empty")}</p>`;
    else body = html`<div class="media-picker-grid" role="listbox" aria-multiselectable=${request.options.multiple ? "true" : "false"}
      aria-label=${t("mediaPicker.kindLabel")} @keydown=${gridKey}>
      ${discover
        ? mediaPicker.discoverShown.value.map((item) => key(item.id, resultTile(item)))
        : mediaPicker.shown.value.map((item) => key(item.hash, tile(item)))}
    </div>`;

    const provider = mediaPicker.discoverProvider.value;
    const placeholder = discover
      ? provider.length > 0 ? t("mediaPicker.discover.searchIn", { provider: providerLabel(provider) }) : t("mediaPicker.discover.search")
      : t("mediaPicker.search");

    return html`<carlos-sheet class="media-picker-sheet" ?open=${true} ?grip=${true}
      title=${mediaPicker.title(request, t)} caption=${t("mediaPicker.caption", { app: request.appName })}
      @close=${() => mediaPicker.cancel()}>
      <button type="button" class="media-picker-close" aria-label=${t("mediaPicker.close")} @click=${() => mediaPicker.cancel()}>
        <lc-icon name="os-x" size="20"></lc-icon>
      </button>
      <lc-search class="media-picker-search" block size="lg" .query=${mediaPicker.query.value}
        placeholder=${placeholder} aria-label=${placeholder}
        @search-input=${(/** @type {CustomEvent<string>} */ event) => mediaPicker.setQuery(event.detail)}></lc-search>
      ${match === null ? nothing : html`<div class="media-picker-transcript">
        <lc-icon name="os-doc" size="16"></lc-icon>
        <span class="media-picker-transcript-label">${t("mediaPicker.transcript")}</span>
        <span class="media-picker-transcript-text">${match.item.title || match.item.name} — “${match.snippet}”</span>
      </div>`}
      <div class="media-picker-layout">
        <nav class="media-picker-places" aria-label=${t("mediaPicker.placesLabel")}>
          ${places.map((id) => key(id, placeButton(id, place, providers)))}
        </nav>
        <div class="media-picker-main">
          <lc-segmented class="media-picker-kinds" label=${t("mediaPicker.kindLabel")}
            .options=${choices.map((id) => ({ value: id, label: kindLabel(id) }))} value=${mediaPicker.kind.value}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => mediaPicker.setKind(String(event.detail.value))}></lc-segmented>
          ${discover && providers.length > 0
            ? html`<div class="media-picker-providers" role="tablist" aria-label=${t("mediaPicker.discover.providersLabel")}>
              ${providers.map((id) => key(id, providerButton(id, provider)))}
            </div>`
            : nothing}
          ${body}
        </div>
      </div>
      <div slot="actions" class="media-picker-actions">
        <div class="media-picker-summary">
          <span class="media-picker-picked">${picked === 1 ? t("mediaPicker.pickedOne") : t("mediaPicker.picked", { count: picked })}</span>
          <span class="media-picker-where">${placeLabel(place)} · ${count === 1 ? t("mediaPicker.itemOne") : t("mediaPicker.items", { count })}</span>
        </div>
        <lc-button class="media-picker-cancel" @click=${() => mediaPicker.cancel()}>${t("mediaPicker.cancel")}</lc-button>
        <lc-button class="media-picker-add" primary ?disabled=${picked === 0 || progress !== null} @click=${() => mediaPicker.confirm()}>${t("mediaPicker.add", { count: picked })}</lc-button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-media-picker", MediaPickerView);
