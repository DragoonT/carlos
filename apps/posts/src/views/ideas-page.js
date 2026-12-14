import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class IdeasPage extends View {
  render() {
    return html`<div class="posts-page"><planning-ideas-view></planning-ideas-view></div>`;
  }
}

View.register("ideas-page", IdeasPage);
