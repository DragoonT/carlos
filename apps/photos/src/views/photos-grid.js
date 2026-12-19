/**
 * @file Photos' grid by day: the heading, every photo a square thumbnail, the empty state when
 * there are none, and the scroll the day cells watch to ask for their thumbnails. A tap opens the
 * photo's route; the scroll position lives in the resume-bound prop so a grid that comes back is
 * where the person left it.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { key } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import { withPullToRefresh } from "@lightstart/components/mixins/pull-to-refresh.js";
import photos from "../controllers/photos.js";
import photosState from "../controllers/photos-state.js";
import { durationLabel, groupByDay, photoRoute } from "../lib/photos.js";

/** @param {Event} event @returns {string} */
const inputValue = (event) => {
  const target = event.target;
  return target instanceof HTMLInputElement ? target.value : "";
};

const PhotosGridBase = View.createClass("photos-grid", {
  mixins: [withPullToRefresh({ enabled: "pullable" })],
});

class PhotosGrid extends PhotosGridBase {
  static $trackRender = true;
  static $methodHooks = true;

  get pullable() {
    return photos.compact.value;
  }

  async onRefresh() {
    await photos.refresh();
  }

  commandItems() {
    return [{ id: "refresh", icon: "os-reload", short: t("photos.command.refresh"), long: t("photos.command.refresh") }];
  }

  _refresh() {
    const host = /** @type {{ refresh: () => Promise<void> }} */ (/** @type {unknown} */ (this));
    void host.refresh();
  }

  _indicator() {
    const pull = /** @type {{ pullY: number, refreshing: boolean }} */ (/** @type {unknown} */ (this));
    return html`<lc-pull-indicator variant="line" .pull=${pull.pullY} ?refreshing=${pull.refreshing}></lc-pull-indicator>`;
  }

  /** @type {IntersectionObserver | null} */
  _observer = null;

  firstUpdated() {
    this._restore();
  }

  updated() {
    this._restore();
    this._observe();
  }

  disconnected() {
    if (this._observer !== null) {
      this._observer.disconnect();
      this._observer = null;
    }
    return null;
  }

  _restore() {
    const scroll = this.$(".photos-scroll");
    if (!(scroll instanceof HTMLElement) || scroll.scrollTop === photosState.scroll) return;
    requestAnimationFrame(() => {
      if (!this.isConnected) return;
      const current = this.$(".photos-scroll");
      if (current instanceof HTMLElement) current.scrollTop = photosState.scroll;
    });
  }

  _observe() {
    const scroll = this.$(".photos-scroll");
    if (this._observer === null)
      this._observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
            const name = entry.target.dataset.name;
            if (typeof name === "string") photos.requestThumb(name);
          }
        },
        { root: scroll instanceof HTMLElement ? scroll : null, rootMargin: "300px" },
      );

    this._observer.disconnect();
    for (const cell of this.$$(".photos-cell")) this._observer.observe(cell);
  }

  /** @param {Event} event */
  _onScroll(event) {
    const scroll = event.currentTarget;
    if (scroll instanceof HTMLElement) photosState.setScroll(scroll.scrollTop);
  }

  /** @param {string} name */
  _open(name) {
    photosState.closeSheet();
    const entry = photos.entryFor(name);
    if (entry === null || entry.kind !== "video") {
      navigate(photoRoute(name));
      return;
    }
    // A video plays in carlOS's native player straight from the grid when the person chose it;
    // otherwise the viewer opens with the page's player.
    void photos.playNative(name).then((started) => {
      if (!started) navigate(photoRoute(name));
    });
  }

  render() {
    const rows = photos.entries.value;
    const thumbs = photos.thumbs.value;
    const posters = photos.posters.value;
    const searching = photos.libraryMode.value && photos.query.value.trim().length > 0;
    let start = 0;
    return html`<div class="photos-app">
      <div class="photos-head">
        <div class="photos-eyebrow">${t("photos.eyebrow")}</div>
        <div class="photos-title">${t("photos.title")}</div>
        ${photos.libraryMode.value
          ? html`<input class="photos-search" type="search" spellcheck="false" autocomplete="off"
              placeholder=${t("photos.search.placeholder")} aria-label=${t("photos.search.placeholder")}
              .value=${photos.query.value} @input=${(/** @type {Event} */ event) => photos.setQuery(inputValue(event))}>`
          : nothing}
      </div>
      <div class="photos-scroll" @scroll=${(/** @type {Event} */ event) => this._onScroll(event)}>
        ${this._indicator()}
        ${rows.length === 0
          ? html`<lc-empty-state description=${searching ? t("photos.search.empty") : t("photos.empty")}></lc-empty-state>`
          : groupByDay(rows).map((group) => {
              const offset = start;
              start += group.photos.length;
              return key(group.day, html`<section class="photos-day-group">
                <div class="photos-day photos-eyebrow">${group.label}</div>
                <div class="photos-grid">
                  ${group.photos.map((photo, index) => {
                    const video = photo.kind === "video";
                    const poster = video ? posters.get(photo.hash ?? "") : undefined;
                    const data = poster ?? (video ? undefined : thumbs.get(photo.name));
                    return html`<button type="button"
                      class=${"photos-cell" + (video ? " video" : "") + (!video && data === undefined ? " loading" : "")}
                      style=${data === undefined ? "" : 'background-image:url("' + data + '")'}
                      data-name=${photo.name} data-index=${offset + index} aria-label=${photo.title || photo.name}
                      @click=${() => this._open(photo.name)}>
                      ${video
                        ? html`${poster === undefined ? html`<video class="photos-video" muted playsinline preload="metadata" src=${photo.url}></video>` : nothing}
                            <span class="photos-duration">${durationLabel(photo.duration)}</span>`
                        : nothing}
                    </button>`;
                  })}
                </div>
              </section>`);
            })}
      </div>
      <carlos-command-bar .items=${this.commandItems()} @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => {
        if (event.detail.id === "refresh") this._refresh();
      }}></carlos-command-bar>
    </div>`;
  }
}

View.register("photos-grid", PhotosGrid);
