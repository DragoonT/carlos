import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class SeriesEditorPage extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="posts-page"><series-editor .id=${this.id}></series-editor></div>`;
  }
}

View.register("series-editor-page", SeriesEditorPage);
