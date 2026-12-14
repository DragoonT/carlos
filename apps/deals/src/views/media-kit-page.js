import View from "@lightstart/light";
import { html } from "@lightstart/light/html";

class MediaKitPage extends View {
  render() {
    return html`<div class="deals-page"><crm-mediakit-view style="height:100%"></crm-mediakit-view></div>`;
  }
}

View.register("media-kit-page", MediaKitPage);
