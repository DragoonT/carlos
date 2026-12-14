import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { routeUri } from "../lib/uri.js";

class ResultsPage extends View {
  render() {
    return html`<div class="posts-page"><insights-results-view .uri=${routeUri()}></insights-results-view></div>`;
  }
}

View.register("results-page", ResultsPage);
