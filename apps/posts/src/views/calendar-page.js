import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { routeUri } from "../lib/uri.js";

class CalendarPage extends View {
  render() {
    return html`<div class="posts-page"><social-calendar-view .uri=${routeUri()}></social-calendar-view></div>`;
  }
}

View.register("calendar-page", CalendarPage);
