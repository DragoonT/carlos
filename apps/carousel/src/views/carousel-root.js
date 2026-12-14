/**
 * @file The app's frame: the bar with its name and, on a carousel, the way back, over the list or
 * the open carousel.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { currentRoute, navigate } from "@lightstart/app/web";
import carousel from "../controllers/carousel.js";

class CarouselRoot extends View {
  updated() {
    if (typeof document === "undefined") return;
    const size = carousel.compact.value ? "compact" : "expanded";
    if (document.documentElement.dataset.size !== size) document.documentElement.dataset.size = size;
  }

  render() {
    const route = currentRoute.value;
    const detail = route?.name === "carousel-detail";
    const current = carousel.current.value;
    return html`
      <main class="car-app ${detail ? "detail" : "list"}">
        <header class="car-bar">
          <a class="car-title" href="/" @click=${(/** @type {Event} */ event) => { event.preventDefault(); carousel.close(); navigate("/"); }}>Carousel</a>
          ${detail && current !== null ? html`<span class="car-bar-name">${current.name}</span>` : ""}
          <span class="car-spacer"></span>
          ${detail
            ? html`<a class="car-link" href="/" @click=${(/** @type {Event} */ event) => { event.preventDefault(); carousel.close(); navigate("/"); }}>All carousels</a>`
            : html`<span class="car-hint">${carousel.rows.value.length}</span>`}
        </header>
        <section class="car-body"><app-container></app-container></section>
      </main>
    `;
  }
}

View.register("carousel-root", CarouselRoot);
