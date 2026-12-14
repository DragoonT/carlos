import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { routeUri } from "../lib/uri.js";

class ReviewsPage extends View {
  render() {
    return html`<div class="posts-page"><insights-reviews-view .uri=${routeUri()}></insights-reviews-view></div>`;
  }
}

View.register("reviews-page", ReviewsPage);
