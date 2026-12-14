import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { routeUri } from "../lib/uri.js";

class GoalsPage extends View {
  render() {
    return html`<div class="posts-page"><insights-goals-view .uri=${routeUri()}></insights-goals-view></div>`;
  }
}

View.register("goals-page", GoalsPage);
