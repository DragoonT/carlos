import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";

class ImageProjectPage extends View.props({
  slug: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`<div class="image-page editor"><studio-project-view .slug=${this.slug}></studio-project-view></div>`;
  }
}

View.register("image-project-page", ImageProjectPage);
