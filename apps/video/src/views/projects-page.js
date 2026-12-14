import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class VideoProjectsPage extends View {
  render() {
    return html`<div class="video-page"><studio-projects-view .kinds=${["video"]}></studio-projects-view></div>`;
  }
}

View.register("video-projects-page", VideoProjectsPage);
