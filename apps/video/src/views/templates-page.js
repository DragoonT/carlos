import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class VideoTemplatesPage extends View {
  render() {
    return html`<div class="video-page"><studio-templates-view></studio-templates-view></div>`;
  }
}

View.register("video-templates-page", VideoTemplatesPage);
