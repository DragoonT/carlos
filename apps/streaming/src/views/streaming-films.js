/**
 * @file The films pivot: a horizontally scrolling row of chips, one per catalogue shelf, and the
 * selected shelf's paged grid of posters under them.
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t, language } from "@lightstart/i18n";
import streaming from "../controllers/streaming.ts";

class StreamingFilms extends View {
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  shelf = signal("top");

  connected() {
    return streaming.load();
  }

  render() {
    const shelves = streaming.shelves(language());
    const selected = shelves.some((shelf) => shelf.id === this.shelf.value) ? this.shelf.value : (shelves[0]?.id ?? "top");
    return html`<div class="st-place st-films">
      <div class="st-chips" role="group" aria-label=${t("streaming.films.shelf")}>
        ${shelves.map((shelf) => key(shelf.id, html`<button type="button" class=${"st-chip" + (shelf.id === selected ? " on" : "")} aria-pressed=${shelf.id === selected ? "true" : "false"} @click=${() => { this.shelf.value = shelf.id; }}>${shelf.title}</button>`))}
      </div>
      <streaming-shelf-grid .shelfId=${selected} show-sub></streaming-shelf-grid>
    </div>`;
  }
}

View.register("streaming-films", StreamingFilms);
