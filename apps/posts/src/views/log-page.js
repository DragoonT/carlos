import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { routeUri } from "../lib/uri.js";

class LogPage extends View {
  render() {
    return html`<div class="posts-page"><insights-journal-view .uri=${routeUri()}></insights-journal-view></div>`;
  }
}

View.register("log-page", LogPage);
