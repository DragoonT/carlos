import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class PostPage extends View.props({
  id: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="posts-page"><social-post-editor-view .uri=${`social://post/${this.id}`}></social-post-editor-view></div>`;
  }
}

View.register("post-page", PostPage);
