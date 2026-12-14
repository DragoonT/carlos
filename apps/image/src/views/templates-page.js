/**
 * Image's templates page: Studio's templates gallery narrowed to the kinds
 * that make a single image (`creates: "image"`, the story and quote cards),
 * with its tabs hidden because only one kind is shown.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class ImageTemplatesPage extends View {
  render() {
    return html`<div class="image-page"><studio-templates-view .creates=${["image"]}></studio-templates-view></div>`;
  }
}

View.register("image-templates-page", ImageTemplatesPage);

export default ImageTemplatesPage;
