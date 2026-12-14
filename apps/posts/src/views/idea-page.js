import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class IdeaPage extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="posts-page"><planning-idea-editor .id=${this.id}></planning-idea-editor></div>`;
  }
}

View.register("idea-page", IdeaPage);
