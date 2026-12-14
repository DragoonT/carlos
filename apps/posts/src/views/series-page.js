import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class SeriesPage extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="posts-page"><series-list-view .id=${this.id}></series-list-view></div>`;
  }
}

View.register("series-page", SeriesPage);
